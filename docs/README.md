# Documentación de Klinkerdam

Estado a 1 de enero de 2027. Ordenada según las fases de un videojuego.

## 1. Preproducción y concepto

| Documento | Para qué sirve |
| --- | --- |
| [High Concept](1-preproduccion/01-high-concept.md) | La idea, el público y por qué destaca |
| [GDD](1-preproduccion/02-gdd.md) | Mecánicas, controles, reglas, progresión, rivales y economía |
| [Biblia de arte](1-preproduccion/03-biblia-de-arte.md) | Estilo, paleta, personajes, entornos y HUD |
| [Guion narrativo](1-preproduccion/04-guion-narrativo.md) ⚠️ | Historia, mundo y personajes |
| [Anexo: todos los diálogos](1-preproduccion/anexo-dialogos.md) ⚠️ | Cada frase, en neerlandés y español |
| [Plan de producción y presupuesto](1-preproduccion/05-plan-de-produccion-y-presupuesto.md) | Hitos, equipo, costes y riesgos |

## 2. Producción y pruebas

| Documento | Para qué sirve |
| --- | --- |
| [TDD](2-produccion/01-tdd.md) | Arquitectura, movimiento, IA, red, guardado y rendimiento |
| [LDD](2-produccion/02-ldd.md) | Planos de los 17 mapas, recorrido y ritmo |
| [Diseño de audio](2-produccion/03-diseno-de-audio.md) | Música, efectos y voz |
| [QA y playtesting](2-produccion/04-qa-y-playtesting.md) | Pruebas hechas, FPS, fallos y plan de playtesting |
| [Anexo: vocabulario](2-produccion/anexo-vocabulario.md) | Las 340 palabras |

## 3. Lanzamiento y post-producción

| Documento | Para qué sirve |
| --- | --- |
| [Guía de compilación](3-lanzamiento/01-guia-de-compilacion.md) | Arrancar, probar, Gitflow y publicar |
| [Manual del jugador](3-lanzamiento/02-manual-del-jugador.md) | Controles, pantalla, modos y consejos |
| [Kit de prensa](3-lanzamiento/kit-de-prensa/README.md) | Tráiler, capturas, logos y [nota de prensa](3-lanzamiento/kit-de-prensa/nota-de-prensa.md) |
| [Pitch deck](3-lanzamiento/04-pitch-deck.md) | Presentación para enseñar el proyecto |
| [Post-mortem y hoja de ruta](3-lanzamiento/05-post-mortem-y-roadmap.md) | Qué fue bien, qué no y qué viene |

⚠️ Cuenta el final de la historia o parte de él.

**Manual de explotación (LiveOps): no aplica.** Solo hace falta en juegos en línea o multijugador. Klinkerdam es de un jugador y no tiene servidor propio, eventos ni compras. Cómo publicar una versión y volver atrás está en la [guía de compilación](3-lanzamiento/01-guia-de-compilacion.md#publicar), y dónde se guarda la partida, en el [TDD](2-produccion/01-tdd.md#guardado).

## Lo que falta por rellenar

Solo CMCeron puede saberlo. En los documentos aparece como **[por rellenar]** o entre corchetes.

| Dato | Dónde |
| --- | --- |
| Gastos, horas y tarifas | [Presupuesto](1-preproduccion/05-plan-de-produccion-y-presupuesto.md#presupuesto) |
| Fechas de los próximos hitos | [Plan](1-preproduccion/05-plan-de-produccion-y-presupuesto.md#lo-que-queda) |
| Precio, web, contacto y fecha de lanzamiento | [Kit de prensa](3-lanzamiento/kit-de-prensa/README.md) |
| Cita para la nota de prensa | [Nota de prensa](3-lanzamiento/kit-de-prensa/nota-de-prensa.md) |
| Qué se pide en la presentación | [Pitch deck](3-lanzamiento/04-pitch-deck.md) |
| Opinión personal del proceso | [Post-mortem](3-lanzamiento/05-post-mortem-y-roadmap.md) |
| Licencia | [README](../README.md#autoría-y-licencias) |
| Resultado en un móvil real | [QA](2-produccion/04-qa-y-playtesting.md#sesión-1-un-móvil-real) |

## Mantenerla al día

Al cerrar cada versión: GDD si cambian reglas o precios, LDD si cambian mapas, anexos si cambian textos, QA con las pruebas nuevas y la hoja de ruta. Los cambios de documentación van en la misma rama que el cambio del juego.
