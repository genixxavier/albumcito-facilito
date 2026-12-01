## ADDED Requirements

### Requirement: Endpoint público de estampa aleatoria
El sistema SHALL exponer `GET /stickers/random` sin autenticación, que devuelve una estampa elegida al azar entre todas las del catálogo. La respuesta MUST incluir los campos de la estampa (`id`, `number`, `name`), su `albumId` y el `title` del álbum.

#### Scenario: Estampa devuelta
- **WHEN** se consulta `GET /stickers/random`
- **THEN** la respuesta es 200 con una estampa existente del catálogo y su `albumId`

#### Scenario: Catálogo vacío
- **WHEN** el catálogo no contiene estampas
- **THEN** la respuesta es 404

### Requirement: Botón de estampa aleatoria
La página `/about` SHALL mostrar un botón "Estampa aleatoria". Al activarlo, el sistema MUST pedir una estampa a `GET /stickers/random` y mostrarla (número, nombre y enlace a su álbum) sin recargar la página. El botón SHALL poder usarse repetidamente y MUST NOT modificar la colección del usuario.

#### Scenario: Mostrar estampa
- **WHEN** el visitante pulsa "Estampa aleatoria"
- **THEN** la página muestra el nombre y número de la estampa recibida con un enlace a `/albums/<albumId>`

#### Scenario: Repetir
- **WHEN** el visitante pulsa el botón por segunda vez
- **THEN** la página reemplaza la estampa mostrada por la nueva recibida

#### Scenario: Error de la API
- **WHEN** la petición falla
- **THEN** la página muestra un mensaje de error y el botón sigue disponible

#### Scenario: Sin efecto en la colección
- **WHEN** un usuario autenticado pulsa el botón
- **THEN** no se llama a `POST /collection/stickers`
