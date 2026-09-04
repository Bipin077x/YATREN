import { prisma } from '../../utils/db';
import { CommunicationQueue } from './CommunicationQueue';
import { NotificationPriority } from '@prisma/client';

export interface DispatchOptions {
  userId: string;
  type: string; // 'BOOKING', 'ORDER', 'SECURITY', 'MARKETING'
  title: string;
  message: string;
  priority?: NotificationPriority;
  payload?: any;
  template?: string;
  forceBypassPreferences?: boolean; // For critical safety/security
}

export class NotificationService {
  /**
   * Dispatches a notification across configured channels respecting user preferences
   */
  static async dispatch(options: DispatchOptions) {
    const { userId, type, title, message, priority = NotificationPriority.NORMAL, payload, template, forceBypassPreferences } = options;

    // 1. Fetch User Preferences
    let preferences = await prisma.notificationPreference.findUnique({
      where: { user_id_category: { user_id: userId, category: type } }
    });

    // If no explicit preference, assume defaults (Safety/Security always on, others default mostly on)
    if (!preferences) {
      preferences = {
        id: 'default',
        user_id: userId,
        category: type,
        email: true,
        sms: type === 'SECURITY' || type === 'SAFETY',
        push: true,
        in_app: true,
        updated_at: new Date()
      };
    }

    // 2. Security/Safety Override
    const isCritical = forceBypassPreferences || type === 'SECURITY' || type === 'SAFETY' || priority === NotificationPriority.CRITICAL;

    // 3. Dispatch In-App Notification (always triggered if in_app is true or is critical)
    if (preferences.in_app || isCritical) {
      await prisma.notification.create({
        data: {
          user_id: userId,
          type,
          title,
          message,
          channel: 'IN_APP',
          priority
        }
      });
    }

    // 4. Dispatch to Background Queue for External Channels
    
    // Email
    if (preferences.email || isCritical) {
      await CommunicationQueue.enqueue(
        userId,
        type,
        'EMAIL',
        { title, message, ...payload },
        template
      );
    }

    // Push
    if (preferences.push || isCritical) {
      await CommunicationQueue.enqueue(
        userId,
        type,
        'PUSH',
        { title, body: message, ...payload }
      );
    }

    // SMS (usually off by default unless critical or opted-in)
    if (preferences.sms || (isCritical && priority === NotificationPriority.CRITICAL)) {
      await CommunicationQueue.enqueue(
        userId,
        type,
        'SMS',
        { message: `${title}: ${message}` }
      );
    }
  }
}
