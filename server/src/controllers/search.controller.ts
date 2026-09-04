import { Request, Response, NextFunction } from 'express';
import { SearchService, SearchParams } from '../services/search/SearchService';

export class SearchController {
  
  /**
   * Main unified search endpoint
   */
  static async search(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        q,
        type,
        lat,
        lng,
        radius,
        minPrice,
        maxPrice,
        page,
        limit,
        sort
      } = req.query;

      const params: SearchParams = {
        q: q as string,
        type: type as any,
        lat: lat ? parseFloat(lat as string) : undefined,
        lng: lng ? parseFloat(lng as string) : undefined,
        radius: radius ? parseFloat(radius as string) : undefined,
        minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        sort: sort as any
      };

      const result = await SearchService.search(params);

      res.status(200).json({
        success: true,
        data: result.data,
        meta: result.meta
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * Lightweight autocomplete endpoint
   */
  static async suggestions(req: Request, res: Response, next: NextFunction) {
    try {
      const q = req.query.q as string;
      const results = await SearchService.suggestions(q);

      res.status(200).json({
        success: true,
        data: results
      });
    } catch (err) {
      next(err);
    }
  }
}
