import { Request, Response, NextFunction } from 'express';
import { prisma } from '../utils/db';
import { ApiError, ErrorCode } from '../types/api';

/**
 * Ensures the authenticated user actually owns the resource they are trying to modify.
 * Mitigates IDOR (Insecure Direct Object Reference) vulnerabilities.
 * 
 * @param model - The prisma model name (e.g. 'booking', 'order')
 * @param idParam - The URL param containing the resource ID (default: 'id')
 * @param ownerField - The field on the model that points to the owner's user ID (default: 'user_id')
 */
export const requireOwnership = (model: string, idParam = 'id', ownerField = 'user_id') => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const resourceId = req.params[idParam];
      const userId = (req as any).user?.id;

      if (!userId) {
        throw new ApiError(ErrorCode.AUTH_REQUIRED, 'Authentication required', 401);
      }

      if (!resourceId) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Resource ID is required', 400);
      }

      // Dynamically query Prisma to verify ownership
      const dbModel = (prisma as any)[model];
      
      if (!dbModel) {
        throw new Error(`Invalid model specified for ownership check: ${model}`);
      }

      const resource = await dbModel.findUnique({
        where: { id: resourceId },
        select: { [ownerField]: true }
      });

      if (!resource) {
        throw new ApiError(ErrorCode.NOT_FOUND, 'Resource not found', 404);
      }

      if (resource[ownerField] !== userId) {
        console.warn(`[SECURITY] IDOR blocked: User ${userId} attempted to access ${model} ${resourceId}`);
        throw new ApiError(ErrorCode.FORBIDDEN, 'You do not have permission to access this resource', 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
