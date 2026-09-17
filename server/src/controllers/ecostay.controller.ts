import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { ApiResponse } from '../types/api';

const prisma = new PrismaClient();

export class EcostayController {
  static async list(req: Request, res: Response, next: NextFunction) {
    try {
      const ecostays = await prisma.ecoStay.findMany({
        where: {
          status: 'PUBLISHED'
        }
      });
      res.status(200).json({ success: true, data: ecostays, message: 'Ecostays retrieved' });
    } catch (error) {
      next(error);
    }
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const ecostay = await prisma.ecoStay.findUnique({
        where: { id: id as string }
      });
      if (!ecostay) {
        return res.status(404).json({ success: false, data: null, message: 'Ecostay not found' });
      }
      res.status(200).json({ success: true, data: ecostay, message: 'Ecostay retrieved' });
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    res.status(201).json({ success: true, data: {}, message: 'Ecostay created' });
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Ecostay updated' });
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Ecostay deleted' });
  }
}
