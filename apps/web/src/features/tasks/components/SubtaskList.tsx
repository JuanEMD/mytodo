'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Subtask } from '@/types/task';

const subtaskSchema = z.object({
  title: z.string().min(1, 'El título es requerido').max(200, 'Máximo 200 caracteres'),
});

type SubtaskFormData = z.infer<typeof subtaskSchema>;

interface SubtaskListProps {
  subtasks: Subtask[];
  onAdd: (title: string) => void;
  onToggle: (subtaskId: string) => void;
  onDelete: (subtaskId: string) => void;
  loading?: boolean;
}

export function SubtaskList({ subtasks, onAdd, onToggle, onDelete, loading }: SubtaskListProps) {
  const [isAdding, setIsAdding] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SubtaskFormData>({
    resolver: zodResolver(subtaskSchema),
  });

  const handleAdd = (data: SubtaskFormData) => {
    onAdd(data.title);
    reset();
    setIsAdding(false);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-gray-700">Subtareas</h3>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="text-sm text-blue-500 hover:text-blue-600 transition-colors"
        >
          {isAdding ? 'Cancelar' : '+ Añadir subtarea'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit(handleAdd)} className="flex items-center gap-2">
          <input
            {...register('title')}
            type="text"
            placeholder="Nueva subtarea..."
            className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50"
          >
            Añadir
          </button>
        </form>
      )}

      {errors.title && (
        <p className="text-sm text-red-500">{errors.title.message}</p>
      )}

      {subtasks.length === 0 && !isAdding ? (
        <p className="text-sm text-gray-400 italic">No hay subtareas</p>
      ) : (
        <ul className="space-y-2">
          {subtasks.map((subtask) => (
            <li
              key={subtask.id}
              className="flex items-center gap-2 p-2 bg-gray-50 rounded-md group"
            >
              <input
                type="checkbox"
                checked={subtask.isCompleted}
                onChange={() => onToggle(subtask.id)}
                className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
                disabled={loading}
              />
              <span
                className={`flex-1 text-sm ${
                  subtask.isCompleted ? 'line-through text-gray-400' : 'text-gray-700'
                }`}
              >
                {subtask.title}
              </span>
              <button
                onClick={() => onDelete(subtask.id)}
                className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-600 transition-all"
                disabled={loading}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
