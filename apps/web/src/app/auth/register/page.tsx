'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RegisterForm } from '@/features/auth/components/RegisterForm';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useSyncTasksMutation } from '@/features/auth/api/authApi';
import { loadOfflineTasks, clearOfflineTasks, hasOfflineTasks } from '@/lib/local-storage';

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading } = useAuth();
  const [syncTasks] = useSyncTasksMutation();

  const handleRegister = async (email: string, password: string) => {
    try {
      await register(email, password);

      if (hasOfflineTasks()) {
        const offlineTasks = loadOfflineTasks();
        await syncTasks({ tasks: offlineTasks }).unwrap();
        clearOfflineTasks();
      }

      router.push('/tasks');
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Crear cuenta</h1>
          <p className="text-gray-500 mb-6">Regístrate para empezar a organizar tus tareas</p>
          <RegisterForm onSubmit={handleRegister} isLoading={isLoading} />
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              ¿Ya tienes cuenta?{' '}
              <Link href="/auth/login" className="text-blue-500 hover:text-blue-600 font-medium">
                Iniciar sesión
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
