import { Request, Response, NextFunction } from 'express';
import { ApiResponse, ApiError, ErrorCode } from '../types/api';
import { CMSService } from '../services/cms.service';
import { prisma } from '../utils/db';
import { ContentStatus } from '@prisma/client';
import { ImageService } from '../services/image.service';
import axios from 'axios';

// Helper to sync data to Supabase Yatren table
const syncToSupabase = async (name: string, payload: any, isNew: boolean = false) => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseKey) return;
  
  try {
    if (isNew) {
      await axios.post(
        `${supabaseUrl}/rest/v1/Yatren`,
        payload,
        {
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal'
          }
        }
      );
    } else {
      await axios.patch(
        `${supabaseUrl}/rest/v1/Yatren?name=eq.${encodeURIComponent(name)}`,
        payload,
        {
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal'
          }
        }
      );
    }
  } catch (err) {
    console.error("Failed to sync destination update to Supabase Yatren table:", err);
  }
};

export class DestinationController {
  
  // PUBLIC API: Only returns PUBLISHED destinations
  static async listDestinations(req: Request, res: Response, next: NextFunction) {
    try {
      const publicDestinations = await CMSService.getPublicDestinations();
      const response: ApiResponse = {
        success: true,
        data: publicDestinations,
        message: 'Destinations retrieved successfully'
      };
      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  }

  // PUBLIC API: Get Destination by SEO Slug
  static async getDestinationBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const slug = req.params.slug as string;
      const destination = await prisma.destination.findUnique({
        where: { slug }
      });

      if (!destination || destination.status !== ContentStatus.PUBLISHED) {
        throw new ApiError(ErrorCode.NOT_FOUND, 'Destination not found', 404);
      }

      const response: ApiResponse = {
        success: true,
        data: destination,
        message: 'Destination retrieved successfully'
      };
      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  }

  // ADMIN API: Publish Content
  static async publishDestination(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const user = (req as any).user;
      
      const published = await CMSService.publishContent(id, user.id);
      
      const destination = await prisma.destination.findUnique({ where: { id } });
      if (destination) {
        await syncToSupabase(destination.name, { status: 'PUBLISHED' });
      }
      
      const response: ApiResponse = {
        success: true,
        data: published,
        message: 'Destination published successfully'
      };
      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  }

  // ADMIN API: Create Draft Destination
  static async createDraft(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, slug, description, latitude, longitude } = req.body;
      const user = (req as any).user;

      const draft = await prisma.destination.create({
        data: {
          name,
          slug,
          description,
          latitude,
          longitude,
          status: ContentStatus.DRAFT,
          created_by_id: user.id
        }
      });

      await syncToSupabase(draft.name, {
        name: draft.name,
        description: draft.description,
        latitude: draft.latitude,
        longitude: draft.longitude,
        status: 'DRAFT',
      }, true);

      const response: ApiResponse = {
        success: true,
        data: draft,
        message: 'Draft destination created successfully'
      };
      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  }

  // ADMIN API: Update Destination
  static async updateDestination(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const data = req.body;
      const user = (req as any).user;

      const updated = await prisma.destination.update({
        where: { id },
        data: {
          ...data,
          updated_by_id: user.id
        }
      });

      await syncToSupabase(updated.name, {
        name: updated.name,
        short_description: updated.short_description,
        description: updated.description,
        district: updated.district,
        state: updated.state,
        latitude: updated.latitude,
        longitude: updated.longitude,
        categories: updated.categories
      });

      const response: ApiResponse = {
        success: true,
        data: updated,
        message: 'Destination updated successfully'
      };
      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  }

  // ADMIN API: Search for an image using the ImageService
  static async searchImage(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const destination = await prisma.destination.findUnique({ where: { id } });
      
      if (!destination) {
        throw new ApiError(ErrorCode.NOT_FOUND, 'Destination not found', 404);
      }

      const result = await ImageService.searchDestinationImage(destination.name, destination.district || '');

      const response: ApiResponse = {
        success: true,
        data: result,
        message: result ? 'Image found' : 'No suitable image found'
      };
      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  }

  // ADMIN API: Update Image fields directly
  static async updateImage(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { image_url, image_source, image_source_url, image_status, admin_image_url } = req.body;
      const user = (req as any).user;

      const updated = await prisma.destination.update({
        where: { id },
        data: {
          image_url,
          image_source,
          image_source_url,
          image_status,
          admin_image_url,
          updated_by_id: user.id
        }
      });

      // Sync with Supabase Yatren table
      await syncToSupabase(updated.name, {
        image_url,
        image_source,
        image_status,
        admin_image_url
      });

      const response: ApiResponse = {
        success: true,
        data: updated,
        message: 'Destination image updated successfully'
      };
      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  }
}
