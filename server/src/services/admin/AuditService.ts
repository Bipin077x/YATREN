import { prisma } from '../../utils/db';
import { Prisma } from '@prisma/client';

export class AuditService {
  /**
   * Logs an administrative action immutably.
   * 
   * @param actorId - The ID of the admin performing the action
   * @param action - The action taking place (e.g., 'SUSPEND_USER', 'REFUND_ORDER')
   * @param entityType - The type of resource being modified (e.g., 'USER', 'ORDER')
   * @param entityId - The specific ID of the resource
   * @param metadata - Any additional context (e.g., reason for suspension)
   */
  static async logAction(
    actorId: string,
    action: string,
    entityType: string,
    entityId: string,
    metadata?: any
  ) {
    try {
      await prisma.auditLog.create({
        data: {
          actor_id: actorId,
          action,
          entity_type: entityType,
          entity_id: entityId,
          metadata: metadata ? (metadata as Prisma.InputJsonValue) : undefined
        }
      });
    } catch (error) {
      // We log to console if DB fails, but we don't necessarily want to crash the main request.
      // In a banking app, an audit failure might require rolling back the transaction.
      console.error('[AuditService] Failed to write audit log:', error);
    }
  }
}
