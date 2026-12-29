'use client';

import { useState } from 'react';
import type { Task } from '@/types/task';
import { cn } from '@/lib/utils';

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onTogglePriority: (taskId: string) => void;
  onSelect: (task: Task) => void;
  loading?: boolean;
}

export function TaskList({
  tasks,
  onToggleComplete,
  onDelete,
  onTogglePriority,
  onSelect,
  loading,
}: TaskListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const priorityTasks = tasks.filter((t) => t.isPriority);
  const regularTasks = tasks.filter((t) => !t.isPriority);

  const renderTask = (task: Task) => {
    const isExpanded = expandedId === task.id;

    return (
      <div
        key={task.id}
        className={cn(
          'bg-white border border-gray-200 rounded-lg transition-all',
          task.isCompleted && 'opacity-60'
        )}
      >
        <div className="flex items-center gap-3 p-4">
          <button
            onClick={() => onToggleComplete(task.id)}
            className={cn(
              'w-5 h-5 rounded border-2 flex items-center justify-center transition-colors',
              task.isCompleted
                ? 'bg-blue-500 border-blue-500'
                : 'border-gray-300 hover:border-blue-400'
            )}
          >
            {task.isCompleted && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          <div className="flex-1 cursor-pointer" onClick={() => onSelect(task)}>
            <h3
              className={cn(
                'font-medium text-gray-900',
                task.isCompleted && 'line-through text-gray-500'
              )}
            >
              {task.title}
            </h3>
            {(task.subtasks?.length || 0) > 0 && (
              <p className="text-sm text-gray-500 mt-1">
                {task.subtasks!.filter((s) => s.isCompleted).length}/{task.subtasks!.length} subtareas
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onTogglePriority(task.id)}
              className={cn(
                'p-1.5 rounded transition-colors',
                task.isPriority
                  ? 'text-yellow-500 hover:bg-yellow-50'
                  : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
              )}
              title={task.isPriority ? 'Quitar prioridad' : 'Marcar como prioritaria'}
            >
              <svg className="w-5 h-5" fill={task.isPriority ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>

            <button
              onClick={() => setExpandedId(isExpanded ? null : task.id)}
              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded transition-colors"
              title={isExpanded ? 'Colapsar' : 'Expandir'}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isExpanded ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
              </svg>
            </button>

            <button
              onClick={() => onDelete(task.id)}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
              title="Eliminar tarea"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="border-t border-gray-100 px-4 py-3 space-y-3">
            {task.notes && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Notas:</p>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">{task.notes}</p>
              </div>
            )}

            {(task.subtasks?.length || 0) > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Subtareas:</p>
                <ul className="space-y-2">
                  {task.subtasks!.map((subtask) => (
                    <li key={subtask.id} className="flex items-center gap-2 text-sm">
                      <span
                        className={cn(
                          'w-4 h-4 rounded border flex items-center justify-center',
                          subtask.isCompleted
                            ? 'bg-blue-500 border-blue-500'
                            : 'border-gray-300'
                        )}
                      >
                        {subtask.isCompleted && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </span>
                      <span className={cn(subtask.isCompleted && 'line-through text-gray-500')}>
                        {subtask.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="text-xs text-gray-400 pt-2">
              Creada: {new Date(task.createdAt).toLocaleDateString('es-ES')}
            </div>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 animate-pulse">
            <div className="h-5 bg-gray-200 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p className="text-gray-500 text-lg">No hay tareas todavía</p>
        <p className="text-gray-400 text-sm mt-1">Crea tu primera tarea arriba</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {priorityTasks.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Prioritarias
          </h2>
          <div className="space-y-2">
            {priorityTasks.map(renderTask)}
          </div>
        </div>
      )}

      {regularTasks.length > 0 && (
        <div>
          {priorityTasks.length > 0 && (
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 mt-6">
              Tareas
            </h2>
          )}
          <div className="space-y-2">
            {regularTasks.map(renderTask)}
          </div>
        </div>
      )}
    </div>
  );
}
