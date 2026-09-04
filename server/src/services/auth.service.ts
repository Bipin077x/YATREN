

import { prisma } from '../utils/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ApiError, ErrorCode } from '../types/api';
import { Role } from '@prisma/client';

export class AuthService {
  private static readonly SALT_ROUNDS = 10;
  private static get JWT_SECRET() {
    if (!process.env.JWT_SECRET) {
      throw new Error('FATAL: JWT_SECRET is not configured');
    }
    return process.env.JWT_SECRET;
  }
  private static readonly JWT_EXPIRES_IN = '7d';

  static async registerTraveler(email: string, passwordPlain: string, name: string) {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new ApiError(ErrorCode.CONFLICT, 'Email is already in use', 409);
    }

    // Hash password
    const password_hash = await bcrypt.hash(passwordPlain, this.SALT_ROUNDS);

    // Create user and profile in a transaction
    const user = await prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          email,
          password_hash,
          roles: [Role.TRAVELER],
          status: 'ACTIVE', // For simplicity in this demo, auto-active
        },
      });

      await tx.travelerProfile.create({
        data: {
          user_id: newUser.id,
          display_name: name,
        },
      });

      // Audit Log
      await tx.auditLog.create({
        data: {
          actor_id: newUser.id,
          action: 'REGISTER',
          entity_type: 'USER',
          entity_id: newUser.id,
        },
      });

      return newUser;
    });

    return this.generateAuthResponse(user);
  }

  static async login(email: string, passwordPlain: string) {
    const user = await prisma.user.findUnique({ where: { email } });

    // Prevent enumeration timing attacks by always hashing, but keeping it simple here
    if (!user) {
      throw new ApiError(ErrorCode.AUTH_REQUIRED, 'Invalid credentials', 401);
    }

    const isValid = await bcrypt.compare(passwordPlain, user.password_hash);
    if (!isValid) {
      throw new ApiError(ErrorCode.AUTH_REQUIRED, 'Invalid credentials', 401);
    }

    if (user.status === 'SUSPENDED' || user.status === 'DEACTIVATED') {
      throw new ApiError(ErrorCode.FORBIDDEN, `Account is ${user.status.toLowerCase()}`, 403);
    }

    // Audit Log
    await prisma.auditLog.create({
      data: {
        actor_id: user.id,
        action: 'LOGIN',
        entity_type: 'USER',
        entity_id: user.id,
      },
    });

    return this.generateAuthResponse(user);
  }

  static async getUserProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        phone: true,
        status: true,
        roles: true,
        travelerProfile: true,
        hostProfile: true,
        artisanProfile: true,
      },
    });

    if (!user) {
      throw new ApiError(ErrorCode.NOT_FOUND, 'User not found', 404);
    }

    return user;
  }

  private static generateAuthResponse(user: any) {
    const payload = {
      id: user.id,
      roles: user.roles,
    };

    const token = jwt.sign(payload, this.JWT_SECRET, {
      expiresIn: this.JWT_EXPIRES_IN,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        roles: user.roles,
        status: user.status,
      },
      token,
    };
  }
}
