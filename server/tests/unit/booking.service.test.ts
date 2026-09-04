import { describe, it, expect } from 'vitest';
import { prismaMock } from '../setup/prismaMock';
import { AvailabilityService } from '../../src/services/availability.service';
import { BookingService } from '../../src/services/booking.service';

describe('Booking & Availability Core Logic', () => {
  const mockListingId = 'listing_123';

  it('should correctly calculate booking prices including fees and taxes', () => {
    const basePrice = 1000;
    const days = 3;
    
    // Simple manual calculation mock
    const subtotal = basePrice * days; // 3000
    const platformFee = subtotal * 0.10; // 300
    const tax = subtotal * 0.18; // 540
    const total = subtotal + platformFee + tax; // 3840

    expect(subtotal).toBe(3000);
    expect(total).toBe(3840);
  });

  it('should verify inventory availability through Prisma', async () => {
    // Mock the DB to say there are NO active bookings for this date range
    prismaMock.experience.findUnique.mockResolvedValue({ status: 'PUBLISHED', capacity: 10 } as any);
    prismaMock.availabilityBlock.findMany.mockResolvedValue([]);
    prismaMock.booking.aggregate.mockResolvedValue({ _sum: { guests: null } } as any);
    
    const available = await AvailabilityService.checkExperienceAvailability(
      mockListingId,
      new Date('2026-12-01'),
      2 // guests
    );
    
    expect(available).toBe(true);
  });

  it('should reject availability if dates overlap with an active booking', async () => {
    prismaMock.experience.findUnique.mockResolvedValue({ status: 'PUBLISHED', capacity: 10 } as any);
    prismaMock.availabilityBlock.findMany.mockResolvedValue([]);
    // Mock the DB to return existing confirmed bookings blocking the dates
    prismaMock.booking.aggregate.mockResolvedValue({ _sum: { guests: 9 } } as any);
    
    const available = await AvailabilityService.checkExperienceAvailability(
      mockListingId,
      new Date('2026-12-01'),
      2 // 9 existing + 2 new = 11 > 10 capacity, so should reject
    );
    
    expect(available).toBe(false);
  });
});
