import { z } from 'zod';
import type { ZodTypeAny } from 'zod';

export const createTaskSchema: { body: ZodTypeAny } = {
  body: z.object({
    title: z.string().min(1, 'Title is required').max(500),
    notes: z.string().max(5000).optional(),
    isPriority: z.boolean().optional(),
  }),
};

export const updateTaskSchema: { params: ZodTypeAny; body: ZodTypeAny } = {
  params: z.object({
    id: z.string().uuid('Invalid task ID'),
  }),
  body: z.object({
    title: z.string().min(1).max(500).optional(),
    notes: z.string().max(5000).nullable().optional(),
    isPriority: z.boolean().optional(),
    isCompleted: z.boolean().optional(),
  }),
};

export const taskIdParamSchema: { params: ZodTypeAny } = {
  params: z.object({
    id: z.string().uuid('Invalid task ID'),
  }),
};

export const createSubtaskSchema: { params: ZodTypeAny; body: ZodTypeAny } = {
  params: z.object({
    id: z.string().uuid('Invalid task ID'),
  }),
  body: z.object({
    title: z.string().min(1, 'Title is required').max(500),
  }),
};

export const updateSubtaskSchema: { params: ZodTypeAny; body: ZodTypeAny } = {
  params: z.object({
    id: z.string().uuid('Invalid subtask ID'),
  }),
  body: z.object({
    title: z.string().min(1).max(500).optional(),
    isCompleted: z.boolean().optional(),
  }),
};
