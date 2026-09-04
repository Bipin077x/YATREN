import { prisma } from '../utils/db';
import { BookingStatus, ContentStatus } from '@prisma/client';

export class AvailabilityService {
  /**
   * Checks if a resource (Experience) has capacity for the requested guests on a specific date/time.
   */
  static async checkExperienceAvailability(experienceId: string, startDate: Date, guests: number): Promise<boolean> {
    const experience = await prisma.experience.findUnique({
      where: { id: experienceId }
    });

    if (!experience || experience.status !== ContentStatus.PUBLISHED) {
      return false; // Resource does not exist or isn't public
    }

    if (guests > experience.capacity) {
      return false; // Impossible request
    }

    // 1. Check for Host Availability Blocks (Rule #12 & #13)
    const blocks = await prisma.availabilityBlock.findMany({
      where: {
        resource_type: 'EXPERIENCE',
        resource_id: experienceId,
        start_time: { lte: startDate },
        end_time: { gte: startDate }
      }
    });

    if (blocks.length > 0) {
      return false; // Date is explicitly blocked by host
    }

    // 2. Check existing bookings that consume capacity on this exact start date (Rule #4 & #24)
    // We count both CONFIRMED and HELD bookings (since HELD implies the slot is temporarily locked)
    const activeBookings = await prisma.booking.aggregate({
      where: {
        resource_type: 'EXPERIENCE',
        resource_id: experienceId,
        start_date: startDate,
        status: {
          in: [BookingStatus.CONFIRMED, BookingStatus.HELD, BookingStatus.COMPLETED]
        }
      },
      _sum: {
        guests: true
      }
    });

    const currentlyReserved = activeBookings._sum.guests || 0;
    const remainingCapacity = experience.capacity - currentlyReserved;

    return remainingCapacity >= guests;
  }
}
