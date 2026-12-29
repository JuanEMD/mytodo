# 001 · Gestión básica de tareas — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Construir el dominio de tareas end-to-end: modelo de datos en PostgreSQL, API REST con Express, y UI con Next.js. Se parte de cero, así que esta feature también sienta las bases del proyecto (estructura de carpetas, configuración de base de datos, autenticación mínima). Se sigue Screaming Architecture en frontend y MVC en backend.

## Implementación

1. **Scaffold del proyecto** — ✅ Completado. Estructura de carpetas creada, Next.js + Express + PostgreSQL + TypeScript configurados.
2. **Modelo de datos** — ✅ Completado. Schema SQL creado con tablas `users`, `tasks`, `subtasks`.
3. **API REST** — ✅ Completado. Endpoints CRUD implementados para tareas y subtareas.
4. **Autenticación básica** — ✅ Completado. Registro y login con JWT implementados, middleware de autenticación creado.
5. **Modo offline (localStorage)** — ✅ Completado. Tareas sin sesión se guardan en localStorage y se sincronizan al registrarse.
6. **UI — Lista de tareas** — ✅ Completado. Componentes de lista y formulario creados con acciones de completar, eliminar y priorizar.
7. **UI — Detalle de tarea** — ⏳ En progreso. Vista básica creada, pendiente implementar edición inline de título y vista detallada.
8. **UI — Navegación** — ✅ Completado. Navbar añadido con estado de sesión y botón de cerrar sesión.
9. **Tests** — ⏳ Pendiente. Falta implementar tests de la API y componentes.

## Decisiones

- **PostgreSQL antes que NoSQL** — Las tareas tienen relaciones claras (task → subtasks, task → user) y se beneficiarán de consultas SQL estructuradas. Se descarta MongoDB.
- **API REST antes que GraphQL** — El dominio es simple y no necesita la flexibilidad de GraphQL. Se descarta GraphQL para esta fase.
- **Priorización como booleano** — En vez de un campo numérico de prioridad, un simple booleano `isPriority` que mueve la tarea al inicio. Más simple y suficiente para la v1. Se descarta un sistema de prioridades múltiples.
- **Sin drag-and-drop para reordenar** — El orden es automático (prioritarias primero + fecha de creación). Se descarta reordenación manual para esta feature.
- **localStorage como buffer** — Las tareas sin sesión viven en localStorage hasta el registro. Se sincronizan automáticamente al crear cuenta. Se descarta IndexedDB por complejidad innecesaria en esta fase.

## Riesgos

- **Scope creep** — La tentación de añadir recordatorios o adjuntos "ya que estamos". Mitigación: respetar estrictamente los criterios de aceptación y el "fuera de alcance".
- **Autenticación prematura** — No bloquear el desarrollo de la UI con auth compleja. Mitigación: auth mínima con JWT, sin OAuth social en esta feature.
