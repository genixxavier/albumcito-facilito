Feature: Estampa aleatoria
  Como visitante
  Quiero descubrir una estampa al azar en la página Acerca de
  Para animarme a coleccionar

  Scenario: Mostrar una estampa aleatoria
    Given la API devuelve la estampa aleatoria "Cody astronauta" del álbum "Cody en el espacio"
    When abro la página Acerca de
    And pulso "Estampa aleatoria"
    Then veo la estampa "Cody astronauta" con enlace a "/albums/cody-espacio"

  Scenario: Falla la estampa aleatoria
    Given la API falla al pedir una estampa aleatoria
    When abro la página Acerca de
    And pulso "Estampa aleatoria"
    Then veo un mensaje de error
    And el botón "Estampa aleatoria" sigue disponible

  Scenario: Repetir reemplaza la estampa mostrada
    Given la API devuelve primero la estampa "Cody astronauta" y luego la estampa "Cody robot"
    When abro la página Acerca de
    And pulso "Estampa aleatoria"
    And pulso "Estampa aleatoria" otra vez
    Then veo la estampa "Cody robot" con enlace a "/albums/cody-espacio"
    And ya no veo la estampa "Cody astronauta"

  Scenario: Sin efecto en la colección
    Given soy un usuario con sesión iniciada
    And la API devuelve la estampa aleatoria "Cody astronauta" del álbum "Cody en el espacio"
    When abro la página Acerca de
    And pulso "Estampa aleatoria"
    Then mi colección sigue igual
