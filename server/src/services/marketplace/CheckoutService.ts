import { prisma } from '../../utils/db';
import { ApiError, ErrorCode } from '../../types/api';
import { OrderStatus, ProductStatus, Prisma, InventoryTransactionType } from '@prisma/client';
import { CartService } from './CartService';
import { InventoryService } from './InventoryService';

export class CheckoutService {
  /**
   * Converts a Cart into a Confirmed Order.
   * Handles authoritative price calculations and atomic inventory decrements.
   */
  static async checkout(userId: string, idempotencyKey: string, shippingAddress: any) {
    // 1. Idempotency Check (Rule #58)
    const existingOrder = await prisma.order.findUnique({
      where: { idempotency_key: idempotencyKey },
      include: { items: true }
    });

    if (existingOrder) return existingOrder;

    // 2. Fetch Cart (Rule #22, #33)
    const cart = await CartService.getCart(userId);
    if (cart.items.length === 0) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Cart is empty', 400);
    }

    // 3. Enter Massive Transaction to ensure Atomic Inventory Decrements (Rule #19, #60, #110)
    return await prisma.$transaction(async (tx) => {
      let subtotal = new Prisma.Decimal(0);
      const orderItemsData = [];

      for (const item of cart.items) {
        // Authoritative Price & Inventory Validation (Rule #25, #26)
        const variant = await tx.productVariant.findUnique({
          where: { id: item.variant_id },
          include: { product: true, inventory: true }
        });

        if (!variant || variant.product.status !== ProductStatus.PUBLISHED) {
          throw new ApiError(ErrorCode.VALIDATION_ERROR, `Product ${item.variant_id} is no longer available`, 409);
        }

        if (!variant.inventory || variant.inventory.available < item.quantity) {
          throw new ApiError(ErrorCode.VALIDATION_ERROR, `Insufficient inventory for ${variant.sku}`, 409);
        }

        // Atomically Decrement Inventory (Rule #19, preventing race conditions)
        const updatedInventory = await tx.inventory.update({
          where: { id: variant.inventory.id },
          data: {
            available: { decrement: item.quantity },
            sold: { increment: item.quantity }
          }
        });

        // Log transaction
        await InventoryService.logTransaction(
          tx,
          updatedInventory.id,
          InventoryTransactionType.PURCHASE,
          -item.quantity
        );

        const itemSubtotal = variant.price.mul(item.quantity);
        subtotal = subtotal.add(itemSubtotal);

        // Historical Snapshot of Price/Details (Rule #34, #36)
        orderItemsData.push({
          variant_id: variant.id,
          product_name: variant.product.name,
          sku: variant.sku,
          quantity: item.quantity,
          unit_price: variant.price,
          subtotal: itemSubtotal
        });
      }

      // 4. Financial Calculations (Rule #71)
      const taxRate = new Prisma.Decimal(0.05); // e.g. 5% tax
      const tax = subtotal.mul(taxRate);
      const shipping = new Prisma.Decimal(50.00); // Flat shipping
      const discount = new Prisma.Decimal(0); // No discount for MVP
      const total = subtotal.add(tax).add(shipping).sub(discount);

      // 5. Create Order
      const order = await tx.order.create({
        data: {
          user_id: userId,
          status: OrderStatus.PENDING,
          subtotal,
          tax,
          shipping,
          discount,
          total,
          shipping_address: shippingAddress,
          idempotency_key: idempotencyKey,
          items: {
            create: orderItemsData
          }
        },
        include: { items: true }
      });

      // 6. Update reference_id on Inventory Transactions now that we have Order ID
      await tx.inventoryTransaction.updateMany({
        where: {
          inventory_id: { in: cart.items.map(i => i.variant.inventory!.id) },
          reference_id: null,
          type: InventoryTransactionType.PURCHASE
        },
        data: { reference_id: order.id }
      });

      // 7. Clear Cart
      await tx.cartItem.deleteMany({
        where: { cart_id: cart.id }
      });

      return order;
    });
  }
}
