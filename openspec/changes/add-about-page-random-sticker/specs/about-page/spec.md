## ADDED Requirements

### Requirement: Página pública "Acerca de"
La app SHALL ofrecer la ruta `/about`, accesible para visitantes anónimos y autenticados sin redirección, que describa qué es albumcito-facilito (coleccionar álbumes de Cody y llevar el control de estampas) y muestre el botón de estampa aleatoria.

#### Scenario: Visitante anónimo
- **WHEN** un visitante sin sesión abre `/about`
- **THEN** ve la descripción del producto y el botón "Estampa aleatoria", sin ser redirigido a `/login`

#### Scenario: Usuario autenticado
- **WHEN** un usuario con sesión abre `/about`
- **THEN** ve el mismo contenido sin ser redirigido a su dashboard

### Requirement: Acceso desde la home
La home SHALL incluir un enlace a `/about`.

#### Scenario: Navegar a Acerca de
- **WHEN** el visitante activa el enlace "Acerca de" en la home
- **THEN** navega a `/about`
