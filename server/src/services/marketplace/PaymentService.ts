import { prisma } from '../../utils/db';
import { ApiError, ErrorCode } from '../../types/api';
import { PaymentStatus, OrderStatus, InventoryTransactionType } from '@prisma/client';

export class PaymentService {
  /**
   * Process a successful payment webhook
   */
  static async processPaymentSuccess(orderId: string, providerReference: string, amount: number, currency: string) {
    return await prisma.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { id: orderId },
        include: { items: { include: { variant: { include: { inventory: true } } } } }
      });

      if (!order) {
        throw new ApiError(ErrorCode.NOT_FOUND, 'Order not found', 404);
      }

      if (order.status !== OrderStatus.PENDING) {
        // Idempotent: already processed
        return order;
      }

      // Verify amount (basic check, in reality, use Decimal.js)
      if (Number(order.total) !== amount) {
         throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Payment amount mismatch', 400);
      }

      // Update Order Status
      const updatedOrder = await tx.order.update({
        where: { id: orderId },
        data: { status: OrderStatus.PROCESSING }
      });

      // Record Payment
      await tx.payment.create({
        data: {
          order_id: orderId,
          provider: 'MOCK_PROVIDER', // In reality, infer from webhook source
          provider_reference: providerReference,
          amount,
          currency,
          status: PaymentStatus.CAPTURED
        }
      });

      return updatedOrder;
    });
  }

  /**
   * Process a failed payment webhook
   */
  static async processPaymentFailure(orderId: string, providerReference: string, reason?: string) {
    return await prisma.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { id: orderId },
        include: { items: { include: { variant: { include: { inventory: true } } } } }
      });

      if (!order) {
        throw new ApiError(ErrorCode.NOT_FOUND, 'Order not found', 404);
      }

      if (order.status !== OrderStatus.PENDING) {
        // Can't fail a non-pending order this way
        return order;
      }

      // Update Order Status to Cancelled
      const updatedOrder = await tx.order.update({
        where: { id: orderId },
        data: { status: OrderStatus.CANCELLED }
      });

      // Record Failed Payment
      await tx.payment.create({
        data: {
          order_id: orderId,
          provider: 'MOCK_PROVIDER',
          provider_reference: providerReference,
          amount: order.total,
          currency: order.currency,
          status: PaymentStatus.FAILED
        }
      });

      // Restore Inventory (Release reservation since checkout failed)
      for (const item of order.items) {
         if (item.variant.inventory) {
             const updatedInventory = await tx.inventory.update({
               where: { id: item.variant.inventory.id },
               data: {
                 available: { increment: item.quantity },
                 sold: { decrement: item.quantity }
               }
             });

             // Log compensation transaction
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

      return updatedOrder;
    });
  }
}
