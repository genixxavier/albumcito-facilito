## 1. API (delegar a `backed-architect`)

- [x] 1.1 Añadir método de estampa aleatoria al servicio del catálogo con fuente de azar inyectable (devuelve estampa + `albumId` + `albumTitle`, o nada si no hay estampas)
- [x] 1.2 Añadir `GET /stickers/random` público en `StickersController` (404 si catálogo vacío) y tipos
- [x] 1.3 Tests unitarios y e2e del endpoint (200 con estampa válida, 404 catálogo vacío, sin auth)

## 2. Frontend (delegar a `frontend-developer`)

- [x] 2.1 Añadir `getRandomSticker()` y tipo `RandomSticker` en `src/lib/api.ts` (sin caché)
- [x] 2.2 Crear Server Action `getRandomStickerAction` en `src/app/actions.ts`
- [x] 2.3 Crear componente cliente `src/components/random-sticker-button.tsx` (estado, repetir, error con `role="alert"`, enlace a `/albums/<albumId>`)
- [x] 2.4 Crear `src/app/about/page.tsx` con la descripción del producto y el botón
- [x] 2.5 Añadir enlace "Acerca de" en la home (`src/app/page.tsx`)
- [x] 2.6 Tests Vitest del componente (mostrar, repetir, error, sin llamar a la colección) y feature BDD `about.feature`

## 3. Documentación

- [x] 3.1 Actualizar `CLAUDE.md` raíz y del frontend con la ruta `/about` y el endpoint `GET /stickers/random`
- [ ] 3.2 Ejecutar `pnpm turbo run lint test build` y verificar manualmente `/about`
