import { Request, Response } from 'express';
import { prisma } from '../utils/db';
import { ApiError, ErrorCode } from '../types/api';

export const getPendingApplications = async (req: any, res: any) => {
  try {
    const propertyApps = await prisma.propertyApplication.findMany({
      where: { status: 'PENDING' },
      include: { applicant: { select: { id: true, email: true } } }
    });

    const experienceApps = await prisma.experienceApplication.findMany({
      where: { status: 'PENDING' },
      include: { applicant: { select: { id: true, email: true } } }
    });

    const artisanApps = await prisma.artisanApplication.findMany({
      where: { status: 'PENDING' },
      include: { applicant: { select: { id: true, email: true } } }
    });

    return res.status(200).json({
      success: true,
      data: {
        propertyApplications: propertyApps,
        experienceApplications: experienceApps,
        artisanApplications: artisanApps
      }
    });
  } catch (error) {
    console.error('Error fetching applications:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const approveApplication = async (req: any, res: any) => {
  try {
    const { id, type } = req.params;
    const adminId = req.user?.id;

    if (!adminId) {
      throw new ApiError(ErrorCode.AUTH_REQUIRED, 'Admin ID required', 401);
    }

    let applicantId: string | null = null;
    let businessName: string = '';

    if (type === 'property') {
      const app = await prisma.propertyApplication.findUnique({ where: { id } });
      if (!app) throw new ApiError(ErrorCode.NOT_FOUND, 'Application not found', 404);
      
      await prisma.propertyApplication.update({
        where: { id },
        data: { status: 'APPROVED', reviewer_id: adminId, reviewed_at: new Date() }
      });
      
      applicantId = app.applicant_id;
      businessName = app.property_name;
    } else if (type === 'experience') {
      const app = await prisma.experienceApplication.findUnique({ where: { id } });
      if (!app) throw new ApiError(ErrorCode.NOT_FOUND, 'Application not found', 404);
      
      await prisma.experienceApplication.update({
        where: { id },
        data: { status: 'APPROVED', reviewer_id: adminId, reviewed_at: new Date() }
      });
      
      applicantId = app.applicant_id;
      businessName = app.experience_name;
    } else if (type === 'artisan') {
      const app = await prisma.artisanApplication.findUnique({ where: { id } });
      if (!app) throw new ApiError(ErrorCode.NOT_FOUND, 'Application not found', 404);
      
      await prisma.artisanApplication.update({
        where: { id },
        data: { status: 'APPROVED', reviewer_id: adminId, reviewed_at: new Date() }
      });
      
      applicantId = app.applicant_id;
      businessName = app.business_name;
    } else {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Invalid application type', 400);
    }

    // Role Promotion
    const user = await prisma.user.findUnique({ where: { id: applicantId } });
    if (!user) throw new ApiError(ErrorCode.NOT_FOUND, 'Applicant not found', 404);

    const targetRole = type === 'artisan' ? 'ARTISAN' : 'HOST';
    
    if (!user.roles.includes(targetRole as any)) {
      await prisma.user.update({
        where: { id: applicantId },
        data: { roles: { push: targetRole as any } }
      });
    }

    // Profile Creation (if missing)
    if (type === 'artisan') {
      const existingProfile = await prisma.artisanProfile.findUnique({ where: { user_id: applicantId } });
      if (!existingProfile) {
        await prisma.artisanProfile.create({
          data: {
            user_id: applicantId,
            business_name: businessName,
            verification_status: 'APPROVED'
          }
        });
      }
    } else {
      const existingHostProfile = await prisma.hostProfile.findUnique({ where: { user_id: applicantId } });
      if (!existingHostProfile) {
        await prisma.hostProfile.create({
          data: {
            user_id: applicantId,
            business_name: businessName,
            verification_status: 'APPROVED'
          }
        });
      }
    }

    // Dispatch Notification
    await prisma.notification.create({
      data: {
        user_id: applicantId,
        type: 'ACCOUNT',
        title: `${targetRole === 'ARTISAN' ? 'Artisan' : 'Host'} Application Approved! 🎉`,
        message: `Congratulations! Your application for "${businessName}" has been approved. You now have access to the ${targetRole === 'ARTISAN' ? 'Artisan Dashboard' : 'Host Dashboard'}.`,
        priority: 'HIGH'
      }
    });

    // In a full implementation, we would also copy the application data to the EcoStay or Experience table here.
    // For Phase 5 MVP, promoting the role is the core requirement.

    return res.status(200).json({
      success: true,
      message: 'Application approved and user promoted to HOST'
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    console.error('Error approving application:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
