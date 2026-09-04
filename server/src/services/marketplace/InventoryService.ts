import { prisma } from '../../utils/db';
import { ApiError, ErrorCode } from '../../types/api';
import { InventoryTransactionType } from '@prisma/client';

export class InventoryService {
  /**
   * Manually adjust inventory for a specific variant.
   */
  static async adjustInventory(
    variantId: string,
    quantity: number,
    referenceId?: string
  ) {
    return await prisma.$transaction(async (tx) => {
      const inventory = await tx.inventory.findUnique({
        where: { variant_id: variantId }
      });

      if (!inventory) {
        throw new ApiError(ErrorCode.NOT_FOUND, 'Inventory record not found for variant', 404);
      }

      if (inventory.available + quantity < 0) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Cannot reduce inventory below 0', 400);
      }

      const updated = await tx.inventory.update({
        where: { id: inventory.id },
        data: {
          available: { increment: quantity }
        }
      });

      await tx.inventoryTransaction.create({
        data: {
          inventory_id: inventory.id,
          type: InventoryTransactionType.ADJUSTMENT,
          quantity,
          reference_id: referenceId
        }
      });

      return updated;
    });
  }

  /**
   * Log an inventory transaction manually (e.g. within an existing transaction)
   */
  static async logTransaction(
    tx: any, // Prisma transaction client
    inventoryId: string,
    type: InventoryTransactionType,
    quantity: number,
    referenceId?: string
  ) {
    return await tx.inventoryTransaction.create({
      data: {
        inventory_id: inventoryId,
        type,
        quantity,
        reference_id: referenceId
      }
    });
  }
}
