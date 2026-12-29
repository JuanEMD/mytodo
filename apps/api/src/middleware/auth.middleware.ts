import type { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.js';
import { UnauthorizedError } from '../utils/errors.js';
import * as userModel from '../models/user.model.js';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export async function authMiddleware(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    const token = req.cookies?.token;

    const bearerToken = authHeader?.startsWith('Bearer ')
      ? authHeader.slice(7)
      : token;

    if (!bearerToken) {
      throw new UnauthorizedError('Authentication required');
    }

    const payload = verifyToken(bearerToken);
    const user = await userModel.findById(payload.userId);

    if (!user) {
      throw new UnauthorizedError('User not found');
    }

    req.userId = user.id;
    next();
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      next(error);
    } else {
      next(new UnauthorizedError('Invalid or expired token'));
    }
  }
}
