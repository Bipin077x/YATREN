import { Request, Response, NextFunction } from 'express';
import { AnalyticsService } from '../services/analytics/AnalyticsService';
import { ApiError, ErrorCode } from '../types/api';

export class AnalyticsController {
  
  static async track(req: Request, res: Response, next: NextFunction) {
    try {
      const { event, properties, sessionId } = req.body;
      const userId = (req as any).user?.id; // Optional, might be anonymous

      if (!event || !properties) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Event name and properties are required', 400);
      }

      // Check payload size
      if (JSON.stringify(properties).length > 2048) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Analytics payload too large', 413);
      }

      await AnalyticsService.trackClientEvent(event, properties, userId, sessionId);

      res.status(202).json({ success: true, message: 'Event queued' });
    } catch (err) {
      next(err);
    }
  }
}
