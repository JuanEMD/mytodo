import type { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service.js';
import * as taskService from '../services/task.service.js';
import * as userModel from '../models/user.model.js';
import { env } from '../config/env.js';

const COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

function setTokenCookie(res: Response, token: string): void {
  res.cookie('token', token, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: COOKIE_MAX_AGE,
    path: '/',
  });
}

export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.register(email, password);

    setTokenCookie(res, token);

    res.status(201).json({ success: true, data: { user } });
  } catch (error) {
    next(error);
  }
}

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.login(email, password);

    setTokenCookie(res, token);

    res.json({ success: true, data: { user } });
  } catch (error) {
    next(error);
  }
}

export async function logout(_req: Request, res: Response): Promise<void> {
  res.clearCookie('token', { path: '/' });
  res.json({ success: true, message: 'Logged out' });
}

export async function getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await userModel.findById(req.userId!);
    if (!user) {
      res.status(404).json({ success: false, error: 'User not found' });
      return;
    }
    res.json({ success: true, data: { user: { id: user.id, email: user.email, createdAt: user.created_at } } });
  } catch (error) {
    next(error);
  }
}

export async function syncLocalTasks(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const userId = req.userId!;
    const { tasks } = req.body;
    const created = await taskService.syncTasks(userId, tasks);
    res.status(201).json({ success: true, data: created });
  } catch (error) {
    next(error);
  }
}
