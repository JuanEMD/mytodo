export interface UserRow {
  id: string;
  email: string;
  password_hash: string;
  created_at: Date;
}

export interface TaskRow {
  id: string;
  user_id: string;
  title: string;
  notes: string | null;
  is_priority: boolean;
  is_completed: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface SubtaskRow {
  id: string;
  task_id: string;
  title: string;
  is_completed: boolean;
  created_at: Date;
}

export function toUser(row: UserRow) {
  return {
    id: row.id,
    email: row.email,
    createdAt: row.created_at,
  };
}

export function toTask(row: TaskRow) {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    notes: row.notes ?? undefined,
    isPriority: row.is_priority,
    isCompleted: row.is_completed,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function toSubtask(row: SubtaskRow) {
  return {
    id: row.id,
    taskId: row.task_id,
    title: row.title,
    isCompleted: row.is_completed,
    createdAt: row.created_at,
  };
}
