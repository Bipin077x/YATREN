import { prisma } from '../../utils/db';
import { ApiError, ErrorCode } from '../../types/api';
import { ProductStatus } from '@prisma/client';

export class CartService {
  /**
   * Retrieves or creates a cart for the user.
   */
  static async getCart(userId: string) {
    let cart = await prisma.cart.findUnique({
      where: { user_id: userId },
      include: {
        items: {
          include: {
            variant: {
              include: { product: true, inventory: true }
            }
          }
        }
      }
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { user_id: userId },
        include: { items: { include: { variant: { include: { product: true, inventory: true } } } } }
      });
    }

    return cart;
  }

  /**
   * Adds an item to the cart, merging duplicates (Rule #30).
   */
  static async addItem(userId: string, variantId: string, quantity: number) {
    if (quantity <= 0 || quantity > 10) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Quantity must be between 1 and 10.', 400);
    }

    // 1. Validate Product & Variant (Rule #24)
    const variant = await prisma.productVariant.findUnique({
      where: { id: variantId },
      include: { product: true, inventory: true }
    });

    if (!variant || variant.product.status !== ProductStatus.PUBLISHED) {
      throw new ApiError(ErrorCode.NOT_FOUND, 'Product variant not found or not available.', 404);
    }

    if (!variant.inventory || variant.inventory.available < quantity) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Not enough inventory available.', 409);
    }

    const cart = await this.getCart(userId);

    // 2. Merge duplicate items (Rule #30)
    const existingItem = cart.items.find(item => item.variant_id === variantId);

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > 10) throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Cannot exceed maximum quantity of 10.', 400);
      
      return await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQuantity }
      });
    }

    // 3. Create new cart item
    return await prisma.cartItem.create({
      data: {
        cart_id: cart.id,
        variant_id: variantId,
        quantity
      }
    });
  }

  static async removeItem(userId: string, itemId: string) {
    const cart = await this.getCart(userId);
    const item = cart.items.find(i => i.id === itemId);

    if (!item) {
      throw new ApiError(ErrorCode.NOT_FOUND, 'Item not found in cart', 404);
    }

    await prisma.cartItem.delete({ where: { id: itemId } });
  }
}
