import { Request, Response, NextFunction } from 'express';
import { CMSService } from '../../services/cms.service';
import { ApiResponse } from '../../types/api';
import { prisma } from '../../utils/db';
import { ContentStatus, ProductStatus } from '@prisma/client';
import { z } from 'zod';

export class AdminCMSController {
  
  // ==========================================
  // DESTINATIONS
  // ==========================================
  static async listDestinations(req: Request, res: Response, next: NextFunction) {
    try {
      const destinations = await prisma.destination.findMany({
        orderBy: { updated_at: 'desc' }
      });
      res.status(200).json({ success: true, data: destinations, message: 'Admin destinations retrieved' });
    } catch (err) {
      next(err);
    }
  }

  static async createDestination(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, slug, description, latitude, longitude, category, district } = req.body;
      const user = (req as any).user;
      const dest = await prisma.destination.create({
        data: {
          name,
          slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
          description,
          latitude: latitude ? parseFloat(latitude) : null,
          longitude: longitude ? parseFloat(longitude) : null,
          categories: category ? [category] : [],
          district,
          status: ContentStatus.DRAFT,
          created_by_id: user.id
        }
      });
      res.status(201).json({ success: true, data: dest, message: 'Draft created' });
    } catch (err) {
      next(err);
    }
  }

  static async updateDestination(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z.string().uuid().parse(req.params.id);
      const { name, description, latitude, longitude, category, district } = req.body;
      const user = (req as any).user;
      
      const dest = await prisma.destination.update({
        where: { id },
        data: {
          name,
          description,
          latitude: latitude ? parseFloat(latitude) : undefined,
          longitude: longitude ? parseFloat(longitude) : undefined,
          categories: category ? [category] : undefined,
          district,
          updated_by_id: user.id
        }
      });
      res.status(200).json({ success: true, data: dest, message: 'Destination updated' });
    } catch (err) {
      next(err);
    }
  }

  static async submitDestinationForReview(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z.string().uuid().parse(req.params.id);
      const user = (req as any).user;
      const updated = await CMSService.submitForReview(id, user.id);
      res.status(200).json({ success: true, data: updated, message: 'Submitted for review' });
    } catch (err) {
      next(err);
    }
  }

  static async publishDestination(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z.string().uuid().parse(req.params.id);
      const user = (req as any).user;
      const updated = await CMSService.publishContent(id, user.id);
      res.status(200).json({ success: true, data: updated, message: 'Published successfully' });
    } catch (err) {
      next(err);
    }
  }

  static async unpublishDestination(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z.string().uuid().parse(req.params.id);
      const user = (req as any).user;
      const updated = await prisma.destination.update({
        where: { id },
        data: { status: ContentStatus.DRAFT, updated_by_id: user.id }
      });
      res.status(200).json({ success: true, data: updated, message: 'Unpublished' });
    } catch (err) {
      next(err);
    }
  }

  // ==========================================
  // EXPERIENCES
  // ==========================================
  static async listExperiences(req: Request, res: Response, next: NextFunction) {
    try {
      const experiences = await prisma.experience.findMany({
        orderBy: { updated_at: 'desc' },
        include: { destination: true }
      });
      res.status(200).json({ success: true, data: experiences, message: 'Admin experiences retrieved' });
    } catch (err) {
      next(err);
    }
  }

  static async createExperience(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, description, duration_mins, capacity, price, destination_id } = req.body;
      const user = (req as any).user;
      const exp = await prisma.experience.create({
        data: {
          name,
          description,
          duration_mins: parseInt(duration_mins),
          capacity: parseInt(capacity),
          price: parseFloat(price),
          destination_id,
          host_id: user.id, // Assuming the admin is creating on behalf or host is doing it
          status: ContentStatus.DRAFT
        }
      });
      res.status(201).json({ success: true, data: exp, message: 'Draft experience created' });
    } catch (err) {
      next(err);
    }
  }

  static async publishExperience(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z.string().uuid().parse(req.params.id);
      const updated = await prisma.experience.update({
        where: { id },
        data: { status: ContentStatus.PUBLISHED }
      });
      res.status(200).json({ success: true, data: updated, message: 'Published successfully' });
    } catch (err) {
      next(err);
    }
  }

  static async unpublishExperience(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z.string().uuid().parse(req.params.id);
      const updated = await prisma.experience.update({
        where: { id },
        data: { status: ContentStatus.DRAFT }
      });
      res.status(200).json({ success: true, data: updated, message: 'Unpublished' });
    } catch (err) {
      next(err);
    }
  }

  // ==========================================
  // PRODUCTS
  // ==========================================
  static async listProducts(req: Request, res: Response, next: NextFunction) {
    try {
      const products = await prisma.product.findMany({
        orderBy: { updated_at: 'desc' },
        include: { artisan: true, variants: { include: { inventory: true } } }
      });
      res.status(200).json({ success: true, data: products, message: 'Admin products retrieved' });
    } catch (err) {
      next(err);
    }
  }

  static async createProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, description, price } = req.body;
      const user = (req as any).user;
      const slug = name.toLowerCase().replace(/\s+/g, '-');
      
      const product = await prisma.product.create({
        data: {
          name,
          slug,
          description,
          artisan_id: user.id,
          status: ProductStatus.DRAFT,
          variants: {
            create: {
              sku: 'SKU-' + Date.now(),
              price: parseFloat(price),
              inventory: { create: { available: 10 } }
            }
          }
        }
      });
      res.status(201).json({ success: true, data: product, message: 'Draft product created' });
    } catch (err) {
      next(err);
    }
  }

  static async publishProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z.string().uuid().parse(req.params.id);
      const updated = await prisma.product.update({
        where: { id },
        data: { status: ProductStatus.PUBLISHED }
      });
      res.status(200).json({ success: true, data: updated, message: 'Published successfully' });
    } catch (err) {
      next(err);
    }
  }

  static async unpublishProduct(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z.string().uuid().parse(req.params.id);
      const updated = await prisma.product.update({
        where: { id },
        data: { status: ProductStatus.DRAFT }
      });
      res.status(200).json({ success: true, data: updated, message: 'Unpublished' });
    } catch (err) {
      next(err);
    }
  }
}
