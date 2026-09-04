import { Request, Response, NextFunction } from 'express';
import { EnvironmentService } from '../services/environment/EnvironmentService';
import { ApiError, ErrorCode } from '../types/api';

export class EnvironmentController {
  
  static async getCurrentWeather(req: Request, res: Response, next: NextFunction) {
    try {
      const { lat, lng, destinationId } = req.query;
      
      if (!lat || !lng) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Latitude and Longitude are required', 400);
      }

      const weather = await EnvironmentService.getWeather(
        parseFloat(lat as string), 
        parseFloat(lng as string), 
        destinationId as string
      );

      res.status(200).json({ success: true, data: weather });
    } catch (err) {
      next(err);
    }
  }

  static async getForecast(req: Request, res: Response, next: NextFunction) {
    try {
      const { lat, lng } = req.query;
      
      if (!lat || !lng) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Latitude and Longitude are required', 400);
      }

      // Forecast is bundled inside the weather cache object
      const weather = await EnvironmentService.getWeather(
        parseFloat(lat as string), 
        parseFloat(lng as string)
      );

      res.status(200).json({ success: true, data: weather.forecast || [] });
    } catch (err) {
      next(err);
    }
  }

  static async getAlerts(req: Request, res: Response, next: NextFunction) {
    try {
      const { lat, lng, radius } = req.query;

      const alerts = await EnvironmentService.getActiveAlerts(
        lat ? parseFloat(lat as string) : undefined,
        lng ? parseFloat(lng as string) : undefined,
        radius ? parseFloat(radius as string) : 50
      );

      res.status(200).json({ success: true, data: alerts });
    } catch (err) {
      next(err);
    }
  }
}
