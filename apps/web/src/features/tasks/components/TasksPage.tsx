'use client';

import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { useTasks } from '../hooks/useTasks';
import type { Task } from '@/types/task';

export function TasksPage() {
  const { tasks, isLoading, addTask, toggleComplete, togglePriority, removeTask } = useTasks();

  const handleSelect = (task: Task) => {
    // TODO: Implement task detail view
    console.log('Selected task:', task);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mis Tareas</h1>
          <p className="text-gray-500 mt-1">Organiza tu día de forma simple</p>
        </header>

        <div className="space-y-6">
          <TaskForm onSubmit={addTask} loading={isLoading} />
          <TaskList
            tasks={tasks}
            onToggleComplete={toggleComplete}
            onTogglePriority={togglePriority}
            onDelete={removeTask}
            onSelect={handleSelect}
            loading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
