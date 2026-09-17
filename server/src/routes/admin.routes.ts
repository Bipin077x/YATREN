import { Router } from 'express';
import { AdminUserController } from '../controllers/admin/admin.user.controller';
import { AdminOverviewController } from '../controllers/admin/admin.overview.controller';
import { AdminAnalyticsController } from '../controllers/admin/admin.analytics.controller';
import { requirePermission } from '../middlewares/rbacMiddleware';
import { authenticate } from '../middlewares/authMiddleware';
import { AdminCMSController } from '../controllers/admin/admin.cms.controller';
import { getPendingApplications, approveApplication } from '../controllers/admin.application.controller';

const router = Router();

// All admin routes require basic authentication first
router.use(authenticate);

// ---------------------------------------------------------
// Analytics & Overview
// ---------------------------------------------------------
router.get('/overview', requirePermission('analytics.read'), AdminOverviewController.getOverview);
router.get('/analytics/overview', requirePermission('analytics.read'), AdminAnalyticsController.getOverview);
router.get('/analytics/trends', requirePermission('analytics.read'), AdminAnalyticsController.getTrends);

// ---------------------------------------------------------
// User Management
// ---------------------------------------------------------
router.get('/users', requirePermission('users.read'), AdminUserController.listUsers);
router.post('/users/:id/suspend', requirePermission('users.update'), AdminUserController.suspendUser);
router.post('/users/:id/roles', requirePermission('roles.manage'), AdminUserController.assignRole);

// ---------------------------------------------------------
// CMS Management (Destinations, Experiences, Products)
// ---------------------------------------------------------
router.get('/destinations', requirePermission('content.read'), AdminCMSController.listDestinations);
router.post('/destinations', requirePermission('content.create'), AdminCMSController.createDestination);
router.put('/destinations/:id', requirePermission('content.update'), AdminCMSController.updateDestination);
router.post('/destinations/:id/review', requirePermission('content.update'), AdminCMSController.submitDestinationForReview);
router.post('/destinations/:id/publish', requirePermission('content.publish'), AdminCMSController.publishDestination);
router.post('/destinations/:id/unpublish', requirePermission('content.publish'), AdminCMSController.unpublishDestination);

router.get('/experiences', requirePermission('content.read'), AdminCMSController.listExperiences);
router.post('/experiences', requirePermission('content.create'), AdminCMSController.createExperience);
router.post('/experiences/:id/publish', requirePermission('content.publish'), AdminCMSController.publishExperience);
router.post('/experiences/:id/unpublish', requirePermission('content.publish'), AdminCMSController.unpublishExperience);

router.get('/products', requirePermission('content.read'), AdminCMSController.listProducts);
router.post('/products', requirePermission('content.create'), AdminCMSController.createProduct);
router.post('/products/:id/publish', requirePermission('content.publish'), AdminCMSController.publishProduct);
router.post('/products/:id/unpublish', requirePermission('content.publish'), AdminCMSController.unpublishProduct);

// ---------------------------------------------------------
// Application Verification
// ---------------------------------------------------------
router.get('/applications/pending', requirePermission('users.read'), getPendingApplications);
router.post('/applications/:type/:id/approve', requirePermission('roles.manage'), approveApplication);

export default router;
