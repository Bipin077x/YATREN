import { prisma } from '../../utils/db';
import { Prisma } from '@prisma/client';

export class AnalyticsService {
  /**
   * Safe list of event names. Prevents random garbage from clogging the DB.
   */
  private static VALID_EVENTS = new Set([
    'destination_viewed',
    'search_performed',
    'booking_started',
    'booking_confirmed',
    'booking_cancelled',
    'product_viewed',
    'add_to_cart',
    'order_completed',
    'ai_trip_generated'
  ]);

  /**
   * Tracks an event originating from a Frontend Client UI
   */
  static async trackClientEvent(
    eventName: string,
    properties: Record<string, any>,
    userId?: string,
    sessionId?: string
  ) {
    if (!this.VALID_EVENTS.has(eventName)) {
      console.warn(`[Analytics] Dropped invalid client event: ${eventName}`);
      return;
    }

    // Data Minimization & Safety: Strip obvious secrets if they somehow leak from client
    this.sanitizeProperties(properties);

    await this.saveEvent(eventName, properties, 'CLIENT', userId, sessionId);
  }

  /**
   * Tracks an authoritative backend event (e.g. actual successful payment).
   * This is trusted data used for true financial/conversion KPIs.
   */
  static async trackServerEvent(
    eventName: string,
    properties: Record<string, any>,
    userId?: string
  ) {
    if (!this.VALID_EVENTS.has(eventName)) {
      console.warn(`[Analytics] Dropped invalid server event: ${eventName}`);
      return;
    }

    await this.saveEvent(eventName, properties, 'SERVER', userId);
  }

  private static async saveEvent(
    eventName: string,
    properties: Record<string, any>,
    source: 'CLIENT' | 'SERVER',
    userId?: string,
    sessionId?: string
  ) {
    try {
      await prisma.analyticsEvent.create({
        data: {
          event_name: eventName,
          user_id: userId,
          session_id: sessionId,
          properties: properties as Prisma.InputJsonValue,
          source
        }
      });
    } catch (error) {
      // Never crash the main application thread for an analytics failure
      console.error(`[Analytics] Failed to save event ${eventName}:`, error);
    }
  }

  /**
   * Removes PII or sensitive keys from generic properties JSON
   */
  private static sanitizeProperties(properties: Record<string, any>) {
    const blacklistedKeys = ['password', 'card', 'cvv', 'token', 'secret'];
    
    for (const key of Object.keys(properties)) {
      if (blacklistedKeys.some(blocked => key.toLowerCase().includes(blocked))) {
        delete properties[key];
      }
    }
  }
}
