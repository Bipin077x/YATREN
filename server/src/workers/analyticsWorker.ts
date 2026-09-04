import { prisma } from '../utils/db';

export class AnalyticsWorker {
  /**
   * Processes raw events into daily aggregates for the Admin Dashboard.
   * In a real app, this runs every hour via a Cron job.
   */
  static async aggregateDailyKPIs() {
    console.log('[AnalyticsWorker] Starting daily aggregation...');

    // 1. Calculate Active Users (Unique users who fired ANY event today)
    // We mock the date logic for the MVP to just look at "recent" events
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const activeUsersResult = await prisma.analyticsEvent.groupBy({
      by: ['user_id'],
      where: {
        timestamp: { gte: today },
        user_id: { not: null }
      }
    });

    const dailyActiveUsers = activeUsersResult.length;

    await prisma.analyticsAggregate.upsert({
      where: {
        date_metric_name_dimension: {
          date: today,
          metric_name: 'daily_active_users',
          dimension: 'ALL'
        }
      },
      update: { value: dailyActiveUsers },
      create: {
        date: today,
        metric_name: 'daily_active_users',
        dimension: 'ALL',
        value: dailyActiveUsers
      }
    });

    // 2. Calculate Revenue (Sum of 'price' properties from booking_confirmed and order_completed)
    const revenueEvents = await prisma.analyticsEvent.findMany({
      where: {
        event_name: { in: ['booking_confirmed', 'order_completed'] },
        source: 'SERVER', // Only trust backend events for revenue
        timestamp: { gte: today }
      }
    });

    let totalRevenue = 0;
    for (const event of revenueEvents) {
      const props = event.properties as any;
      if (props && typeof props.price === 'number') {
        totalRevenue += props.price;
      }
    }

    await prisma.analyticsAggregate.upsert({
      where: {
        date_metric_name_dimension: {
          date: today,
          metric_name: 'daily_revenue',
          dimension: 'ALL'
        }
      },
      update: { value: totalRevenue },
      create: {
        date: today,
        metric_name: 'daily_revenue',
        dimension: 'ALL',
        value: totalRevenue
      }
    });

    console.log(`[AnalyticsWorker] Aggregation complete. DAU: ${dailyActiveUsers}, Revenue: $${totalRevenue}`);
  }
}
