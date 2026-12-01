Feature: Página Acerca de y estampa aleatoria
  Como visitante
  Quiero conocer el producto y descubrir una estampa al azar
  Para animarme a coleccionar

  Scenario: Un visitante anónimo abre Acerca de sin redirección
    When abro la página "/about"
    Then sigo en "/about"
    And veo el botón "Estampa aleatoria"

  Scenario: Un visitante anónimo pulsa el botón y ve una estampa con número, nombre y enlace a su álbum
    Given estoy en la página "/about"
    When pulso el botón "Estampa aleatoria"
    Then veo una estampa con número, nombre y enlace a su álbum
