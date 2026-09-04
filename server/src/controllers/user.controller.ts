import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/api';
import { prisma } from '../utils/db';

export class UserController {
  static async list(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: [], message: 'Users retrieved' });
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'User retrieved' });
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    res.status(201).json({ success: true, data: {}, message: 'User created' });
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'User updated' });
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'User deleted' });
  }

  static async getTrips(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const trips = await prisma.trip.findMany({
        where: { traveler_id: user?.id },
        include: { items: true },
        orderBy: { start_date: 'asc' }
      });
      res.status(200).json({ success: true, data: trips });
    } catch (err) {
      next(err);
    }
  }

  static async getSaved(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const saved = await prisma.favorite.findMany({
        where: { user_id: user?.id },
        orderBy: { created_at: 'desc' }
      });
      res.status(200).json({ success: true, data: saved });
    } catch (err) {
      next(err);
    }
  }
}
