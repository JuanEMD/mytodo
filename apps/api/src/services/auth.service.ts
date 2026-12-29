import * as userModel from '../models/user.model.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { signToken } from '../utils/jwt.js';
import { toUser } from '../models/types.js';
import { ConflictError, UnauthorizedError } from '../utils/errors.js';
import type { User } from '@mytodo/shared-types';

export async function register(email: string, password: string) {
  const existing = await userModel.findByEmail(email);
  if (existing) {
    throw new ConflictError('Email already registered');
  }

  const passwordHash = await hashPassword(password);
  const userRow = await userModel.create(email, passwordHash);
  const user: User = toUser(userRow);
  const token = signToken({ userId: user.id });

  return { user, token };
}

export async function login(email: string, password: string) {
  const userRow = await userModel.findByEmail(email);
  if (!userRow) {
    throw new UnauthorizedError('Invalid email or password');
  }

  const isValid = await comparePassword(password, userRow.password_hash);
  if (!isValid) {
    throw new UnauthorizedError('Invalid email or password');
  }

  const user: User = toUser(userRow);
  const token = signToken({ userId: user.id });

  return { user, token };
}
