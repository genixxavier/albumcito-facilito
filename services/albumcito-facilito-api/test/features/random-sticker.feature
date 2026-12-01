Feature: Estampa aleatoria
  Como visitante de la app
  Quiero obtener una estampa al azar del catálogo
  Para descubrir estampas de Cody sin iniciar sesión

  Scenario: Estampa devuelta
    Given la API está en ejecución
    When hago una petición GET a "/stickers/random"
    Then recibo el estado 200
    And la estampa tiene número y nombre
    And la estampa indica su álbum
    And la estampa pertenece al catálogo

  Scenario: Sin sesión
    Given la API está en ejecución
    When hago una petición GET a "/stickers/random" sin credenciales
    Then recibo el estado 200

  Scenario: Catálogo vacío
    Given la API está en ejecución con un catálogo vacío
    When hago una petición GET a "/stickers/random"
    Then recibo el estado 404
