# Pruebas

Abren el juego en un Chromium con Playwright. Hace falta Node y, una sola vez, `npm install --no-save playwright && npx playwright install chromium`.

Desde la raíz del repositorio, en una terminal: `python3 -m http.server 8125` (en Windows, `py -m http.server 8125`). En otra (con `PUERTO=…` delante si usas otro puerto):

| Orden | Qué comprueba |
| --- | --- |
| `node pruebas/bot.js vivir .9 9` | Juega la historia entera (unos 2 minutos). Enfoques: `vivir`, `trabajar`, `colegas` |
| `node pruebas/func.js` y `func2.js` | Tiendas, recetas, mercado, retos, guardado y partidas antiguas. En `func.js`, «de o het» no termina porque nunca falla: es normal |
| `node pruebas/llega.js` | Que se pueda llegar a todo. En el capítulo 1 sale lo del otro lado del puente: es normal |
| `node pruebas/textos.js` | Que no quede ningún texto fuera de `src/textos/` y que a ningún idioma le falte nada |
| `node pruebas/vieja.js` | Que una partida antigua siga valiendo |
| `node pruebas/suena.js` | Que todas las frases de los capítulos tengan voz |

El resto hace capturas, que se guardan en `/tmp`.

`voz/` son las herramientas con las que se grabaron las voces (Piper y Whisper). Trabajan en `/tmp/voz` y dejan el resultado en `recursos/voz/`.
