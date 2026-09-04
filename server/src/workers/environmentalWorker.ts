import { prisma } from '../utils/db';
import { AlertSeverity } from '@prisma/client';
import { NotificationService, DispatchOptions } from '../services/communication/NotificationService';

export class EnvironmentalWorker {
  /**
   * Scrapes/Fetches alerts from official API and ingests them.
   * Mocked for MVP to simulate finding a new storm alert.
   */
  static async pollEnvironmentalAlerts() {
    console.log('[EnvironmentalWorker] Polling for fresh environmental alerts...');

    // MOCK: Simulate fetching from a Government Weather API
    const fetchedAlerts = [
      {
        source: 'IMD_API',
        type: 'Storm',
        title: 'Heavy Thunderstorm Warning',
        description: 'Severe thunderstorms expected in the Ranchi district with high winds.',
        severity: AlertSeverity.CRITICAL,
        latitude: 23.3441,
        longitude: 85.3096,
        radius: 50,
        expires_at: new Date(Date.now() + 1000 * 60 * 60 * 4) // 4 hours from now
      }
    ];

    for (const alertData of fetchedAlerts) {
      // Check if this exact alert already exists (by title and approximate location/time)
      const exists = await prisma.environmentalAlert.findFirst({
        where: {
          title: alertData.title,
          is_active: true
        }
      });

      if (!exists) {
        console.log(`[EnvironmentalWorker] Found NEW alert: ${alertData.title}`);
        
        const newAlert = await prisma.environmentalAlert.create({
          data: {
            ...alertData,
            issued_at: new Date()
          }
        });

        // If the alert is CRITICAL, pipe it immediately to the Notification Service
        if (newAlert.severity === AlertSeverity.CRITICAL) {
          console.log(`[EnvironmentalWorker] Dispatching CRITICAL alert to all users...`);
          
          // Note: In reality, you'd target users in the affected radius. 
          // For MVP, we'll assume a global broadcast simulation to a subset or log it.
          // await NotificationService.dispatch({
          //   userId: 'affected_user_id',
          //   type: 'SAFETY',
          //   title: newAlert.title,
          //   message: newAlert.description,
          //   priority: 'CRITICAL',
          //   forceBypassPreferences: true
          // });
        }
      }
    }

    // Expire old alerts
    await prisma.environmentalAlert.updateMany({
      where: {
        is_active: true,
        expires_at: { lt: new Date() }
      },
      data: { is_active: false }
    });
  }
}

// In a real environment, this would run on a setInterval or Cron
// setInterval(() => EnvironmentalWorker.pollEnvironmentalAlerts(), 1000 * 60 * 15); // Every 15 mins
