import { prisma } from '../../utils/db';
import { Prisma } from '@prisma/client';

export class LocationService {
  /**
   * Viewport (Bounding Box) Search
   * Retrieves all active Destinations within the visible map boundaries.
   * Limits results to prevent overwhelming the frontend.
   */
  static async getDestinationsInViewport(north: number, south: number, east: number, west: number, limit: number = 100) {
    // In Prisma, we use queryRaw for bounding box since we don't have a PostGIS extension loaded natively.
    // Ensure parameters are parsed correctly to avoid SQL injection.
    return await prisma.$queryRaw`
      SELECT 
        "id", "name", "slug", "description", "district", "state", 
        "latitude", "longitude", "status", "categories", "created_at"
      FROM "Destination"
      WHERE 
        "status" = 'ACTIVE' AND
        "deleted_at" IS NULL AND
        "latitude" <= ${north} AND 
        "latitude" >= ${south} AND 
        "longitude" <= ${east} AND 
        "longitude" >= ${west}
      LIMIT ${limit}
    `;
  }

  /**
   * Nearby (Radius) Search
   * Uses the Haversine formula to calculate the distance between the user's coordinates
   * and the destination coordinates natively in PostgreSQL.
   */
  static async getNearbyDestinations(lat: number, lng: number, radiusKm: number, limit: number = 50) {
    // Earth radius in KM = 6371
    return await prisma.$queryRaw`
      SELECT 
        "id", "name", "slug", "description", "district", "state", 
        "latitude", "longitude", "status", "categories",
        (
          6371 * acos(
            cos(radians(${lat})) * 
            cos(radians("latitude")) * 
            cos(radians("longitude") - radians(${lng})) + 
            sin(radians(${lat})) * 
            sin(radians("latitude"))
          )
        ) AS distance
      FROM "Destination"
      WHERE 
        "status" = 'ACTIVE' AND
        "deleted_at" IS NULL AND
        "latitude" IS NOT NULL AND
        "longitude" IS NOT NULL
      HAVING (
          6371 * acos(
            cos(radians(${lat})) * 
            cos(radians("latitude")) * 
            cos(radians("longitude") - radians(${lng})) + 
            sin(radians(${lat})) * 
            sin(radians("latitude"))
          )
      ) <= ${radiusKm}
      ORDER BY distance ASC
      LIMIT ${limit}
    `;
  }
}
