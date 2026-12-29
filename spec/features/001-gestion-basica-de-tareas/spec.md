# 001 · Gestión básica de tareas

**Estado:** propuesta

## Qué hace

Permite al usuario crear, editar, completar y eliminar tareas. Cada tarea contiene un título en texto plano y, opcionalmente, subtareas con casillas de verificación, un campo de notas para información adicional, y una marca de prioridad que la sitúa al inicio de la lista.

El usuario puede crear tareas sin iniciar sesión. Estas tareas se guardan en localStorage hasta que el usuario crea una cuenta, momento en el cual se sincronizan con el servidor y se elimina el contenido de localStorage.

## Por qué

Es la base de toda la aplicación: sin gestión básica de tareas no hay producto. Es la feature que resuelve la necesidad principal del usuario — organizar su trabajo diario — y cimenta el dominio sobre el que se construyen el resto de features (recordatorios, adjuntos, colaboración).

## Criterios de aceptación

- [ ] El usuario puede crear una tarea escribiendo únicamente un título en texto plano.
- [ ] El usuario puede editar el título de una tarea existente.
- [ ] El usuario puede marcar una tarea como completada / pendiente.
- [ ] El usuario puede eliminar una tarea de forma rápida (con confirmación o undo).
- [ ] El usuario puede añadir subtareas con casilla de verificación dentro de una tarea.
- [ ] Las subtareas se pueden marcar como completadas / pendientes independientemente.
- [ ] El usuario puede escribir notas adicionales en un campo de texto dedicado dentro de cada tarea.
- [ ] El usuario puede marcar una tarea como prioritaria, moviéndola al inicio de la lista.
- [ ] La lista de tareas se muestra ordenada: prioritarias primero, luego el resto.
- [ ] La interfaz es responsive y usable en móvil, tablet y desktop.
- [ ] El usuario puede crear, editar, completar y eliminar tareas sin iniciar sesión.
- [ ] Las tareas creadas sin sesión se guardan en localStorage.
- [ ] Al crear una cuenta, las tareas del localStorage se envían al servidor automáticamente.
- [ ] Si la sincronización es exitosa, se elimina el contenido de localStorage.
- [ ] Si la sincronización falla, las tareas permanecen en localStorage para reintentar.

## Fuera de alcance

- Recordatorios y notificaciones (→ **002**).
- Tareas recurrentes (→ **003**).
- Archivos adjuntos y multimedia (→ **004**, **005**).
- Listas y colaboración (→ **006**, **007**).
- Soporte offline (→ Futuro).
- Canvas / dibujos (→ Futuro).
