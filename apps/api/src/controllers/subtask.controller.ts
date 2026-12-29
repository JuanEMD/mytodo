import type { Request, Response, NextFunction } from 'express';
import * as taskService from '../services/task.service.js';

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const subtask = await taskService.createSubtask(req.userId!, req.params.id as string, req.body);
    res.status(201).json({ success: true, data: subtask });
  } catch (error) {
    next(error);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const subtask = await taskService.updateSubtask(req.userId!, req.params.id as string, req.body);
    res.json({ success: true, data: subtask });
  } catch (error) {
    next(error);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await taskService.deleteSubtask(req.userId!, req.params.id as string);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
