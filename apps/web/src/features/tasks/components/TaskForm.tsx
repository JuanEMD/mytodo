'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const taskSchema = z.object({
  title: z.string().min(1, 'El título es requerido').max(200, 'Máximo 200 caracteres'),
  notes: z.string().max(1000, 'Máximo 1000 caracteres').optional(),
  isPriority: z.boolean().default(false),
});

type TaskFormData = z.infer<typeof taskSchema>;

interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
  loading?: boolean;
}

export function TaskForm({ onSubmit, loading }: TaskFormProps) {
  const [showNotes, setShowNotes] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      notes: '',
      isPriority: false,
    },
  });

  const handleFormSubmit = (data: TaskFormData) => {
    onSubmit(data);
    reset();
    setShowNotes(false);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2">
        <input
          {...register('title')}
          type="text"
          placeholder="Añadir una tarea..."
          className="flex-1 px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Creando...' : 'Crear'}
        </button>
      </div>

      {errors.title && (
        <p className="text-sm text-red-500">{errors.title.message}</p>
      )}

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setShowNotes(!showNotes)}
          className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          {showNotes ? 'Ocultar notas' : 'Añadir notas'}
        </button>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            {...register('isPriority')}
            type="checkbox"
            className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-600">Prioritaria</span>
        </label>
      </div>

      {showNotes && (
        <textarea
          {...register('notes')}
          placeholder="Notas adicionales..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          disabled={loading}
        />
      )}

      {errors.notes && (
        <p className="text-sm text-red-500">{errors.notes.message}</p>
      )}
    </form>
  );
}
