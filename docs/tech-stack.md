# Tech Stack — mytodo

## Frontend

| Tecnologia | Versión | Uso |
|---|---|---|
| Next.js (App Router) | ^16.2.9 | Framework principal |
| React | ^19.3.0 | Librería de UI |
| TypeScript | ^5.9.2 | Tipado estático |
| Tailwind CSS | ^4.0.0 | Estilos utilitarios |
| react-hook-form | ^7.66.0 | Manejo de formularios |
| Redux Toolkit | ^2.11.0 | Estado global |
| zod | ^3.24.2 | Validación de esquemas |
| ESLint | ^9.37.0 | Linting de código |

## Backend

| Tecnologia | Versión | Uso |
|---|---|---|
| Node.js | ^22.17.0 | Runtime (LTS) |
| Express | ^5.3.0 | Framework HTTP |
| TypeScript | ^5.9.2 | Tipado estático |
| zod | ^3.24.2 | Validación de esquemas |
| jsonwebtoken | ^9.0.2 | Autenticación JWT |
| cors | ^2.8.5 | Control de acceso |
| cookie-parser | ^1.4.7 | Manejo de cookies |

## Base de datos

| Tecnologia | Versión | Uso |
|---|---|---|
| PostgreSQL | ^17.0 | Base de datos relacional principal |

## Email

| Tecnologia | Versión | Uso |
|---|---|---|
| Resend | ^6.14.0 | Envío de correos transaccionales |

---

## Arquitectura

### Frontend — Screaming Architecture
La estructura de carpetas refleja los modulos del negocio (features), no patrones tecnicos.

```
src/
  auth/
  companies/
  appointments/
  marketplace/
  ...
```

### Backend — MVC
Separacion en capas: **Model → Controller → View (Response)**.

### CSS — BEM + CSS Modules
- Nomenclatura BEM para clases: `block__element--modifier`
- CSS Modules para encapsulamiento por componente

---

## Testing

| Tecnologia | Versión | Uso |
|---|---|---|
| Vitest | ^3.2.4 | Test runner |
| React Testing Library | ^16.3.0 | Pruebas de componentes |

---

## Repositorios de referencia

- [midudev/curso-node-js — clase 5](https://github.com/midudev/curso-node-js/tree/main/clase-5)
- [midudev/curso-node-js — clase 7](https://github.com/midudev/curso-node-js/tree/main/clase-7)
