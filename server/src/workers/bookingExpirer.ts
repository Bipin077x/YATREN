import { prisma } from '../utils/db';
import { BookingStatus } from '@prisma/client';

/**
 * Background Worker: Booking Expirer
 * Sweeps the database for HELD bookings where the expiration timestamp has passed.
 * Returns capacity back to the inventory system (Rule #29, #104).
 */
export const startBookingExpirer = () => {
  console.log('🧹 Booking Expirer Background Worker started (Running every 60s)');
  
  setInterval(async () => {
    try {
      const now = new Date();
      
      const expiredBookings = await prisma.booking.updateMany({
        where: {
          status: BookingStatus.HELD,
          expires_at: { lt: now }
        },
        data: {
          status: BookingStatus.EXPIRED,
          updated_at: new Date()
        }
      });

      if (expiredBookings.count > 0) {
        console.log(`[Worker] Expired and released capacity for ${expiredBookings.count} bookings.`);
      }
    } catch (error) {
      console.error('[Worker] Error sweeping expired bookings:', error);
    }
  }, 60000); // 60 seconds
};
