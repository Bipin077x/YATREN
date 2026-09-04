import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/api';

export class ExperienceController {
  static async list(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: [], message: 'Experiences retrieved' });
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Experience retrieved' });
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    res.status(201).json({ success: true, data: {}, message: 'Experience created' });
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Experience updated' });
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Experience deleted' });
  }
}
