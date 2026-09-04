import { prisma } from '../../utils/db';
import { LedgerEntryType } from '@prisma/client';

export class LedgerService {
  /**
   * Log an immutable financial transaction to the ledger
   */
  static async logEntry(
    tx: any, // Prisma Transaction Client
    options: {
      type: LedgerEntryType;
      amount: number | any; // Decimal
      currency: string;
      reason: string;
      payment_id?: string;
      payout_id?: string;
      actor_id?: string;
    }
  ) {
    return await tx.ledgerEntry.create({
      data: {
        type: options.type,
        amount: options.amount,
        currency: options.currency,
        reason: options.reason,
        payment_id: options.payment_id,
        payout_id: options.payout_id,
        actor_id: options.actor_id
      }
    });
  }
}
