# social_net

Aplicación web desarrollada en **React.js** con estética inspirada en **X** (incluyendo modo oscuro y modo claro) que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

## Funcionalidades

- **Inicio (`/`)**: Vista de bienvenida clara con accesos directos a Usuarios y Publicaciones.
- **Usuarios (`/users`)**: Consume `GET /users`, muestra nombre, correo, empresa, filtro de búsqueda y acceso a las publicaciones de cada usuario.
- **Publicaciones (`/posts`)**: Consume `GET /posts`, permite crear, editar y eliminar publicaciones con formularios validados (no permite campos vacíos) y notificaciones claras de estado.
- **Detalle por Usuario (`/users/:userId`)**: Perfil del usuario y publicaciones filtradas por autor, con mensaje amigable si no existen publicaciones disponibles.
- **Tema Oscuro / Claro**: Selector persistente en `localStorage`.

## Tecnologías

- React 18 + Vite
- React Router DOM
- Fetch API
- Vitest + React Testing Library

## Scripts disponibles (pnpm)

```bash
pnpm install     # Instalar dependencias
pnpm dev         # Servidor de desarrollo
pnpm test        # Pruebas automatizadas
pnpm build       # Compilación de producción
pnpm deploy      # Compila y publica en GitHub Pages (rama gh-pages)
```

## Despliegue en GitHub Pages

El proyecto está configurado para publicarse en `https://josaphatsv.github.io/social-net/` mediante `pnpm deploy` (usando la rama `gh-pages`).
