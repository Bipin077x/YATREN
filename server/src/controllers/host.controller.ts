import { Request, Response } from 'express';
import { prisma } from '../utils/db';
import { ApiError, ErrorCode } from '../types/api';

export const getHostDashboardMetrics = async (req: any, res: any) => {
  try {
    const hostId = req.user?.id;
    if (!hostId) {
      throw new ApiError(ErrorCode.AUTH_REQUIRED, 'Host ID is required', 401);
    }

    // 1. Active Listings (EcoStays + Experiences)
    const activeEcoStays = await prisma.ecoStay.count({
      where: { host_id: hostId }
    });
    const activeExperiences = await prisma.experience.count({
      where: { host_id: hostId }
    });
    const totalListings = activeEcoStays + activeExperiences;

    // 2. Upcoming Bookings
    const upcomingBookings = await prisma.booking.count({
      where: {
        OR: [
          {
            resource_type: 'ECOSTAY',
            resource_id: { in: (await prisma.ecoStay.findMany({ where: { host_id: hostId }, select: { id: true } })).map(s => s.id) }
          },
          {
            resource_type: 'EXPERIENCE',
            resource_id: { in: (await prisma.experience.findMany({ where: { host_id: hostId }, select: { id: true } })).map(e => e.id) }
          }
        ],
        start_date: { gte: new Date() },
        status: 'CONFIRMED'
      }
    });

    // 3. This Month's Earnings
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const completedBookingsThisMonth = await prisma.booking.findMany({
      where: {
        OR: [
          {
            resource_type: 'ECOSTAY',
            resource_id: { in: (await prisma.ecoStay.findMany({ where: { host_id: hostId }, select: { id: true } })).map(s => s.id) }
          },
          {
            resource_type: 'EXPERIENCE',
            resource_id: { in: (await prisma.experience.findMany({ where: { host_id: hostId }, select: { id: true } })).map(e => e.id) }
          }
        ],
        start_date: { gte: startOfMonth },
        status: 'CONFIRMED'
      },
      select: { amount: true }
    });

    const thisMonthEarnings = completedBookingsThisMonth.reduce((sum, b) => sum + Number(b.amount), 0);

    // Mock an avg rating since reviews aren't fully wired to hosts yet
    const avgRating = 4.8;

    return res.status(200).json({
      success: true,
      data: {
        metrics: {
          activeListings: totalListings,
          upcomingBookings: upcomingBookings,
          thisMonthEarnings: thisMonthEarnings,
          avgRating: avgRating
        }
      }
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    console.error('Error fetching host metrics:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const getHostBookings = async (req: any, res: any) => {
  try {
    const hostId = req.user?.id;
    if (!hostId) {
      throw new ApiError(ErrorCode.AUTH_REQUIRED, 'Host ID is required', 401);
    }

    const hostEcoStays = await prisma.ecoStay.findMany({ where: { host_id: hostId }, select: { id: true } });
    const hostExperiences = await prisma.experience.findMany({ where: { host_id: hostId }, select: { id: true } });

    const ecoStayIds = hostEcoStays.map(s => s.id);
    const experienceIds = hostExperiences.map(e => e.id);

    const bookings = await prisma.booking.findMany({
      where: {
        OR: [
          { resource_type: 'ECOSTAY', resource_id: { in: ecoStayIds } },
          { resource_type: 'EXPERIENCE', resource_id: { in: experienceIds } }
        ]
      },
      orderBy: { created_at: 'desc' },
      include: {
        user: { select: { email: true, phone: true } }
      }
    });

    return res.status(200).json({
      success: true,
      data: bookings
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    console.error('Error fetching host bookings:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
