Feature: Estampas más populares
  Como visitante
  Quiero ver el ranking de estampas más coleccionadas
  Para descubrir cuáles son las favoritas

  Scenario: Ver el ranking con el límite por defecto
    Given el ranking tiene 6 estampas
    When abro la página de estampas populares
    Then veo el encabezado "Estampas más populares"
    And veo 5 tarjetas de estampas
    And la primera tarjeta muestra "#1" y "3 coleccionistas la tienen"

  Scenario: Elegir otro límite
    Given el ranking tiene 6 estampas
    When abro la página de estampas populares con límite "10"
    Then se pide el ranking con límite 10
    And veo 6 tarjetas de estampas

  Scenario: Ignorar un límite inválido
    Given el ranking tiene 6 estampas
    When abro la página de estampas populares con límite "99"
    Then se pide el ranking con límite 5

  Scenario: Ranking vacío
    Given el ranking está vacío
    When abro la página de estampas populares
    Then veo el mensaje "Aún no hay estampas populares. ¡Sé el primero en añadir una a tu colección!"

  Scenario: Error de la API
    Given la API del ranking falla
    When abro la página de estampas populares
    Then veo la alerta "No pudimos cargar el ranking de estampas. Inténtalo de nuevo más tarde."
