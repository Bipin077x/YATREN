import { Request, Response, NextFunction } from 'express';
import { ProductService, CreateProductDTO, UpdateProductDTO } from '../services/marketplace/ProductService';
import { ApiError, ErrorCode } from '../types/api';
import { ProductStatus, Role } from '@prisma/client';
import { z } from 'zod';

export class ProductController {
  static async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { keyword, category, artisanId, status, skip, take } = req.query;

      // Public API only shows published products, unless user is admin/artisan checking their own
      let queryStatus = status as ProductStatus;
      const user = (req as any).user;
      
      if (!user || (!user.roles.includes(Role.ADMIN) && !user.roles.includes(Role.ARTISAN))) {
         queryStatus = ProductStatus.PUBLISHED;
      }

      const result = await ProductService.listProducts({
        keyword: keyword as string,
        category: category as string,
        artisanId: artisanId as string,
        status: queryStatus,
        skip: skip ? parseInt(skip as string) : undefined,
        take: take ? parseInt(take as string) : undefined,
      });

      res.status(200).json({ success: true, data: result, message: 'Products retrieved' });
    } catch (err) {
      next(err);
    }
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z.string().parse(req.params.id); // slug or ID (Service uses slug, let's treat it as slug)
      const product = await ProductService.getProductBySlug(id);
      res.status(200).json({ success: true, data: product, message: 'Product retrieved' });
    } catch (err) {
      next(err);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;

      if (!user.roles.includes(Role.ARTISAN)) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'Only artisans can create products', 403);
      }

      const data = req.body as CreateProductDTO;
      const product = await ProductService.createProduct(user.id, data);
      
      res.status(201).json({ success: true, data: product, message: 'Product created' });
    } catch (err) {
      next(err);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const id = z.string().parse(req.params.id);
      const data = req.body as UpdateProductDTO;
      
      const isAdmin = user.roles.includes(Role.ADMIN);

      if (!user.roles.includes(Role.ARTISAN) && !isAdmin) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'You do not have permission', 403);
      }

      const product = await ProductService.updateProduct(user.id, id, data, isAdmin);
      res.status(200).json({ success: true, data: product, message: 'Product updated' });
    } catch (err) {
      next(err);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const id = z.string().parse(req.params.id);
      
      const isAdmin = user.roles.includes(Role.ADMIN);

      if (!user.roles.includes(Role.ARTISAN) && !isAdmin) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'You do not have permission', 403);
      }

      await ProductService.deleteProduct(user.id, id, isAdmin);
      res.status(200).json({ success: true, data: {}, message: 'Product archived' });
    } catch (err) {
      next(err);
    }
  }
}
