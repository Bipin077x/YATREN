import { Request, Response, NextFunction } from 'express';
import { ApiResponse, ApiError, ErrorCode } from '../types/api';
import { z } from 'zod';
import { LocationService } from '../services/gis/LocationService';
import { GeocodingService } from '../services/gis/GeocodingService';
import { RoutingService } from '../services/gis/RoutingService';

// Coordinate Validation Schemas
const latSchema = z.coerce.number().min(-90).max(90);
const lngSchema = z.coerce.number().min(-180).max(180);

const NearbySchema = z.object({
  lat: latSchema,
  lng: lngSchema,
  radius: z.coerce.number().min(0.1).max(500),
  limit: z.coerce.number().min(1).max(200).optional().default(50),
});

const ViewportSchema = z.object({
  north: latSchema,
  south: latSchema,
  east: lngSchema,
  west: lngSchema,
  limit: z.coerce.number().min(1).max(500).optional().default(100),
});

export class GISController {
  
  static async getNearby(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = NearbySchema.safeParse(req.query);
      if (!parsed.success) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Invalid coordinates or radius parameters', 400);
      }

      const { lat, lng, radius, limit } = parsed.data;
      const results = await LocationService.getNearbyDestinations(lat, lng, radius, limit);

      const response: ApiResponse = {
        success: true,
        data: results,
        message: 'Nearby locations retrieved successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  static async getViewport(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = ViewportSchema.safeParse(req.query);
      if (!parsed.success) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Invalid bounding box parameters', 400);
      }

      const { north, south, east, west, limit } = parsed.data;
      const results = await LocationService.getDestinationsInViewport(north, south, east, west, limit);

      const response: ApiResponse = {
        success: true,
        data: results,
        message: 'Viewport locations retrieved successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  static async geocode(req: Request, res: Response, next: NextFunction) {
    try {
      const { address } = req.body;
      if (!address || typeof address !== 'string') {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Address is required', 400);
      }

      const result = await GeocodingService.geocode(address);
      if (!result) {
        throw new ApiError(ErrorCode.NOT_FOUND, 'Could not resolve address to coordinates', 404);
      }

      const response: ApiResponse = {
        success: true,
        data: result,
        message: 'Address geocoded successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  static async calculateRoute(req: Request, res: Response, next: NextFunction) {
    try {
      const { origin, destination, waypoints } = req.body;

      if (!origin || !destination) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Origin and Destination are required', 400);
      }

      // Quick validation
      latSchema.parse(origin.lat);
      lngSchema.parse(origin.lng);
      latSchema.parse(destination.lat);
      lngSchema.parse(destination.lng);

      const result = await RoutingService.calculateRoute(origin, destination, waypoints || []);

      const response: ApiResponse = {
        success: true,
        data: result,
        message: 'Route calculated successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}
