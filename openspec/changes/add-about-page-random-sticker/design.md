## Context

La API (NestJS) tiene `StickersController` con `GET /stickers/top` y un `CollectionService` que conoce el catálogo; el frontend (Next 16) centraliza HTTP en `src/lib/api.ts` y usa Server Components por defecto. No hay página informativa ni endpoint de estampa aleatoria.

## Goals / Non-Goals

**Goals:** página `/about` pública; endpoint público de estampa aleatoria; botón que la muestra repetidamente.
**Non-Goals:** añadir la estampa a la colección; autenticación; persistencia; i18n; animaciones elaboradas.

## Decisions

- **Endpoint `GET /stickers/random`** en `StickersController`, declarado junto a `top` (sin conflicto de rutas al no existir `:id`). La selección usa `Math.random` sobre la lista de estampas del catálogo; devuelve `{ id, number, name, albumId, albumTitle }`; 404 si no hay estampas. Alternativa descartada: elegir en el cliente tras cargar todo el catálogo (más datos, lógica de dominio en el cliente).
- **Aleatoriedad inyectable**: el servicio acepta una fuente de azar (función) para tests deterministas.
- **Frontend**: `/about/page.tsx` como Server Component estático; el botón es un componente cliente `random-sticker-button.tsx` con estado local que llama a una Server Action (`getRandomStickerAction`) que usa `getRandomSticker()` de `src/lib/api.ts` con `cache: "no-store"` (la URL de la API es solo servidor). Alternativa descartada: fetch directo desde el navegador (expone `API_URL`, viola la convención).
- **Errores**: la acción devuelve `{ ok: false, error }` y el componente muestra el mensaje (`role="alert"`) sin perder el botón.

## Risks / Trade-offs

- Una misma estampa puede repetirse en clics consecutivos → aceptable; se puede evitar luego.
- Contrato nuevo: backend y frontend deben entregarse juntos y actualizar `CLAUDE.md`.
