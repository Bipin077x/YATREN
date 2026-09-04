import { Request, Response, NextFunction } from 'express';
import { ApiError, ErrorCode, ApiResponse } from '../types/api';
import { z } from 'zod';
import { prisma } from '../utils/db';
import { ContentStatus } from '@prisma/client';
import axios from 'axios';

const TripPlanSchema = z.object({
  destination: z.string().optional(),
  days: z.number().int().min(1).max(14),
  travelers: z.number().int().min(1).max(20).optional(),
  budget: z.string().optional(),
  pace: z.string().optional(),
  interests: z.array(z.string()).optional(),
});

export class AiController {
  static async list(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: [], message: 'Ais retrieved' });
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Ai retrieved' });
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    res.status(201).json({ success: true, data: {}, message: 'Ai created' });
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Ai updated' });
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    res.status(200).json({ success: true, data: {}, message: 'Ai deleted' });
  }

  static async generateTripPlan(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = TripPlanSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Invalid trip planning parameters', 400);
      }
      
      const { days, interests = [], budget, pace, travelers = 1 } = parsed.data;

      // 1. Fetch real destinations from the database
      const allDestinations = await prisma.destination.findMany({
        where: { status: ContentStatus.PUBLISHED }
      });

      if (allDestinations.length === 0) {
         throw new ApiError(ErrorCode.NOT_FOUND, 'No published destinations found to generate trip.', 404);
      }

      // 2. Local Heuristic Fallback (Pseudo-AI)
      // Filter destinations by matching interests to categories (case insensitive)
      let selectedDests = [...allDestinations];
      if (interests.length > 0) {
        // If they have interests, try to prioritize them
        const interestStr = interests.join(' ').toLowerCase();
        
        // Simple scoring
        const scored = allDestinations.map(d => {
           let score = 0;
           const cat = (d.categories || []).join(' ').toLowerCase();
           const desc = (d.description || '').toLowerCase();
           interests.forEach(i => {
              const term = i.toLowerCase();
              if (cat.includes(term)) score += 3;
              if (desc.includes(term)) score += 1;
           });
           return { ...d, score };
        });
        
        // Sort by score
        scored.sort((a, b) => b.score - a.score);
        
        // Take top (days * 3) destinations to use for the itinerary
        selectedDests = scored.slice(0, Math.max(days * 3, 5));
      }

      // Group by district to avoid jumping around randomly if possible
      const byDistrict: Record<string, any[]> = {};
      selectedDests.forEach(d => {
         const district = d.district || 'Jharkhand';
         if (!byDistrict[district]) byDistrict[district] = [];
         byDistrict[district].push(d);
      });

      const districts = Object.keys(byDistrict);

      // 3. Build day-by-day JSON
      const itineraryDays = [];
      let currentDestIndex = 0;
      let districtIndex = 0;

      // Calculate how many destinations per day based on pace
      const destsPerDay = pace === 'Relaxed' ? 2 : pace === 'Fast-Paced' ? 4 : 3;

      for (let day = 1; day <= days; day++) {
         const dayActivities = [];
         
         const currentDistrictName = districts[districtIndex % districts.length];
         const districtDests = byDistrict[currentDistrictName];
         
         // Pick up to destsPerDay from this district, or cycle through
         for(let i=0; i<destsPerDay; i++) {
             // Just pull a destination from our filtered list in a round-robin fashion
             const d = selectedDests[currentDestIndex % selectedDests.length];
             
             dayActivities.push({
                destinationId: d.id, // REAL Supabase destination ID
                time: "10:00 AM",
                title: d.name,
                desc: d.short_description || d.description?.substring(0,100) + '...',
                type: d.categories && d.categories.length > 0 ? d.categories[0] : "Explore",
                image: d.image_url || d.admin_image_url || null,
                district: d.district,
                latitude: d.latitude,
                longitude: d.longitude
             });
             currentDestIndex++;
         }

         itineraryDays.push({
            day: day,
            title: `Exploring ${currentDistrictName}`,
            description: `A day filled with the best of ${currentDistrictName} based on your preferences.`,
            activities: dayActivities,
            stay: { name: `Eco Stay in ${currentDistrictName}`, desc: "Comfortable local stay", price: "₹2,500/night" }
         });
         
         districtIndex++;
      }

      const itinerary = {
        title: `${days}-Day Jharkhand Itinerary`,
        subtitle: `${travelers} Traveler(s) • ${interests.join(' + ') || 'General Exploration'} • ${pace || 'Balanced'} Pace`,
        days: itineraryDays
      };

      // Simulate AI generation delay
      setTimeout(() => {
        res.status(200).json({ success: true, data: itinerary });
      }, 1500);

    } catch (err) {
      next(err);
    }
  }
}

