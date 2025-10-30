# Proyecto Integración de APIs (Momento 3)

Repositorio del equipo (Daniel, Britany y Samuel) para el Momento 3 de la técnica en Desarrollo de Software. Cada estudiante integra una API pública distinta usando `fetch`, `async/await`, manejo de carga/errores y actualización del DOM.

## Estructura del proyecto

- `inicio.html`: página principal con la descripción del proyecto y enlaces a cada estudiante.
- `estilos/`
  - `estilos-principales.css`: variables y estilos globales compartidos.
  - `daniel.css`, `britany.css`, `samuel.css`: estilos específicos por página.
- `paginas/`
  - `daniel.html`: interfaz para consultar la PokéAPI.
  - `britany.html`: galería de perritos con Dog CEO API.
  - `samuel.html`: sugerencias de actividades usando la API de Scrimba (Bored API proxy).
- `scripts/`
  - `daniel/pokemon.js`: búsqueda y render de Pokémon (aleatorio + por nombre/ID).
  - `britany/perritos.js`: carga de imágenes, raza e historial de búsquedas.
  - `samuel/actividades.js`: sugerencias de actividades y manejo de estados.

## Cómo ejecutar

1. Abre el proyecto en VS Code.
2. Inicia Live Server (o cualquier servidor estático) sobre `inicio.html` para evitar bloqueos CORS.
3. Desde la portada, navega a cada página y prueba los botones:
  - Daniel: buscar Pokémon o generar uno aleatorio.
  - Britany: mostrar nuevos perritos y revisar el historial.
  - Samuel: solicitar actividad y ver categoría/participantes.

## APIs utilizadas

| Estudiante | API | Endpoint principal |
|------------|-----|--------------------|
| Daniel     | PokéAPI | `https://pokeapi.co/api/v2/pokemon/{id|nombre}` |
| Britany    | Dog CEO API | `https://dog.ceo/api/breeds/image/random` |
| Samuel     | Scrimba Bored API | `https://apis.scrimba.com/bored/api/activity` |

## Flujo general (fetch)

1. Mostrar mensaje de carga (`indicador-carga`).
2. Hacer `fetch` con `async/await`.
3. Validar `response.ok` y transformar a JSON.
4. Renderizar datos en el DOM.
5. Capturar errores con `try/catch` y mostrar mensaje amigable (`mensaje-error`).

## Pastel (recordatorio rápido)

- **P**repárate: abre con Live Server y verifica la consola del navegador.
- **A**sícrono: usa `async/await` y maneja estados de carga.
- **S**eguridad: revisa que las URLs sean HTTPS y permitan CORS.
- **T**est: prueba buscar, refrescar y forzar errores (API off, datos inválidos).
- **E**stiliza: confirma que cada página use su CSS propio más el global.
- **L**impia: no dejes `console.log` innecesarios y documenta lo esencial.

## Notas rápidas

- Ante fallos de red, recargar la página o intentar de nuevo suele resolverlo, especialmente con las API públicas gratuitas.
- Si alguna API cambia su política, actualizar el endpoint o buscar un proxy alterno.
- El proyecto puede ampliarse agregando tarjetas extra, filtros o componiendo componentes en frameworks posteriores.