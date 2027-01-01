# Klinkerdam

![Klinkerdam](docs/3-lanzamiento/kit-de-prensa/logos/grafico-destacado-1024x500.png)

**Alguien ha robado las palabras de un pueblo holandés. Recupéralas y aprende neerlandés desde cero.**

Aventura de pixel art para el navegador, pensada para el móvil y explicada en español. Siete capítulos, cada uno con sus propios juegos, cuatro pueblos, 340 palabras y tres finales. El nombre es provisional.

| | | |
| --- | --- | --- |
| ![Pueblo](docs/3-lanzamiento/kit-de-prensa/capturas/movil-03-pueblo.png) | ![Diálogo](docs/3-lanzamiento/kit-de-prensa/capturas/movil-05-dialogo.png) | ![Combate](docs/3-lanzamiento/kit-de-prensa/capturas/movil-06-combate.png) |
| ![Cocina](docs/3-lanzamiento/kit-de-prensa/capturas/movil-07-cocina.png) | ![Tienda](docs/3-lanzamiento/kit-de-prensa/capturas/movil-08-tienda.png) | ![Trenes](docs/3-lanzamiento/kit-de-prensa/capturas/movil-12-trenes.png) |

[Ver el tráiler](docs/3-lanzamiento/kit-de-prensa/trailer.mp4) · [Manual del jugador](docs/3-lanzamiento/02-manual-del-jugador.md) · [Toda la documentación](docs/README.md)

## Cómo jugar en tu ordenador

No hay que instalar ni compilar nada más que Python, para servir los archivos. Desde la carpeta del juego:

```
py -m http.server 8000
```

(`python3 -m http.server 8000` en macOS y Linux). Abre `http://localhost:8000`.

Con doble clic en `index.html` también funciona, pero sin las voces grabadas.

## Qué tiene

- Un traductor, De Tolk, con el que descubres el nombre de cada cosa.
- Vecinos que solo hablan neerlandés, con la traducción debajo.
- Combates por turnos que se ganan acertando.
- Juegos propios en cada capítulo: poner nombres en un dibujo, servir en un café, llevar maletas a su tren, atender a pacientes…
- Nueve recetas que se cocinan de cerca, con catorce gestos y de una a tres estrellas.
- Seis tiendas en las que pides en neerlandés, llenas la cesta y pagas moneda a moneda.
- Cinco retos, y avisos en el mapa cuando se te está olvidando una palabra.
- Tres enfoques: vivir allí, trabajar o hacer colegas.
- Partida guardada en el navegador.

## Cómo está hecho

JavaScript, HTML y CSS sin librerías ni compilación. El mundo se dibuja en un Canvas 2D y todos los gráficos, la música y los efectos se generan por código. La voz es sintética, con modelos de dominio público.

```
index.html      Página del juego y orden de carga
src/
  textos/       Lo que se lee en español; aquí irán otros idiomas
  datos/        Palabras, diálogos, misiones, recetas y tiendas
  arte/         Dibujos, hechos por código
  motor/        Mapa, movimiento, sonido y partida guardada
  sistemas/     Reglas: misiones, preguntas, tiendas, cocina, retos
  interfaz/     Menús, paneles y estilos
  escenas/      Pueblos, interiores, combate, principio y final
recursos/voz/   Voces grabadas, por capítulos
pruebas/        Pruebas automáticas y grabación de voz
CHANGELOG.md    Cambios de cada versión
LICENSE         Licencia MIT
docs/           Documentación
```

Detalles en el [documento técnico](docs/2-produccion/01-tdd.md).

## Cómo colaborar

Se usa Gitflow: `main` es lo publicado, `develop` lo próximo, y cada cambio va en una rama `feature/…` que sale de `develop`. Los pasos están en la [guía de compilación](docs/3-lanzamiento/01-guia-de-compilacion.md#ramas-gitflow).

Si cambias un texto en neerlandés hay que [regrabar su voz](docs/2-produccion/03-diseno-de-audio.md#al-cambiar-un-texto-en-neerlandés).

## Estado

Completo y jugable. Falta probarlo en móviles reales y que una persona nativa revise el neerlandés. Ver la [hoja de ruta](docs/3-lanzamiento/05-post-mortem-y-roadmap.md#hoja-de-ruta).

## Autoría y licencias

Hecho por Clementina Maria Ceron Sanchez. Desarrollado con Claude, la inteligencia artificial de Anthropic.

- **Código, dibujos, música y textos:** [licencia MIT](LICENSE). Se pueden usar, cambiar y compartir, también con fines comerciales, conservando el aviso de autoría.
- **Letras:** Nunito y Pixelify Sans, SIL Open Font License 1.1. Se cargan desde Google Fonts y conservan su licencia.
- **Voces:** modelos de Piper `nl_NL-pim`, `nl_NL-ronnie` y `nl_BE-nathalie`, CC0 (dominio público).
