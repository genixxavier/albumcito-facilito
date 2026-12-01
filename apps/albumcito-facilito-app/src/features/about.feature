Feature: Página Acerca de
  Como visitante
  Quiero conocer el producto
  Para animarme a coleccionar

  Scenario Outline: Abrir Acerca de sin importar la sesión
    Given soy <perfil>
    When abro la página Acerca de
    Then veo el encabezado "Acerca de Albumcito Facilito"
    And veo el botón "Estampa aleatoria"
    And no fui redirigido

    Examples:
      | perfil                         |
      | un visitante sin sesión        |
      | un usuario con sesión iniciada |
