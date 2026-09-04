import { prisma } from '../../utils/db';
import { ApiError, ErrorCode } from '../../types/api';
import { PaymentStatus, OrderStatus, BookingStatus, LedgerEntryType, Prisma, InventoryTransactionType } from '@prisma/client';
import { PaymentProvider } from './PaymentProvider';
import { LedgerService } from './LedgerService';
import { PayoutService } from './PayoutService';

export class PaymentService {
  /**
   * Create a centralized Payment Intent for either an Order or a Booking
   */
  static async createIntent(userId: string, targetType: 'ORDER' | 'BOOKING', targetId: string, idempotencyKey: string) {
    // 1. Idempotency Check
    const existingPayment = await prisma.payment.findUnique({
      where: { idempotency_key: idempotencyKey }
    });

    if (existingPayment) {
      if (existingPayment.status === PaymentStatus.PENDING) {
        // Assume intent was already created, generate a new intent or return existing
        return await PaymentProvider.createIntent({
          amount: Number(existingPayment.amount),
          currency: existingPayment.currency,
          receipt: existingPayment.id
        });
      }
      throw new ApiError(ErrorCode.VALIDATION_ERROR, `Payment already processed (Status: ${existingPayment.status})`, 409);
    }

    let subtotal = new Prisma.Decimal(0);
    let tax = new Prisma.Decimal(0);
    let fees = new Prisma.Decimal(0);
    let discount = new Prisma.Decimal(0);
    let amount = new Prisma.Decimal(0);
    let currency = 'INR';

    // 2. Validate Target and Calculate Authoritative Amounts
    if (targetType === 'ORDER') {
      const order = await prisma.order.findUnique({ where: { id: targetId } });
      if (!order) throw new ApiError(ErrorCode.NOT_FOUND, 'Order not found', 404);
      if (order.status !== OrderStatus.PENDING) throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Order is not pending payment', 400);

      subtotal = order.subtotal;
      tax = order.tax;
      fees = order.shipping; // Treat shipping as fee for simplicity
      discount = order.discount;
      amount = order.total;
      currency = order.currency;
    } else {
      const booking = await prisma.booking.findUnique({ where: { id: targetId } });
      if (!booking) throw new ApiError(ErrorCode.NOT_FOUND, 'Booking not found', 404);
      if (booking.status !== BookingStatus.HELD) throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Booking is not held', 400);

      subtotal = booking.amount;
      tax = booking.tax_amount;
      discount = booking.discount_amount;
      amount = subtotal.add(tax).sub(discount);
      currency = booking.currency;
    }

    // 3. Create Internal Payment Record
    const payment = await prisma.payment.create({
      data: {
        order_id: targetType === 'ORDER' ? targetId : undefined,
        booking_id: targetType === 'BOOKING' ? targetId : undefined,
        provider: 'MOCK_PROVIDER',
        subtotal,
        tax,
        fees,
        discount,
        amount,
        currency,
        status: PaymentStatus.PENDING,
        idempotency_key: idempotencyKey
      }
    });

    // 4. Create Provider Intent
    const intent = await PaymentProvider.createIntent({
      amount: Number(amount),
      currency,
      receipt: payment.id
    });

    // Update payment with provider reference
    await prisma.payment.update({
      where: { id: payment.id },
      data: { provider_reference: intent.provider_reference }
    });

    return intent;
  }

  /**
   * Process a successful webhook event
   */
  static async processPaymentSuccess(providerReference: string, amount: number, currency: string) {
    return await prisma.$transaction(async (tx) => {
      const payment = await tx.payment.findUnique({
        where: { provider_reference: providerReference }
      });

      if (!payment) throw new ApiError(ErrorCode.NOT_FOUND, 'Payment not found', 404);
      if (payment.status !== PaymentStatus.PENDING) return payment; // Idempotent

      if (Number(payment.amount) !== amount) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Amount mismatch', 400);
      }

      // Update Payment
      const updatedPayment = await tx.payment.update({
        where: { id: payment.id },
        data: { status: PaymentStatus.CAPTURED }
      });

      // Log Ledger Debit (Money moving into platform)
      await LedgerService.logEntry(tx, {
        type: LedgerEntryType.DEBIT,
        amount: payment.amount,
        currency: payment.currency,
        reason: 'Payment Captured',
        payment_id: payment.id
      });

      // Confirm Order or Booking
      if (payment.order_id) {
        await tx.order.update({
          where: { id: payment.order_id },
          data: { status: OrderStatus.PROCESSING }
        });
      } else if (payment.booking_id) {
        await tx.booking.update({
          where: { id: payment.booking_id },
          data: { status: BookingStatus.CONFIRMED, expires_at: null }
        });
      }

      // Generate Payout Eligibility
      await PayoutService.generatePayout(tx, payment.id);

      return updatedPayment;
    });
  }

  /**
   * Process a failed webhook event
   */
  static async processPaymentFailure(providerReference: string) {
    return await prisma.$transaction(async (tx) => {
      const payment = await tx.payment.findUnique({
        where: { provider_reference: providerReference }
      });

      if (!payment) throw new ApiError(ErrorCode.NOT_FOUND, 'Payment not found', 404);
      if (payment.status !== PaymentStatus.PENDING) return payment; // Idempotent

      const updatedPayment = await tx.payment.update({
        where: { id: payment.id },
        data: { status: PaymentStatus.FAILED }
      });

      if (payment.order_id) {
        const order = await tx.order.update({
          where: { id: payment.order_id },
          data: { status: OrderStatus.CANCELLED },
          include: { items: { include: { variant: { include: { inventory: true } } } } }
        });

        // Release Inventory
        for (const item of order.items) {
          if (item.variant.inventory) {
            const updatedInventory = await tx.inventory.update({
              where: { id: item.variant.inventory.id },
              data: {
                available: { increment: item.quantity },
                sold: { decrement: item.quantity }
              }
            });

            await tx.inventoryTransaction.create({
              data: {
                inventory_id: updatedInventory.id,
                type: InventoryTransactionType.CANCELLATION,
                quantity: item.quantity,
                reference_id: order.id
              }
            });
          }
        }
      } else if (payment.booking_id) {
        await tx.booking.update({
          where: { id: payment.booking_id },
          data: { status: BookingStatus.CANCELLED }
        });
      }

      return updatedPayment;
    });
  }
}
