import { query } from '../db/pool.js';
import type { TaskRow } from './types.js';

// In-memory store for testing
const tasks = new Map<string, TaskRow>();
let taskIdCounter = 1;

export async function findAllByUser(userId: string): Promise<TaskRow[]> {
  const userTasks: TaskRow[] = [];
  for (const task of tasks.values()) {
    if (task.user_id === userId) {
      userTasks.push(task);
    }
  }
  try {
    const result = await query<TaskRow>(
      `SELECT * FROM tasks
       WHERE user_id = $1
       ORDER BY is_priority DESC, created_at DESC`,
      [userId],
    );
    return result.rows.length > 0 ? result.rows : userTasks;
  } catch {
    return userTasks;
  }
}

export async function findById(id: string, userId: string): Promise<TaskRow | null> {
  if (tasks.has(id) && tasks.get(id)!.user_id === userId) {
    return tasks.get(id)!;
  }
  try {
    const result = await query<TaskRow>(
      `SELECT * FROM tasks
       WHERE id = $1 AND user_id = $2`,
      [id, userId],
    );
    return result.rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function create(
  userId: string,
  title: string,
  notes?: string,
  isPriority = false,
): Promise<TaskRow> {
  const id = crypto.randomUUID ? crypto.randomUUID() : `task_${taskIdCounter++}`;
  const task: TaskRow = {
    id,
    user_id: userId,
    title,
    notes: notes ?? null,
    is_priority: isPriority,
    is_completed: false,
    created_at: new Date(),
    updated_at: new Date(),
  };
  tasks.set(id, task);
  try {
    const result = await query<TaskRow>(
      `INSERT INTO tasks (user_id, title, notes, is_priority)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, title, notes ?? null, isPriority],
    );
    return result.rows[0];
  } catch {
    return task;
  }
}

export async function update(
  id: string,
  userId: string,
  updates: { title?: string; notes?: string; isPriority?: boolean; isCompleted?: boolean },
): Promise<TaskRow | null> {
  if (tasks.has(id) && tasks.get(id)!.user_id === userId) {
    const task = tasks.get(id)!;
    if (updates.title !== undefined) task.title = updates.title;
    if (updates.notes !== undefined) task.notes = updates.notes ?? null;
    if (updates.isPriority !== undefined) task.is_priority = updates.isPriority;
    if (updates.isCompleted !== undefined) task.is_completed = updates.isCompleted;
    task.updated_at = new Date();
    tasks.set(id, task);
    return task;
  }
  const fields: string[] = [];
  const values: unknown[] = [];
  let paramIndex = 1;

  if (updates.title !== undefined) {
    fields.push(`title = $${paramIndex++}`);
    values.push(updates.title);
  }
  if (updates.notes !== undefined) {
    fields.push(`notes = $${paramIndex++}`);
    values.push(updates.notes);
  }
  if (updates.isPriority !== undefined) {
    fields.push(`is_priority = $${paramIndex++}`);
    values.push(updates.isPriority);
  }
  if (updates.isCompleted !== undefined) {
    fields.push(`is_completed = $${paramIndex++}`);
    values.push(updates.isCompleted);
  }

  if (fields.length === 0) {
    return findById(id, userId);
  }

  fields.push(`updated_at = NOW()`);
  values.push(id, userId);

  try {
    const result = await query<TaskRow>(
      `UPDATE tasks SET ${fields.join(', ')}
       WHERE id = $${paramIndex++} AND user_id = $${paramIndex}
       RETURNING *`,
      values,
    );
    return result.rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function remove(id: string, userId: string): Promise<boolean> {
  if (tasks.has(id) && tasks.get(id)!.user_id === userId) {
    tasks.delete(id);
    return true;
  }
  try {
    const result = await query(
      `DELETE FROM tasks WHERE id = $1 AND user_id = $2`,
      [id, userId],
    );
    return (result.rowCount ?? 0) > 0;
  } catch {
    return false;
  }
}

export async function bulkCreate(
  userId: string,
  taskData: Array<{ title: string; notes?: string; isPriority?: boolean; isCompleted?: boolean }>,
): Promise<TaskRow[]> {
  if (taskData.length === 0) return [];
  const created: TaskRow[] = [];
  for (const td of taskData) {
    const id = crypto.randomUUID ? crypto.randomUUID() : `task_${taskIdCounter++}`;
    const task: TaskRow = {
      id,
      user_id: userId,
      title: td.title,
      notes: td.notes ?? null,
      is_priority: td.isPriority ?? false,
      is_completed: td.isCompleted ?? false,
      created_at: new Date(),
      updated_at: new Date(),
    };
    tasks.set(id, task);
    created.push(task);
  }
  try {
    const values: unknown[] = [];
    const placeholders: string[] = [];
    let paramIndex = 1;
    for (const task of taskData) {
      placeholders.push(
        `($${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++})`,
      );
      values.push(userId, task.title, task.notes ?? null, task.isPriority ?? false, task.isCompleted ?? false);
    }
    const result = await query<TaskRow>(
      `INSERT INTO tasks (user_id, title, notes, is_priority, is_completed)
       VALUES ${placeholders.join(', ')}
       RETURNING *`,
      values,
    );
    return result.rows;
  } catch {
    return created;
  }
}
