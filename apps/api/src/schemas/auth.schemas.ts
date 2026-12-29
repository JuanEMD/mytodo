import { z } from 'zod';
import type { ZodTypeAny } from 'zod';

export const registerSchema: { body: ZodTypeAny } = {
  body: z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
  }),
};

export const loginSchema: { body: ZodTypeAny } = {
  body: z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(1, 'Password is required'),
  }),
};

export const syncTasksSchema: { body: ZodTypeAny } = {
  body: z.object({
    tasks: z.array(z.object({
      title: z.string().min(1).max(500),
      notes: z.string().max(5000).optional(),
      isPriority: z.boolean().optional(),
      isCompleted: z.boolean().optional(),
      subtasks: z.array(z.object({
        title: z.string().min(1).max(500),
        isCompleted: z.boolean().optional(),
      })).optional(),
    })),
  }),
};
