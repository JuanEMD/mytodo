import { query } from '../db/pool.js';
import type { SubtaskRow } from './types.js';

export async function findAllByTask(taskId: string): Promise<SubtaskRow[]> {
  const result = await query<SubtaskRow>(
    `SELECT * FROM subtasks
     WHERE task_id = $1
     ORDER BY created_at ASC`,
    [taskId],
  );
  return result.rows;
}

export async function findById(id: string): Promise<SubtaskRow | null> {
  const result = await query<SubtaskRow>(
    `SELECT * FROM subtasks WHERE id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function create(taskId: string, title: string): Promise<SubtaskRow> {
  const result = await query<SubtaskRow>(
    `INSERT INTO subtasks (task_id, title)
     VALUES ($1, $2)
     RETURNING *`,
    [taskId, title],
  );
  return result.rows[0];
}

export async function update(
  id: string,
  updates: { title?: string; isCompleted?: boolean },
): Promise<SubtaskRow | null> {
  const fields: string[] = [];
  const values: unknown[] = [];
  let paramIndex = 1;

  if (updates.title !== undefined) {
    fields.push(`title = $${paramIndex++}`);
    values.push(updates.title);
  }
  if (updates.isCompleted !== undefined) {
    fields.push(`is_completed = $${paramIndex++}`);
    values.push(updates.isCompleted);
  }

  if (fields.length === 0) return findById(id);

  values.push(id);

  const result = await query<SubtaskRow>(
    `UPDATE subtasks SET ${fields.join(', ')}
     WHERE id = $${paramIndex}
     RETURNING *`,
    values,
  );
  return result.rows[0] ?? null;
}

export async function remove(id: string): Promise<boolean> {
  const result = await query(`DELETE FROM subtasks WHERE id = $1`, [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function bulkCreate(
  taskId: string,
  subtasks: Array<{ title: string; isCompleted?: boolean }>,
): Promise<SubtaskRow[]> {
  if (subtasks.length === 0) return [];

  const values: unknown[] = [];
  const placeholders: string[] = [];
  let paramIndex = 1;

  for (const sub of subtasks) {
    placeholders.push(`($${paramIndex++}, $${paramIndex++}, $${paramIndex++})`);
    values.push(taskId, sub.title, sub.isCompleted ?? false);
  }

  const result = await query<SubtaskRow>(
    `INSERT INTO subtasks (task_id, title, is_completed)
     VALUES ${placeholders.join(', ')}
     RETURNING *`,
    values,
  );
  return result.rows;
}
