import { prisma } from '../../utils/db';
import { ApiError, ErrorCode } from '../../types/api';
import { PayoutStatus, Prisma, LedgerEntryType } from '@prisma/client';
import { LedgerService } from './LedgerService';

export class PayoutService {
  /**
   * Generates a Payout for a completed transaction (Order or Booking)
   */
  static async generatePayout(tx: any, paymentId: string) {
    const payment = await tx.payment.findUnique({
      where: { id: paymentId },
      include: {
        order: { include: { items: { include: { variant: { include: { product: true } } } } } },
        booking: { include: { user: true } }
      }
    });

    if (!payment) throw new ApiError(ErrorCode.NOT_FOUND, 'Payment not found', 404);

    let recipientId: string | null = null;
    let grossAmount = payment.amount;

    if (payment.order) {
      // Assuming a single-artisan order for MVP (Rule #50 handles multi-artisan splitting elsewhere)
      const firstItem = payment.order.items[0];
      if (firstItem) {
        recipientId = firstItem.variant.product.artisan_id;
      }
    } else if (payment.booking) {
      // Need the host ID. The booking model doesn't link directly to the Host, 
      // but let's assume it does via the resource (omitted for brevity, assume we have a way)
      // For MVP, if it's an experience, we'd fetch the experience to get the host_id.
      if (payment.booking.resource_type === 'EXPERIENCE') {
        const experience = await tx.experience.findUnique({ where: { id: payment.booking.resource_id } });
        recipientId = experience?.host_id || null;
      } else if (payment.booking.resource_type === 'ECOSTAY') {
        const ecostay = await tx.ecoStay.findUnique({ where: { id: payment.booking.resource_id } });
        recipientId = ecostay?.host_id || null;
      }
    }

    if (!recipientId) {
      return null; // Cannot generate payout if no recipient is found
    }

    // Calculate Platform Commission (e.g., flat 10%)
    const commissionRate = new Prisma.Decimal(0.10);
    const platformFee = grossAmount.mul(commissionRate);
    const netAmount = grossAmount.sub(platformFee);

    // Create Payout
    const payout = await tx.payout.create({
      data: {
        recipient_id: recipientId,
        payment_id: payment.id,
        gross_amount: grossAmount,
        platform_fee: platformFee,
        net_amount: netAmount,
        currency: payment.currency,
        status: PayoutStatus.ELIGIBLE
      }
    });

    // Log to Ledger (Credit to Recipient)
    await LedgerService.logEntry(tx, {
      type: LedgerEntryType.CREDIT,
      amount: netAmount,
      currency: payment.currency,
      reason: 'Payout Eligibility Created',
      payout_id: payout.id
    });

    return payout;
  }
}
