# Tech stack y convenciones

## Tecnologías

- **Lenguaje:** TypeScript estricto ^5.9.2
- **Framework frontend:** Next.js (App Router) ^16.2.9
- **Librería de UI:** React ^19.3.0
- **Estilos:** Tailwind CSS ^4.0.0
- **Formularios:** react-hook-form ^7.66.0 + zod ^3.24.2 (validación de esquemas)
- **Gestión de estado:** Redux Toolkit ^2.11.0
- **Runtime:** Node.js ^22.17.0
- **Framework backend:** Express ^5.3.0
- **Autenticación:** JWT / jsonwebtoken ^9.0.2
- **Base de datos:** PostgreSQL ^17.0
- **Control de acceso:** CORS ^2.8.5
- **Manejo de cookies:** cookie-parser ^1.4.7
- **Email:** Resend ^6.14.0 (correos transaccionales)
- **Tests:** Vitest ^3.2.4 + React Testing Library ^16.3.0
- **Linter:** ESLint ^9.37.0

## Archivos / módulos clave

_Pendiente de definir conforme se cree la estructura del proyecto. Se irá completando en cada feature._

## Comandos

- `npm run dev` — arranca el entorno local.
- `npm test` — ejecuta los tests.
- `npm run lint` — revisa el estilo.
- `npm run build` — compila para producción.

## Modelo de datos / dominio

- **Task** — Entidad principal. Campos: título (texto plano), descripción/notas (texto), prioridad (boolean), fecha de vencimiento, recordatorio, recurrencia, estado (pendiente/completada).
- **Subtask** — Elemento secundario con casilla de verificación, vinculado a una Task.
- **Attachment** — Archivo adjunto vinculado a una Task (documento, imagen, vídeo, audio).
- **User** — Usuario autenticado.
- **SharedTask** — Relación entre Task y usuarios colaboradores.

## Convenciones

- **Frontend — Screaming Architecture**: carpetas por módulo de negocio (`src/tasks/`, `src/auth/`, etc.), no por patrón técnico.
- **Backend — MVC**: separación en capas Model → Controller → Response.
- **CSS — BEM + CSS Modules**: nomenclatura BEM (`block__element--modifier`) con encapsulamiento por componente.
- **Nombres**: camelCase para variables y funciones, PascalCase para componentes React y tipos.
- **Tests**: junto al archivo (`foo.ts` + `foo.test.ts`).
- **Idioma del código**: inglés para nombres de variables, funciones y commits.

## Estilo visual

- Interfaz limpia y minimalista, inspirada en Microsoft To Do.
- Tailwind CSS para todos los estilos.
- Responsive: mobile-first con breakpoints para tablet y desktop.

## Límites duros

- No añadir dependencias nuevas sin justificarlo y avisar.
- No subir `.env*` ni credenciales al repositorio.
- No usar `any` en TypeScript — tipado estricto siempre.
- No mezclar lógica de negocio en los componentes de presentación.

> **Referencia completa:** ver también [`docs/tech-stack.md`](../../docs/tech-stack.md).
