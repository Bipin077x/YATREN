import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../utils/db';
import { ApiError, ErrorCode } from '../../types/api';
import { AuditService } from '../../services/admin/AuditService';
import { UserStatus } from '@prisma/client';
import { z } from 'zod';

export class AdminUserController {
  
  static async listUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const skip = (page - 1) * limit;

      const users = await prisma.user.findMany({
        skip,
        take: limit,
        select: {
          id: true,
          email: true,
          status: true,
          roles: true,
          created_at: true
        }
      });

      const total = await prisma.user.count();

      res.status(200).json({
        success: true,
        data: users,
        meta: { total, page, limit }
      });
    } catch (err) {
      next(err);
    }
  }

  static async suspendUser(req: Request, res: Response, next: NextFunction) {
    try {
      const adminId = (req as any).user.id;
      const id = z.string().uuid().parse(req.params.id);
      const { reason } = req.body;

      if (!reason) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Suspension reason is required', 400);
      }

      const user = await prisma.user.findUnique({ where: { id } });
      if (!user) throw new ApiError(ErrorCode.NOT_FOUND, 'User not found', 404);

      const updated = await prisma.user.update({
        where: { id },
        data: { status: UserStatus.SUSPENDED }
      });

      // Log the sensitive action
      await AuditService.logAction(adminId, 'SUSPEND_USER', 'USER', id, { reason });

      res.status(200).json({ success: true, message: 'User suspended successfully' });
    } catch (err) {
      next(err);
    }
  }

  static async assignRole(req: Request, res: Response, next: NextFunction) {
    try {
      const adminId = (req as any).user.id;
      const id = z.string().uuid().parse(req.params.id);
      const { roles, permissions } = req.body;

      // Note: In reality, only SUPER_ADMIN should be able to assign roles.
      // This endpoint should be protected by requirePermission('roles.manage').

      let adminProfile = await prisma.adminProfile.findUnique({ where: { user_id: id } });

      if (adminProfile) {
        adminProfile = await prisma.adminProfile.update({
          where: { user_id: id },
          data: { roles, permissions }
        });
      } else {
        adminProfile = await prisma.adminProfile.create({
          data: { user_id: id, roles, permissions }
        });
      }

      await AuditService.logAction(adminId, 'ASSIGN_ROLE', 'USER', id, { roles, permissions });

      res.status(200).json({ success: true, data: adminProfile });
    } catch (err) {
      next(err);
    }
  }
}
