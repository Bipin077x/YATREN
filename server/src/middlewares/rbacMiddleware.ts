import { Request, Response, NextFunction } from 'express';
import { prisma } from '../utils/db';
import { ApiError, ErrorCode } from '../types/api';

/**
 * Validates if the authenticated user has the required permission.
 * Assumes authMiddleware has already populated req.user.
 */
export const requirePermission = (requiredPermission: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      
      if (!user) {
        throw new ApiError(ErrorCode.AUTH_REQUIRED, 'Authentication required', 401);
      }

      const adminProfile = await prisma.adminProfile.findUnique({
        where: { user_id: user.id }
      });

      if (!adminProfile) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'Insufficient administrative privileges', 403);
      }

      // SUPER_ADMIN bypasses specific permission checks
      if (adminProfile.roles.includes('SUPER_ADMIN')) {
        return next();
      }

      // Check specific permission
      if (!adminProfile.permissions.includes(requiredPermission)) {
        throw new ApiError(ErrorCode.FORBIDDEN, `Missing required permission: ${requiredPermission}`, 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

/**
 * Validates if the authenticated user has one of the allowed roles.
 */
export const requireRole = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      
      if (!user) {
        throw new ApiError(ErrorCode.AUTH_REQUIRED, 'Authentication required', 401);
      }

      const hasRole = user.roles.some((role: string) => allowedRoles.includes(role));
      if (!hasRole) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'Insufficient role privileges', 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
