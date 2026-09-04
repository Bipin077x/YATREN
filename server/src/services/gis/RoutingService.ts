export interface RoutePoint {
  lat: number;
  lng: number;
}

export interface RouteResponse {
  distanceKm: number;
  durationMins: number;
  geometry: string; // e.g. Polyline
  provider: string;
}

/**
 * Abstracted Routing Service.
 * This class handles calculating distances and travel times between geographic coordinates.
 */
export class RoutingService {
  /**
   * Calculates a route from origin to destination, passing through optional waypoints.
   */
  static async calculateRoute(
    origin: RoutePoint,
    destination: RoutePoint,
    waypoints: RoutePoint[] = []
  ): Promise<RouteResponse> {
    // TODO: Connect to actual provider (e.g., Mapbox Directions API, OSRM)
    // Simulating network calculation
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Calculate a rough straight-line distance, then multiply by a "road curvature" factor (1.4)
    const straightLine = this.haversineDistance(origin.lat, origin.lng, destination.lat, destination.lng);
    const estimatedDistanceKm = straightLine * 1.4; 
    
    // Assume average speed of 45 km/h in Jharkhand terrain
    const durationMins = (estimatedDistanceKm / 45) * 60;

    return {
      distanceKm: parseFloat(estimatedDistanceKm.toFixed(2)),
      durationMins: Math.ceil(durationMins),
      geometry: 'mocked_polyline_string_here',
      provider: 'mock_router_internal',
    };
  }

  private static haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    return R * c;
  }
}
