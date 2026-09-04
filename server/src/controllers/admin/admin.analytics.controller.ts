import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../utils/db';

export class AdminAnalyticsController {
  
  static async getOverview(req: Request, res: Response, next: NextFunction) {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      // Fetch aggregated KPIs from the fast time-series table
      const aggregates = await prisma.analyticsAggregate.findMany({
        where: { date: today }
      });

      const metrics: Record<string, number> = {};
      aggregates.forEach(agg => {
        metrics[agg.metric_name] = agg.value;
      });

      res.status(200).json({
        success: true,
        data: {
          metrics: {
            dailyRevenue: metrics['daily_revenue'] || 0,
            dailyActiveUsers: metrics['daily_active_users'] || 0
          }
        }
      });
    } catch (err) {
      next(err);
    }
  }

  static async getTrends(req: Request, res: Response, next: NextFunction) {
    try {
      const { metric, days = 7 } = req.query;

      const startDate = new Date();
      startDate.setDate(startDate.getDate() - Number(days));
      startDate.setHours(0, 0, 0, 0);

      const trends = await prisma.analyticsAggregate.findMany({
        where: {
          metric_name: metric as string,
          date: { gte: startDate }
        },
        orderBy: { date: 'asc' }
      });

      res.status(200).json({ success: true, data: trends });
    } catch (err) {
      next(err);
    }
  }
}
