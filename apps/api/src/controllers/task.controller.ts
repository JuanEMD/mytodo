import type { Request, Response, NextFunction } from 'express';
import * as taskService from '../services/task.service.js';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const tasks = await taskService.getTasks(req.userId!);
    res.json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
}

export async function get(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const task = await taskService.getTask(req.userId!, req.params.id as string);
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const task = await taskService.createTask(req.userId!, req.body);
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const task = await taskService.updateTask(req.userId!, req.params.id as string, req.body);
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await taskService.deleteTask(req.userId!, req.params.id as string);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
