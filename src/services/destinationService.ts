import type { Destination } from '../data/destinations';
import { destinationsData } from '../data/destinations';

// Helper function to calculate Haversine distance in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; // Distance in km
  return d;
}

export const destinationService = {
  getAllDestinations: (): Destination[] => {
    return destinationsData;
  },

  getAllPublished: (): Destination[] => {
    return destinationsData.filter(d => d.is_published);
  },

  getDestinationById: (id: string): Destination | undefined => {
    return destinationsData.find(d => d.id === id);
  },

  getDestinationBySlug: (slug: string): Destination | undefined => {
    return destinationsData.find(d => d.slug === slug);
  },

  getDestinationsByCategory: (category: string): Destination[] => {
    return destinationsData.filter(d => d.is_published && d.category === category);
  },

  getDestinationsByDistrict: (district: string): Destination[] => {
    return destinationsData.filter(d => d.is_published && d.district === district);
  },

  searchDestinations: (query: string): Destination[] => {
    const q = query.toLowerCase();
    return destinationsData.filter(d => 
      d.is_published && 
      (d.name.toLowerCase().includes(q) || 
       d.district.toLowerCase().includes(q) || 
       d.category.toLowerCase().includes(q))
    );
  },

  getNearbyDestinations: (lat: number, lng: number, radiusKm: number): Array<Destination & { distance: number }> => {
    return destinationsData
      .filter(d => d.is_published)
      .map(d => ({
        ...d,
        distance: calculateDistance(lat, lng, d.latitude, d.longitude)
      }))
      .filter(d => d.distance <= radiusKm)
      .sort((a, b) => a.distance - b.distance);
  },

  getUniqueCategories: (): string[] => {
    const categories = new Set(destinationsData.filter(d => d.is_published).map(d => d.category));
    return Array.from(categories);
  },

  getUniqueDistricts: (): string[] => {
    const districts = new Set(destinationsData.filter(d => d.is_published).map(d => d.district));
    return Array.from(districts);
  },

  updateDestination: (id: string, updates: Partial<Destination>): Destination | null => {
    const index = destinationsData.findIndex(d => d.id === id);
    if (index !== -1) {
      destinationsData[index] = { ...destinationsData[index], ...updates };
      return destinationsData[index];
    }
    return null;
  },

  addDestination: (dest: Destination): Destination => {
    destinationsData.push(dest);
    return dest;
  },

  deleteDestination: (id: string): boolean => {
    const index = destinationsData.findIndex(d => d.id === id);
    if (index !== -1) {
      destinationsData.splice(index, 1);
      return true;
    }
    return false;
  }
};
