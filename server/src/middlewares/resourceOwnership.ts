import { Response, NextFunction } from 'express';
import { ApiError, ErrorCode } from '../types/api';
import { AuthRequest } from './authMiddleware';

/**
 * Higher-order middleware to enforce resource ownership.
 * @param extractOwnerId A function that extracts the owner ID from the request or fetches it from DB.
 */
export const enforceOwnership = (extractOwnerId: (req: AuthRequest) => Promise<string | null>) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'Not authenticated', 403);
      }

      // Admins bypass ownership checks
      if (req.user.roles.includes('ADMIN')) {
        return next();
      }

      const ownerId = await extractOwnerId(req);
      
      if (!ownerId) {
        throw new ApiError(ErrorCode.NOT_FOUND, 'Resource not found', 404);
      }

      if (ownerId !== req.user.id) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'You do not have permission to modify this resource', 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
