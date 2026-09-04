import { prisma } from '../../utils/db';
import { Prisma } from '@prisma/client';

export interface SearchParams {
  q?: string;
  type?: 'ALL' | 'DESTINATION' | 'EXPERIENCE' | 'ECOSTAY' | 'PRODUCT';
  lat?: number;
  lng?: number;
  radius?: number; // in kilometers
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
  sort?: 'RELEVANCE' | 'DISTANCE' | 'PRICE_ASC' | 'PRICE_DESC' | 'NEWEST';
}

export class SearchService {
  /**
   * Main unified search method
   */
  static async search(params: SearchParams) {
    const { 
      q, type = 'ALL', lat, lng, radius = 50, 
      minPrice, maxPrice, page = 1, limit = 20, sort = 'RELEVANCE' 
    } = params;

    const skip = (page - 1) * limit;
    let results: any[] = [];

    // Base text search filter
    const textSearch = q ? {
      OR: [
        { name: { contains: q, mode: 'insensitive' as const } },
        { description: { contains: q, mode: 'insensitive' as const } }
      ]
    } : {};

    // Parallel fetch promises
    const queries: Promise<any>[] = [];

    if (type === 'ALL' || type === 'DESTINATION') {
      queries.push(
        prisma.destination.findMany({
          where: { status: 'PUBLISHED', ...textSearch },
        }).then(res => res.map(item => this.normalizeItem(item, 'DESTINATION', lat, lng)))
      );
    }

    if (type === 'ALL' || type === 'EXPERIENCE') {
      queries.push(
        prisma.experience.findMany({
          where: { 
            status: 'PUBLISHED', 
            ...textSearch,
            price: { gte: minPrice || 0, lte: maxPrice || 9999999 } 
          },
        }).then(res => res.map(item => this.normalizeItem(item, 'EXPERIENCE', lat, lng)))
      );
    }

    if (type === 'ALL' || type === 'ECOSTAY') {
      queries.push(
        prisma.ecoStay.findMany({
          where: { 
            status: 'PUBLISHED', 
            ...textSearch,
            price: { gte: minPrice || 0, lte: maxPrice || 9999999 }
          },
        }).then(res => res.map(item => this.normalizeItem(item, 'ECOSTAY', lat, lng)))
      );
    }

    if (type === 'ALL' || type === 'PRODUCT') {
      queries.push(
        prisma.product.findMany({
          where: { 
            status: 'PUBLISHED', 
            ...textSearch,
            // Product price filtering requires joining with variants, skipping for simplicity
          },
        }).then(res => res.map(item => this.normalizeItem(item, 'PRODUCT', lat, lng)))
      );
    }

    // Execute queries and flatten results
    const resolvedQueries = await Promise.all(queries);
    results = resolvedQueries.flat();

    // Filtering by Radius (if GIS search)
    if (lat && lng) {
      results = results.filter(item => item.distance !== null && item.distance <= radius);
    }

    // Sorting
    results.sort((a, b) => {
      if (sort === 'DISTANCE' && lat && lng) {
        return (a.distance || 99999) - (b.distance || 99999);
      }
      if (sort === 'PRICE_ASC') {
        return (a.price || 0) - (b.price || 0);
      }
      if (sort === 'PRICE_DESC') {
        return (b.price || 0) - (a.price || 0);
      }
      if (sort === 'NEWEST') {
        return b.created_at.getTime() - a.created_at.getTime();
      }
      // Default RELEVANCE logic could be complex. For MVP, sort by exact text match length or distance
      return 0; 
    });

    // Pagination
    const paginatedResults = results.slice(skip, skip + limit);

    return {
      data: paginatedResults,
      meta: {
        total: results.length,
        page,
        limit,
        totalPages: Math.ceil(results.length / limit)
      }
    };
  }

  /**
   * Lightweight autocomplete suggestions
   */
  static async suggestions(q: string) {
    if (!q || q.length < 2) return [];

    const textSearch = { name: { contains: q, mode: 'insensitive' as const } };

    const [destinations, experiences, stays, products] = await Promise.all([
      prisma.destination.findMany({ where: { status: 'PUBLISHED', ...textSearch }, select: { id: true, name: true }, take: 3 }),
      prisma.experience.findMany({ where: { status: 'PUBLISHED', ...textSearch }, select: { id: true, name: true }, take: 2 }),
      prisma.ecoStay.findMany({ where: { status: 'PUBLISHED', ...textSearch }, select: { id: true, name: true }, take: 2 }),
      prisma.product.findMany({ where: { status: 'PUBLISHED', ...textSearch }, select: { id: true, name: true }, take: 3 })
    ]);

    return [
      ...destinations.map(d => ({ ...d, type: 'DESTINATION' })),
      ...experiences.map(e => ({ ...e, type: 'EXPERIENCE' })),
      ...stays.map(s => ({ ...s, type: 'ECOSTAY' })),
      ...products.map(p => ({ ...p, type: 'PRODUCT' }))
    ];
  }

  // Helper normalizer
  private static normalizeItem(item: any, type: string, targetLat?: number, targetLng?: number) {
    let distance = null;
    if (targetLat && targetLng && item.latitude && item.longitude) {
      distance = this.calculateDistance(targetLat, targetLng, item.latitude, item.longitude);
    }

    let price = null;
    if (type === 'ECOSTAY') price = Number(item.price_per_night);
    else if (type === 'EXPERIENCE' || type === 'PRODUCT') price = Number(item.price);

    return {
      id: item.id,
      type,
      title: item.name,
      description: item.short_description || item.description,
      location: item.location || item.district || null,
      price,
      latitude: item.latitude,
      longitude: item.longitude,
      distance,
      created_at: item.created_at,
      media: item.media || null
    };
  }

  // Haversine formula
  private static calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth's radius in km
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private static deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }
}
