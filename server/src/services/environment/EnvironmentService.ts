import { prisma } from '../../utils/db';
import { OpenMeteoWeatherProvider } from './WeatherProvider';
import { AlertSeverity } from '@prisma/client';

const weatherProvider = new OpenMeteoWeatherProvider();
const WEATHER_CACHE_TTL_MINUTES = 60;

export class EnvironmentService {
  /**
   * Fetch current weather from Cache. If missing or expired, fetch from Provider.
   */
  static async getWeather(lat: number, lng: number, destinationId?: string) {
    // 1. Check Cache
    const existingCache = await prisma.weatherCache.findFirst({
      where: {
        latitude: lat,
        longitude: lng,
      }
    });

    // 2. Return Cache if Fresh
    if (existingCache && existingCache.expires_at > new Date()) {
      return { ...existingCache, cached: true };
    }

    // 3. Fetch from Provider
    const freshData = await weatherProvider.getCurrentWeather(lat, lng);
    const forecast = await weatherProvider.getForecast(lat, lng, 3);
    
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + WEATHER_CACHE_TTL_MINUTES);

    // 4. Update Cache
    const dataToSave = {
      destination_id: destinationId,
      latitude: lat,
      longitude: lng,
      temperature: freshData.temperature,
      humidity: freshData.humidity,
      wind_speed: freshData.wind_speed,
      wind_direction: freshData.wind_direction,
      condition: freshData.condition,
      rainfall: freshData.rainfall,
      provider: freshData.provider,
      observed_at: freshData.observed_at,
      fetched_at: new Date(),
      expires_at: expiresAt,
      forecast: forecast as any, // Array JSON
    };

    let cacheRecord;
    if (existingCache) {
      cacheRecord = await prisma.weatherCache.update({
        where: { id: existingCache.id },
        data: dataToSave
      });
    } else {
      cacheRecord = await prisma.weatherCache.create({
        data: dataToSave
      });
    }

    return { ...cacheRecord, cached: false };
  }

  /**
   * Retrieve active alerts intersecting with a geographic radius
   */
  static async getActiveAlerts(lat?: number, lng?: number, radiusKm: number = 50) {
    // Fetch all active alerts. In MVP, we fetch all and filter in-memory if coordinates provided.
    // With PostGIS, this would be a native ST_DWithin query.
    
    const activeAlerts = await prisma.environmentalAlert.findMany({
      where: {
        is_active: true,
        expires_at: { gt: new Date() }
      },
      orderBy: { issued_at: 'desc' }
    });

    if (lat && lng) {
      return activeAlerts.filter(alert => {
        if (!alert.latitude || !alert.longitude) return true; // Global/Statewide alert
        const distance = this.calculateDistance(lat, lng, alert.latitude, alert.longitude);
        const alertRadius = alert.radius || 100; // default 100km radius if not specified
        return distance <= (radiusKm + alertRadius);
      });
    }

    return activeAlerts;
  }

  /**
   * Helper for distance filtering
   */
  private static calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
}
