# 001 · Gestión básica de tareas — Tareas

_Checklist accionable derivada del `plan.md`. Marca `[x]` al completarlas._

## Setup del proyecto

- [x] Crear estructura de carpetas del frontend (Screaming Architecture: `src/tasks/`, `src/auth/`, etc.).
- [x] Configurar Next.js con App Router + TypeScript + Tailwind CSS.
- [x] Configurar backend Express + TypeScript.
- [x] Configurar conexión a PostgreSQL.
- [x] Configurar ESLint y Vitest.

## Modelo de datos

- [x] Crear tabla `users` (id, email, passwordHash, createdAt).
- [x] Crear tabla `tasks` (id, userId, title, notes, isPriority, isCompleted, createdAt, updatedAt).
- [x] Crear tabla `subtasks` (id, taskId, title, isCompleted, createdAt).

## Autenticación

- [x] Endpoint `POST /auth/register` — registro de usuario.
- [x] Endpoint `POST /auth/login` — login y generación de JWT.
- [x] Middleware de autenticación para proteger rutas.
- [x] Al registrarse, endpoint que recibe tareas del localStorage y las vincula al nuevo usuario.

## Modo offline (localStorage)

- [x] Permitir crear, editar, completar y eliminar tareas sin iniciar sesión.
- [x] Guardar tareas en localStorage cuando no hay sesión activa.
- [x] Al crear cuenta, enviar automáticamente las tareas del localStorage al servidor.
- [x] Limpiar localStorage tras sincronización exitosa.
- [x] Manejo de errores: si la sincronización falla, mantener tareas en localStorage para reintentar.

## API de tareas

- [x] `GET /api/tasks` — listar tareas del usuario (prioritarias primero).
- [x] `POST /api/tasks` — crear tarea.
- [x] `PATCH /api/tasks/:id` — editar tarea (título, notas, prioridad, completada).
- [x] `DELETE /api/tasks/:id` — eliminar tarea.

## API de subtareas

- [x] `POST /api/tasks/:id/subtasks` — añadir subtarea.
- [x] `PATCH /api/subtasks/:id` — editar subtarea (título, completada).
- [x] `DELETE /api/subtasks/:id` — eliminar subtarea.

## UI — Lista de tareas

- [x] Componente de lista de tareas con ordenación (prioritarias primero).
- [x] Formulario inline para crear tarea nueva.
- [ ] Acción de editar título inline.
- [x] Acción de marcar como completada / pendiente (checkbox).
- [x] Acción de eliminar tarea (rápida, con undo o confirmación).
- [x] Acción de marcar/desmarcar como prioritaria.

## UI — Detalle de tarea

- [ ] Vista de detalle de tarea con título, notas y subtareas.
- [ ] Campo de texto para notas adicionales.
- [ ] Lista de subtareas con checkbox.
- [ ] Formulario inline para añadir subtarea.

## UI — Navegación

- [ ] Componente Navbar con estado de sesión.
- [ ] Botón de cerrar sesión.
- [ ] Enlaces a páginas principales (tareas, login, register).

## Tests

- [ ] Tests de endpoints de autenticación.
- [ ] Tests de endpoints CRUD de tareas.
- [ ] Tests de endpoints de subtareas.
- [ ] Tests de componentes de lista y detalle de tarea.
- [ ] Validar contra los criterios de aceptación de `spec.md`.

## Cierre

- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.
