import type { Subtask } from './subtask.js';

export interface Task {
  id: string;
  userId: string;
  title: string;
  notes?: string;
  isPriority: boolean;
  isCompleted: boolean;
  subtasks?: Subtask[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskDto {
  title: string;
  notes?: string;
  isPriority?: boolean;
}

export interface UpdateTaskDto {
  title?: string;
  notes?: string;
  isPriority?: boolean;
  isCompleted?: boolean;
}
