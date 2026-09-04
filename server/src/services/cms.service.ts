import { prisma } from '../utils/db';
import { ApiError, ErrorCode } from '../types/api';
import { ContentStatus, Destination } from '@prisma/client';

export class CMSService {
  
  /**
   * Get all fully published destinations (for public API)
   */
  static async getPublicDestinations() {
    return await prisma.destination.findMany({
      where: {
        status: ContentStatus.PUBLISHED,
        deleted_at: null,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        short_description: true,
        district: true,
        latitude: true,
        longitude: true,
        media: true,
        categories: true,
        highlights: true,
      }
    });
  }

  /**
   * Submits a Draft for Review
   */
  static async submitForReview(destinationId: string, userId: string) {
    const destination = await prisma.destination.findUnique({ where: { id: destinationId } });
    if (!destination) throw new ApiError(ErrorCode.NOT_FOUND, 'Destination not found', 404);

    if (destination.status !== ContentStatus.DRAFT) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Only drafts can be submitted for review', 400);
    }

    return await prisma.destination.update({
      where: { id: destinationId },
      data: {
        status: ContentStatus.REVIEW,
        updated_by_id: userId,
      }
    });
  }

  /**
   * Publishes content. Enforces strict GIS and Data presence requirements before publishing.
   */
  static async publishContent(destinationId: string, reviewerId: string) {
    const destination = await prisma.destination.findUnique({ where: { id: destinationId } });
    
    if (!destination) {
      throw new ApiError(ErrorCode.NOT_FOUND, 'Destination not found', 404);
    }

    if (destination.status !== ContentStatus.REVIEW) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Only content in REVIEW state can be published', 400);
    }

    // CMS Constraint #45: LOCATION VALIDATION
    if (!destination.latitude || !destination.longitude) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Cannot publish destination without valid GIS coordinates', 400);
    }

    const nextVersion = destination.version + 1;

    // Transaction to safely update status and create the audit snapshot
    const updated = await prisma.$transaction(async (tx) => {
      const pub = await tx.destination.update({
        where: { id: destinationId },
        data: {
          status: ContentStatus.PUBLISHED,
          updated_by_id: reviewerId,
          version: nextVersion
        }
      });

      // Snapshot for CMS Content History #39
      await tx.contentVersion.create({
        data: {
          entity_type: 'DESTINATION',
          entity_id: pub.id,
          version: nextVersion,
          author_id: reviewerId,
          snapshot: pub as unknown as any, // Full record snapshot
        }
      });

      return pub;
    });

    return updated;
  }
}
