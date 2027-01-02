# Pruebas

Abren el juego en un Chromium con Playwright. Hace falta Node y, una sola vez, `npm install --no-save playwright && npx playwright install chromium`.

Desde la raíz del repositorio, en una terminal: `python3 -m http.server 8125` (en Windows, `py -m http.server 8125`). En otra (con `PUERTO=…` delante si usas otro puerto):

| Orden | Qué comprueba |
| --- | --- |
| `node pruebas/bot.js vivir .9 9` | Juega la historia entera (unos 2 minutos). Enfoques: `vivir`, `trabajar`, `colegas` |
| `node pruebas/func.js` y `func2.js` | Tiendas, recetas, mercado, retos, guardado y partidas antiguas. En `func.js`, «de o het» no termina porque nunca falla: es normal |
| `node pruebas/cocina.js` | Las nueve recetas de principio a fin, con ratón y teclado, y que salir a medias no gaste nada |
| `node pruebas/tienda.js` | Las seis tiendas: comprar los 36 artículos con ratón, tocando y con teclado, pagar mal, devolver, salir sin gastar, lo que solo se compra una vez y que cada tendero tenga su voz |
| `node pruebas/repaso.js` | Que las lecciones unan parejas, que lecciones y jefes repasen palabras de antes, que las búsquedas no den la respuesta, los signos de las frases, los letreros y que nada quede tapado |
| `node pruebas/capitulos.js` | Los juegos de los capítulos: acertar, fallar, cerrar a medias y convertir partidas de la versión anterior |
| `node pruebas/llega.js` | Que se pueda llegar a todo. En el capítulo 1 sale lo del otro lado del puente: es normal |
| `node pruebas/ancha.js 1919 870` | Que cada interior quepa entero en una pantalla ancha y que en el móvil siga el plano vertical. Con una carpeta detrás, guarda capturas |
| `IDIOMA=pl node pruebas/bot.js vivir .9 9` | Cualquiera de las pruebas que usan `base.js`, en otro idioma |
| `node pruebas/textos.js` | Que no quede ningún texto fuera de `src/textos/` y que a ningún idioma le falte nada |
| `node pruebas/vieja.js` | Que una partida antigua siga valiendo |
| `node pruebas/suena.js` | Que todas las frases de los capítulos tengan voz |

Con `PANTALLA=1919x870` delante, `bot.js`, `llega.js` y las demás que usan `base.js` se pasan con pantalla de ordenador en vez de móvil.

`node pruebas/copia.js carpeta-nueva 2 3 4 5 6` hace una copia del juego en la que se elige el capítulo, para probarlos sueltos sin tocar la partida.

`node pruebas/planos.js docs/img/planos` vuelve a dibujar los planos numerados del [documento de niveles](../docs/2-produccion/02-ldd.md).

`jugador.js` es el robot que usan `bot.js` y otras.

El resto hace capturas, que se guardan en `/tmp`.

`voz/` son las herramientas con las que se grabaron las voces (Piper y Whisper). Trabajan en `/tmp/voz` y dejan el resultado en `recursos/voz/`.
