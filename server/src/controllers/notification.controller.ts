import { Request, Response, NextFunction } from 'express';
import { prisma } from '../utils/db';
import { ApiError, ErrorCode } from '../types/api';
import { z } from 'zod';

export class NotificationController {
  
  /**
   * Get paginated In-App notifications for the current user
   */
  static async list(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const skip = (page - 1) * limit;

      const notifications = await prisma.notification.findMany({
        where: { user_id: user.id },
        orderBy: { created_at: 'desc' },
        skip,
        take: limit
      });

      const total = await prisma.notification.count({
        where: { user_id: user.id }
      });

      const unreadCount = await prisma.notification.count({
        where: { user_id: user.id, is_read: false }
      });

      res.status(200).json({ 
        success: true, 
        data: notifications, 
        meta: { total, page, limit, unreadCount } 
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * Mark a specific notification as read or unread
   */
  static async updateReadStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const id = z.string().uuid().parse(req.params.id);
      const { is_read } = req.body;

      const notification = await prisma.notification.findUnique({
        where: { id }
      });

      if (!notification) throw new ApiError(ErrorCode.NOT_FOUND, 'Notification not found', 404);
      if (notification.user_id !== user.id) throw new ApiError(ErrorCode.FORBIDDEN, 'Not authorized', 403);

      const updated = await prisma.notification.update({
        where: { id },
        data: { 
          is_read,
          read_at: is_read ? new Date() : null 
        }
      });

      res.status(200).json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }

  /**
   * Mark all notifications as read
   */
  static async markAllRead(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;

      await prisma.notification.updateMany({
        where: { user_id: user.id, is_read: false },
        data: { is_read: true, read_at: new Date() }
      });

      res.status(200).json({ success: true, message: 'All notifications marked as read' });
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get user preferences
   */
  static async getPreferences(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const preferences = await prisma.notificationPreference.findMany({
        where: { user_id: user.id }
      });
      res.status(200).json({ success: true, data: preferences });
    } catch (err) {
      next(err);
    }
  }

  /**
   * Register a new device token for push notifications
   */
  static async registerDevice(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const { token, device_info } = req.body;

      if (!token) throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Token is required', 400);

      const device = await prisma.deviceToken.upsert({
        where: { token },
        update: { user_id: user.id, device_info },
        create: { user_id: user.id, token, device_info }
      });

      res.status(200).json({ success: true, data: device });
    } catch (err) {
      next(err);
    }
  }
}
