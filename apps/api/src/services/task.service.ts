import * as taskModel from '../models/task.model.js';
import * as subtaskModel from '../models/subtask.model.js';
import { toTask, toSubtask } from '../models/types.js';
import { NotFoundError } from '../utils/errors.js';
import type { Task, Subtask, CreateTaskDto, UpdateTaskDto, CreateSubtaskDto, UpdateSubtaskDto } from '@mytodo/shared-types';

export async function getTasks(userId: string): Promise<Task[]> {
  const rows = await taskModel.findAllByUser(userId);
  const tasks = rows.map(toTask);

  const tasksWithSubtasks = await Promise.all(
    tasks.map(async (task) => {
      const subtaskRows = await subtaskModel.findAllByTask(task.id);
      return { ...task, subtasks: subtaskRows.map(toSubtask) };
    }),
  );

  return tasksWithSubtasks;
}

export async function getTask(userId: string, taskId: string): Promise<Task> {
  const row = await taskModel.findById(taskId, userId);
  if (!row) throw new NotFoundError('Task');

  const subtaskRows = await subtaskModel.findAllByTask(taskId);
  return { ...toTask(row), subtasks: subtaskRows.map(toSubtask) };
}

export async function createTask(userId: string, dto: CreateTaskDto): Promise<Task> {
  const row = await taskModel.create(userId, dto.title, dto.notes, dto.isPriority);
  return toTask(row);
}

export async function updateTask(userId: string, taskId: string, dto: UpdateTaskDto): Promise<Task> {
  const row = await taskModel.update(taskId, userId, dto);
  if (!row) throw new NotFoundError('Task');
  return toTask(row);
}

export async function deleteTask(userId: string, taskId: string): Promise<void> {
  const deleted = await taskModel.remove(taskId, userId);
  if (!deleted) throw new NotFoundError('Task');
}

export async function syncTasks(userId: string, tasks: Array<CreateTaskDto & { isCompleted?: boolean }>): Promise<Task[]> {
  const rows = await taskModel.bulkCreate(userId, tasks);
  return rows.map(toTask);
}

export async function createSubtask(userId: string, taskId: string, dto: CreateSubtaskDto): Promise<Subtask> {
  const task = await taskModel.findById(taskId, userId);
  if (!task) throw new NotFoundError('Task');

  const row = await subtaskModel.create(taskId, dto.title);
  return toSubtask(row);
}

export async function updateSubtask(userId: string, subtaskId: string, dto: UpdateSubtaskDto): Promise<Subtask> {
  const subtask = await subtaskModel.findById(subtaskId);
  if (!subtask) throw new NotFoundError('Subtask');

  const task = await taskModel.findById(subtask.task_id, userId);
  if (!task) throw new NotFoundError('Task');

  const row = await subtaskModel.update(subtaskId, dto);
  if (!row) throw new NotFoundError('Subtask');
  return toSubtask(row);
}

export async function deleteSubtask(userId: string, subtaskId: string): Promise<void> {
  const subtask = await subtaskModel.findById(subtaskId);
  if (!subtask) throw new NotFoundError('Subtask');

  const task = await taskModel.findById(subtask.task_id, userId);
  if (!task) throw new NotFoundError('Task');

  await subtaskModel.remove(subtaskId);
}
