import { localExperiencesData, type LocalExperience } from '../../data/localExperiencesData';

export interface LocalExperienceSearchParams {
  search?: string;
  category?: string;
  subcategory?: string;
  district?: string;
  location?: string;
  difficulty?: string;
  priceMin?: number;
  priceMax?: number;
  duration?: string;
  recommended?: boolean;
  featured?: boolean;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface LocalExperienceResponse {
  success: boolean;
  data: LocalExperience[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Haversine distance calculation in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export const localExperienceApi = {
  async list(params: LocalExperienceSearchParams = {}): Promise<LocalExperienceResponse> {
    await delay(300); // Simulate network latency
    
    let filtered = [...localExperiencesData];
    
    // Only published
    filtered = filtered.filter(exp => exp.is_published);

    // Apply filters
    if (params.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(exp => 
        (exp.name || '').toLowerCase().includes(q) ||
        (exp.short_description || '').toLowerCase().includes(q) ||
        (exp.full_description || '').toLowerCase().includes(q) ||
        (exp.category || '').toLowerCase().includes(q) ||
        (exp.subcategory || '').toLowerCase().includes(q) ||
        (exp.district || '').toLowerCase().includes(q) ||
        (exp.location || '').toLowerCase().includes(q) ||
        (exp.village || '').toLowerCase().includes(q) ||
        (exp.host_type || '').toLowerCase().includes(q)
      );
    }
    
    if (params.category) {
      filtered = filtered.filter(exp => exp.category === params.category);
    }
    
    if (params.subcategory) {
      filtered = filtered.filter(exp => exp.subcategory === params.subcategory);
    }
    
    if (params.district) {
      filtered = filtered.filter(exp => exp.district === params.district);
    }
    
    if (params.location) {
      // location search can be district, location, or village
      const q = params.location.toLowerCase();
      filtered = filtered.filter(exp => 
        (exp.district || '').toLowerCase().includes(q) ||
        (exp.location || '').toLowerCase().includes(q) ||
        (exp.village || '').toLowerCase().includes(q)
      );
    }
    
    if (params.difficulty) {
      filtered = filtered.filter(exp => exp.difficulty === params.difficulty);
    }
    
    if (params.priceMin !== undefined) {
      filtered = filtered.filter(exp => exp.price >= params.priceMin!);
    }
    
    if (params.priceMax !== undefined) {
      filtered = filtered.filter(exp => exp.price <= params.priceMax!);
    }
    
    if (params.recommended) {
      filtered = filtered.filter(exp => exp.is_recommended);
    }
    
    if (params.featured) {
      filtered = filtered.filter(exp => exp.is_featured);
    }

    // Apply sorting
    if (params.sort) {
      switch (params.sort) {
        case 'Recommended':
          filtered.sort((a, b) => {
            if (a.is_recommended !== b.is_recommended) return a.is_recommended ? -1 : 1;
            if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
            return b.sustainability_score - a.sustainability_score;
          });
          break;
        case 'Highest Rated':
          filtered.sort((a, b) => {
            const ratingA = a.review_count > 0 ? a.rating : -1;
            const ratingB = b.review_count > 0 ? b.rating : -1;
            return ratingB - ratingA;
          });
          break;
        case 'Price: Low to High':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'Highest Sustainability':
          filtered.sort((a, b) => b.sustainability_score - a.sustainability_score);
          break;
        case 'Shortest Duration':
          filtered.sort((a, b) => a.duration_minutes - b.duration_minutes);
          break;
        case 'Newest':
          filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
          break;
        // Nearest is handled specially if coordinates are passed, but standard list might not have it.
      }
    }

    // Pagination
    const page = params.page || 1;
    const limit = params.limit || 12;
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const end = start + limit;
    
    return {
      success: true,
      data: filtered.slice(start, end),
      pagination: {
        page,
        limit,
        total,
        totalPages
      }
    };
  },

  async getBySlug(slug: string): Promise<{ success: boolean; data: LocalExperience | null; message?: string }> {
    await delay(200);
    const exp = localExperiencesData.find(e => e.slug === slug && e.is_published);
    if (!exp) return { success: false, data: null, message: 'Experience not found' };
    return { success: true, data: exp };
  },

  async getNearby(lat: number, lng: number, radiusKm: number = 25, excludeSlug?: string): Promise<{ success: boolean; data: (LocalExperience & { distance: number })[] }> {
    await delay(200);
    const nearby = localExperiencesData
      .filter(exp => exp.is_published && exp.slug !== excludeSlug && exp.latitude && exp.longitude)
      .map(exp => ({
        ...exp,
        distance: calculateDistance(lat, lng, exp.latitude!, exp.longitude!)
      }))
      .filter(exp => exp.distance <= radiusKm)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 4); // Limit to top 4 nearby

    return { success: true, data: nearby };
  }
};
