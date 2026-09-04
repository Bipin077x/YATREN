import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../utils/db';

export class AdminOverviewController {
  
  static async getOverview(req: Request, res: Response, next: NextFunction) {
    try {
      // In a real production system, these might be cached in Redis or a stats table
      // as running COUNT on huge tables is slow.
      const [
        totalUsers,
        totalBookings,
        activeAlerts,
        publishedDestinations
      ] = await Promise.all([
        prisma.user.count(),
        prisma.booking.count(),
        prisma.environmentalAlert.count({ where: { is_active: true } }),
        prisma.destination.count({ where: { status: 'PUBLISHED' } })
      ]);

      res.status(200).json({
        success: true,
        data: {
          metrics: {
            users: totalUsers,
            bookings: totalBookings,
            active_alerts: activeAlerts,
            destinations: publishedDestinations
          },
          systemHealth: {
            database: 'UP',
            weatherProvider: 'UP',
            lastAuditLog: await prisma.auditLog.findFirst({ orderBy: { timestamp: 'desc' } })
          }
        }
      });
    } catch (err) {
      next(err);
    }
  }
}
