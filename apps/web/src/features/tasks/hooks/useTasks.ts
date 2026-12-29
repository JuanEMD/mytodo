'use client';

import { useGetTasksQuery, useCreateTaskMutation, useUpdateTaskMutation, useDeleteTaskMutation } from '../api/taskApi';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { loadOfflineTasks, saveOfflineTasks, clearOfflineTasks, hasOfflineTasks } from '@/lib/local-storage';
import { useSyncTasksMutation } from '@/features/auth/api/authApi';
import { useEffect, useState } from 'react';
import type { Task } from '@/types/task';

export function useTasks() {
  const { isAuthenticated } = useAuth();
  const [syncTasks] = useSyncTasksMutation();
  const { data: apiTasks = [], isLoading: apiLoading, error } = useGetTasksQuery(undefined, {
    skip: !isAuthenticated,
  });
  const [offlineTasks, setOfflineTasks] = useState<Task[]>([]);

  // Cargar tareas offline al montar
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOfflineTasks(loadOfflineTasks());
    }
  }, []);

  // Sincronizar tareas offline al autenticarse
  useEffect(() => {
    if (isAuthenticated && hasOfflineTasks()) {
      const tasks = loadOfflineTasks();
      syncTasks({ tasks })
        .unwrap()
        .then(() => {
          clearOfflineTasks();
          setOfflineTasks([]);
        })
        .catch(() => {
          // Mantener tareas offline si falla la sincronización
        });
    }
  }, [isAuthenticated, syncTasks]);

  // Transformar tareas de la API
  const transformedApiTasks: Task[] = (apiTasks as any[]).map((t: any) => ({
    id: t.id,
    userId: t.userId || '',
    title: t.title,
    notes: t.notes || '',
    isPriority: t.isPriority || false,
    isCompleted: t.isCompleted || false,
    subtasks: (t.subtasks || []).map((s: any) => ({
      id: s.id,
      taskId: s.taskId || t.id,
      title: s.title,
      isCompleted: s.isCompleted || false,
      createdAt: s.createdAt,
    })),
    createdAt: t.createdAt,
    updatedAt: t.updatedAt || t.createdAt,
  }));

  // Combinar tareas de API con offline
  const tasks = isAuthenticated ? transformedApiTasks : offlineTasks;
  const isLoading = isAuthenticated ? apiLoading : false;

  const [createTask] = useCreateTaskMutation();
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const addTask = async (data: { title: string; notes?: string; isPriority?: boolean }) => {
    if (isAuthenticated) {
      await createTask(data).unwrap();
    } else {
      const newTask: Task = {
        id: crypto.randomUUID(),
        userId: '',
        title: data.title,
        notes: data.notes || '',
        isPriority: data.isPriority || false,
        isCompleted: false,
        subtasks: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updatedTasks = [...offlineTasks, newTask];
      setOfflineTasks(updatedTasks);
      saveOfflineTasks(updatedTasks);
    }
  };

  const toggleComplete = async (taskId: string) => {
    if (isAuthenticated) {
      const task = tasks.find((t) => t.id === taskId);
      if (task) {
        await updateTask({
          id: taskId,
          data: { isCompleted: !task.isCompleted },
        }).unwrap();
      }
    } else {
      const updatedTasks = offlineTasks.map((t) =>
        t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t
      );
      setOfflineTasks(updatedTasks);
      saveOfflineTasks(updatedTasks);
    }
  };

  const togglePriority = async (taskId: string) => {
    if (isAuthenticated) {
      const task = tasks.find((t) => t.id === taskId);
      if (task) {
        await updateTask({
          id: taskId,
          data: { isPriority: !task.isPriority },
        }).unwrap();
      }
    } else {
      const updatedTasks = offlineTasks.map((t) =>
        t.id === taskId ? { ...t, isPriority: !t.isPriority } : t
      );
      setOfflineTasks(updatedTasks);
      saveOfflineTasks(updatedTasks);
    }
  };

  const removeTask = async (taskId: string) => {
    if (isAuthenticated) {
      await deleteTask(taskId).unwrap();
    } else {
      const updatedTasks = offlineTasks.filter((t) => t.id !== taskId);
      setOfflineTasks(updatedTasks);
      saveOfflineTasks(updatedTasks);
    }
  };

  return {
    tasks,
    isLoading,
    error,
    addTask,
    toggleComplete,
    togglePriority,
    removeTask,
  };
}
