# ¿Qué sale? — Frontend

Interfaz web del **Sistema de Conexión y Organización de Meetups Académicos y Sociales para Estudiantes Universitarios**. Proyecto del Curso Integrador I (UTP, 2026-2).

## Stack

Angular 21 · TypeScript · Tailwind CSS 4 · RxJS · Vitest. Consume la API del backend con autenticación JWT.

## Pantallas

Construidas a partir del diseño del Figma. Solo muestran datos que el backend entrega.

| Pantalla | Ruta | Qué hace |
|---|---|---|
| Acceso | `/acceso` | Iniciar sesión y crear cuenta con correo institucional |
| Inicio | `/inicio` | Perfil, actividad, próximos meetups con filtro, solicitudes de conexión y sugerencias |
| Explorar | `/explorar` | Búsqueda de meetups y de estudiantes con filtros |
| Mis Meetups | `/mis-meetups` | Crear, editar y cancelar; aprobar participantes; exportar a Excel; retirarse |
| Mi Perfil | `/mi-perfil` | Editar perfil, intereses, habilidades y visibilidad; contactos |

## Estructura

```
src/app/
  core/      modelos de la API, autenticación, interceptor del token, guardas y servicios de datos
  layout/    barra de navegación y contenedor de las pantallas protegidas
  shared/    tarjeta de meetup, modal de meetup y utilidades de formato
  pages/     una carpeta por pantalla
```

- El interceptor adjunta el token solo a las peticiones de la API y cierra la sesión ante un 401 en rutas protegidas.
- Las rutas privadas usan `authGuard`; `/acceso` usa `invitadoGuard`.
- El token se guarda en `sessionStorage`, así que se pierde al cerrar la pestaña.

## Cómo ejecutarlo

Requisitos: Node 20 o superior y el backend corriendo en `http://localhost:8080`.

```bash
npm install
npm start
```

La aplicación queda en <http://localhost:4200>. La URL de la API se configura en `src/environments/environment.ts`.

## Pruebas y compilación

```bash
npm test -- --watch=false
npm run build
```

Las pruebas cubren los servicios, el interceptor, las guardas y cada pantalla contra una API simulada.

## Repositorios

- Frontend: este repositorio.
- Backend: `Proyecto-Integrador-Universidad-Backend`.
