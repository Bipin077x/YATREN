import { Request, Response, NextFunction } from 'express';
import { OrderService } from '../services/marketplace/OrderService';
import { ApiError, ErrorCode } from '../types/api';
import { OrderStatus } from '@prisma/client';
import { z } from 'zod';

export class OrderController {
  static async list(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const { status, skip, take } = req.query;

      const result = await OrderService.listOrders(user.id, user.roles, {
        status: status as OrderStatus,
        skip: skip ? parseInt(skip as string) : undefined,
        take: take ? parseInt(take as string) : undefined,
      });

      res.status(200).json({ success: true, data: result, message: 'Orders retrieved' });
    } catch (err) {
      next(err);
    }
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const id = z.string().uuid().parse(req.params.id);

      const order = await OrderService.getOrderById(user.id, user.roles, id);
      res.status(200).json({ success: true, data: order, message: 'Order retrieved' });
    } catch (err) {
      next(err);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    // Handled by MarketplaceController / CheckoutService
    res.status(405).json({ success: false, message: 'Use /api/v1/marketplace/checkout instead' });
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const id = z.string().uuid().parse(req.params.id);
      const { status } = req.body;

      if (!status) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Status is required', 400);
      }

      const order = await OrderService.updateOrderStatus(user.id, user.roles, id, status as OrderStatus);
      res.status(200).json({ success: true, data: order, message: 'Order status updated' });
    } catch (err) {
      next(err);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    // Orders should not be strictly deleted, only cancelled (via status update)
    res.status(405).json({ success: false, message: 'Orders cannot be deleted. Update status to CANCELLED instead.' });
  }
}
