import type { Task } from '@mytodo/shared-types';

const STORAGE_KEY = 'mytodo-offline-tasks';

export function saveOfflineTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function loadOfflineTasks(): Task[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function clearOfflineTasks(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

export function hasOfflineTasks(): boolean {
  return loadOfflineTasks().length > 0;
}
