import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/api';
import { AuthService } from '../services/auth.service';

export class AuthController {
  
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, name } = req.body;
      const result = await AuthService.registerTraveler(email, password, name);

      const response: ApiResponse = {
        success: true,
        data: result,
        message: 'User registered successfully'
      };
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login(email, password);

      const response: ApiResponse = {
        success: true,
        data: result,
        message: 'Login successful'
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  static async getMe(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user; // Set by authenticate middleware
      const profile = await AuthService.getUserProfile(user.id);

      const response: ApiResponse = {
        success: true,
        data: profile,
        message: 'Profile retrieved successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}
