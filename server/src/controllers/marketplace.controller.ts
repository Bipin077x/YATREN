import { Request, Response, NextFunction } from 'express';
import { ApiError, ErrorCode } from '../types/api';
import { CartService } from '../services/marketplace/CartService';
import { CheckoutService } from '../services/marketplace/CheckoutService';
import { z } from 'zod';

const AddItemSchema = z.object({
  variant_id: z.string().uuid(),
  quantity: z.number().int().min(1).max(10)
});

const CheckoutSchema = z.object({
  shipping_address: z.object({
    street: z.string().min(5).max(100),
    city: z.string().min(2).max(50),
    state: z.string().min(2).max(50),
    zip: z.string().min(4).max(20),
    country: z.string().min(2).max(50).default('India')
  })
});

export class MarketplaceController {
  
  // --- CART API ---

  static async getCart(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const cart = await CartService.getCart(user.id);
      
      res.status(200).json({ success: true, data: cart });
    } catch (err) {
      next(err);
    }
  }

  static async addItem(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const parsed = AddItemSchema.safeParse(req.body);
      
      if (!parsed.success) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Invalid item parameters', 400);
      }

      await CartService.addItem(user.id, parsed.data.variant_id, parsed.data.quantity);
      
      const cart = await CartService.getCart(user.id); // Return updated cart
      res.status(200).json({ success: true, data: cart });
    } catch (err) {
      next(err);
    }
  }

  static async removeItem(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const itemId = z.string().uuid().parse(req.params.itemId);

      await CartService.removeItem(user.id, itemId);
      
      const cart = await CartService.getCart(user.id);
      res.status(200).json({ success: true, data: cart });
    } catch (err) {
      next(err);
    }
  }

  // --- CHECKOUT API ---

  static async checkout(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const idempotencyKey = req.headers['idempotency-key'] as string;
      
      if (!idempotencyKey) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Idempotency-Key header is required', 400);
      }

      const parsed = CheckoutSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Invalid checkout payload', 400);
      }

      const order = await CheckoutService.checkout(user.id, idempotencyKey, parsed.data.shipping_address);
      
      res.status(201).json({ success: true, data: order, message: 'Order created successfully' });
    } catch (err) {
      next(err);
    }
  }
}
