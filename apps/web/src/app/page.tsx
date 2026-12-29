import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">
          mytodo
        </h1>
        <p className="mb-8 text-lg text-[var(--color-text-muted)]">
          Organiza tu trabajo personal y colaborativo de forma simple.
        </p>
        <div className="flex flex-col gap-3">
          <Link
            href="/tasks"
            className="rounded-lg bg-[var(--color-primary)] px-6 py-3 text-white font-medium transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            Ir a mis tareas
          </Link>
          <div className="flex gap-3">
            <Link
              href="/auth/login"
              className="flex-1 rounded-lg border border-[var(--color-border)] px-6 py-3 text-center font-medium transition-colors hover:bg-gray-50"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/auth/register"
              className="flex-1 rounded-lg border border-[var(--color-border)] px-6 py-3 text-center font-medium transition-colors hover:bg-gray-50"
            >
              Crear cuenta
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
