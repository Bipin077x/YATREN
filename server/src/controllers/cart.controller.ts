import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/api';

export class CartController {
  static async list(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: [], message: 'Carts retrieved' });
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Cart retrieved' });
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    res.status(201).json({ success: true, data: {}, message: 'Cart created' });
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Cart updated' });
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Cart deleted' });
  }
}
