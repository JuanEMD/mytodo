export interface Subtask {
  id: string;
  taskId: string;
  title: string;
  isCompleted: boolean;
  createdAt: any;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  notes?: string;
  isPriority: boolean;
  isCompleted: boolean;
  subtasks?: Subtask[];
  createdAt: any;
  updatedAt: any;
}
