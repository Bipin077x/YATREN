/**
 * Abstracted Geocoding Service.
 * This class abstracts away external geocoding providers (Mapbox, Google Maps, OpenStreetMap).
 */
export class GeocodingService {
  /**
   * Resolves a physical string address into geographic coordinates.
   */
  static async geocode(address: string): Promise<{ lat: number; lng: number } | null> {
    // TODO: Connect to actual provider (e.g., Mapbox Geocoding API)
    // For now, return a mock location in Jharkhand based on the text
    if (!address) return null;

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    // Mocked coordinate around Ranchi, Jharkhand
    return {
      lat: 23.3441 + (Math.random() * 0.1 - 0.05),
      lng: 85.3096 + (Math.random() * 0.1 - 0.05),
    };
  }

  /**
   * Resolves geographic coordinates into a human-readable address.
   */
  static async reverseGeocode(lat: number, lng: number): Promise<string | null> {
    // TODO: Connect to actual provider
    await new Promise((resolve) => setTimeout(resolve, 200));
    return `Mocked Location near ${lat.toFixed(4)}, ${lng.toFixed(4)}, Jharkhand, India`;
  }
}
