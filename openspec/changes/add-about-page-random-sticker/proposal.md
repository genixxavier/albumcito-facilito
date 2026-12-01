# Proposal

## Why

La app no tiene ninguna página que explique qué es albumcito-facilito, y los visitantes no tienen una forma lúdica de descubrir estampas sin recorrer los álbumes. Una página "Acerca de" con un botón de estampa aleatoria da contexto del producto e incentiva la exploración y el registro.

## What Changes

- Nueva ruta pública `/about` en el frontend con una descripción del producto, accesible sin sesión.
- Enlace a `/about` desde la home.
- Nuevo endpoint público `GET /stickers/random` en la API que devuelve una estampa al azar del catálogo (con su `albumId`).
- Botón "Estampa aleatoria" en `/about` que pide una estampa al azar y la muestra en la página (con enlace a su álbum), pudiendo repetirse.
- El botón solo muestra la estampa; **no** la añade a la colección del usuario.

## Capabilities

### New Capabilities
- `about-page`: página pública `/about` que describe el producto y aloja la interacción de estampa aleatoria.
- `random-sticker`: obtención de una estampa aleatoria del catálogo (endpoint público y botón que la muestra).

### Modified Capabilities

## Impact

- API (`services/albumcito-facilito-api`): `stickers.controller.ts` y `collection.service.ts` (o servicio de catálogo) + tests; contrato REST nuevo.
- Frontend (`apps/albumcito-facilito-app`): nueva `src/app/about/page.tsx`, componente cliente del botón, función en `src/lib/api.ts`, enlace en la home, tests (Vitest/BDD).
- Docs: actualizar `CLAUDE.md` (contrato) al implementar. Sin dependencias nuevas.
- Supuestos: sin autenticación requerida; contenido de "Acerca de" en español, texto estático.
