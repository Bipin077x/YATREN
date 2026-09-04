import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ApiError, ErrorCode } from '../types/api';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    roles: string[];
  };
}

import { prisma } from '../utils/db';

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return next(new ApiError(ErrorCode.AUTH_REQUIRED, 'Authentication token is missing', 401));
  }

  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('FATAL: JWT_SECRET is not configured');
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as any;
    
    // Check if token was explicitly revoked
    const jti = decoded.jti || token.substring(token.length - 30); // Use JTI or last 30 chars as ID fallback
    const isRevoked = await prisma.revokedToken.findUnique({
      where: { jti: jti }
    });

    if (isRevoked) {
      return next(new ApiError(ErrorCode.FORBIDDEN, 'Session has been revoked', 403));
    }

    req.user = decoded;
    next();
  } catch (err) {
    next(new ApiError(ErrorCode.FORBIDDEN, 'Invalid or expired token', 403));
  }
};

export const authorize = (allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new ApiError(ErrorCode.FORBIDDEN, 'Not authenticated', 403));
    }
    
    // Check if user has at least one of the allowed roles
    const hasRole = req.user.roles.some((r) => allowedRoles.includes(r));
    if (!hasRole) {
      return next(new ApiError(ErrorCode.FORBIDDEN, 'Insufficient permissions', 403));
    }
    
    next();
  };
};
