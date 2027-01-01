# Documento de diseño técnico (TDD)

Estado del código el 1 de enero de 2027.

## Resumen

| | |
| --- | --- |
| **Motor** | Propio, sobre Canvas 2D. Sin librerías ni motor comercial |
| **Lenguajes** | JavaScript sin transpilar, HTML y CSS |
| **Compilación** | Ninguna: los archivos del repositorio son los que se ejecutan |
| **Tamaño** | Código, 320 KB. Voz, unos 15 MB que se cargan por capítulos |
| **Servidor** | Ninguno propio. Basta con alojar archivos |
| **Guardado** | `localStorage` |
| **Dependencias externas** | Google Fonts (con alternativa si falla) |

**Por qué sin motor.** El juego tiene que abrirse en el móvil con un enlace, pesa poco y usa interfaz de texto, que en HTML sale accesible y nítida. A cambio, hay que mantener a mano lo que un motor daría hecho.

## Arquitectura

```mermaid
flowchart TD
  D[Datos: datos, datos2, datos3] --> J[juego.js: motor]
  G[Dibujos: dibujos, dibujos2, rivales, escala, muebles, objetos, retratos] --> M[mundo.js: mapas]
  M --> J
  P[preguntas.js] --> C[combate.js]
  P --> E[extras.js: tiendas, cocina, mercado, retos, menús]
  P --> J
  A[ambiente.js] --> J
  C --> J
  E --> J
  J --> K[Canvas: el mundo]
  J --> H[HTML: paneles y botones]
  J --> S[localStorage]
```

Son scripts clásicos, no módulos: todos comparten un ámbito global. Por eso importan dos reglas: **respetar el orden de carga** de `index.html` y **no repetir nombres** de constantes o funciones.

| Archivo | Contenido |
| --- | --- |
| `datos.js` | Vocabulario y diálogos del capítulo 1 |
| `datos2.js` | Vocabulario, diálogos, gramática y rivales de los capítulos 2 a 7 |
| `datos3.js` | Llegada, final, recetas, tiendas y mercado |
| `dibujos.js`, `dibujos2.js` | Sistema de dibujo, edificios y personajes |
| `rivales.js` | Animación de los rivales |
| `escala.js`, `muebles.js`, `objetos.js` | Objetos del mapa y de los interiores, a escala |
| `mundo.js` | Los 17 mapas: suelo, objetos, puertas, vecinos y rivales |
| `preguntas.js` | Preguntas, lecciones, repaso y gramática |
| `retratos.js` | Bustos con expresiones |
| `ambiente.js` | Viento, hojas, pájaros, humo y nubes |
| `combate.js` | Combate por turnos |
| `extras.js` | Creación de personaje, tiendas, cocina, mercado, retos y menús |
| `juego.js` | Partida, voz, música, movimiento, misiones y bucle de dibujo |
| `voz/*.json` | Grabaciones: `comun` y de `c1` a `c7` |

## Bucle principal

`frame(t)` se ejecuta con `requestAnimationFrame`:

1. Calcula el tiempo transcurrido, con un máximo de 50 ms para que una pausa no haga saltar al personaje.
2. Mueve al jugador, las escenas, los vecinos y los rivales.
3. Coloca la cámara.
4. Dibuja el suelo ya preparado, los objetos ordenados por profundidad, el ambiente y los indicadores.

La misión actual es `pasos()[st.step]`. Cada paso tiene un tipo (`talk`, `words`, `lesson`, `find`, `quiz`, `gram`, `focus`, `dish`, `boss`, `end`), y `sig()` pasa al siguiente y guarda.

## Físicas y movimiento

No hay motor de físicas. `solid(x, y)` comprueba el contorno de los pies del personaje contra los bordes del mapa, el agua y el rectángulo de cada objeto.

- **Ir a un punto:** `route()` busca el camino más corto en una cuadrícula de 6 píxeles (búsqueda en anchura). Si el punto no es accesible, va al más cercano que lo sea.
- **Dirigir a mano:** la velocidad se aplica por ejes separados, así que se resbala por las paredes en vez de quedarse pegado.
- **Velocidad:** 70 píxeles por segundo a pie y 128 en bicicleta.
- **Pasos:** el pie cambia según la distancia recorrida (`pisa`), entre 5 y 6 veces por segundo.

## Inteligencia artificial

Es deliberadamente sencilla:

| Quién | Comportamiento |
| --- | --- |
| Vecinos | Pasean cerca de su sitio. Si se alejan, vuelven andando por un camino válido |
| Vecinos con una misión | Se acercan a ti antes de hablar y os miráis |
| Tenderos | No se mueven del mostrador |
| Rivales en el mapa | Pasean sin perseguirte. Tú decides si los retas |
| Rivales en combate | No eligen acciones: atacan cuando fallas. La dificultad está en las preguntas |
| Preguntas | Las opciones falsas salen de palabras que ya conoces y del mismo tipo |

El juego no usa modelos de inteligencia artificial mientras se juega.

## Red

No hay multijugador, cuentas propias, anuncios ni analítica. Solo se descargan los archivos del juego, las letras de Google Fonts y los paquetes de voz.

**Dentro de claude.ai**, si el entorno lo ofrece, `linkCloud()` copia la partida en el espacio privado del usuario 2,5 segundos después de guardar. Al abrir, elige la partida más avanzada y junta las palabras conocidas de las dos. Fuera de claude.ai esa parte no se activa.

Al usar Google Fonts, el navegador se conecta a los servidores de Google. Si se publica, conviene servir las letras desde el propio sitio o mencionarlo en la política de privacidad.

## Guardado

Clave `klinkerdam1`. Se guarda tras cada acción, al cerrar la página y al cambiar de aplicación.

| Campo | Significado |
| --- | --- |
| `v` | Versión del formato, ahora 2 |
| `known` | Por palabra: nivel `s` (0 a 5) y última vez `t` |
| `ch`, `step`, `find` | Capítulo, paso y encargo de la búsqueda |
| `foco`, `hecho7`, `s7` | Enfoque, finales conseguidos y punto de cada capítulo 7 |
| `mon`, `inv`, `ing`, `plat` | Monedas, objetos, ingredientes y platos |
| `rec`, `own`, `letras`, `waf` | Recetas, compras, letras y stroopwafels |
| `rc`, `mk`, `gr` | Récords, misiones del mercado y gramática vista |
| `look`, `nom` | Aspecto y nombre |
| `map`, `x`, `y`, `fase` | Dónde estás y parte del comienzo |
| `op` | Ajustes |

`convierte()` transforma las partidas antiguas. **Si cambia el formato, hay que subir `v` y ampliar esa función**, o se perderán partidas.

## Voz y sonido

Los paquetes de voz guardan mp3 en base64, con la frase en minúsculas y sin signos como clave. `cargaVoces()` trae primero el común, el capítulo actual y el siguiente. Si falta una frase se busca por partes, y si no, se usa la voz neerlandesa del sistema. Detalles en [diseño de audio](03-diseno-de-audio.md).

## Optimización

| Técnica | Dónde |
| --- | --- |
| El suelo de cada mapa se dibuja una vez y se guarda | `FON` |
| Sombras calculadas una vez por dibujo | `SOM` |
| No se dibuja lo que queda fuera de la pantalla | `frame` |
| Retrato redibujado solo cuando cambia | `pintaBusto` |
| Densidad de pantalla limitada a 3 | `size` |
| Voces por capítulos | `cargaVoces` |

### Rendimiento medido

Chromium sin tarjeta gráfica, en un servidor de 4 núcleos, a 390 × 780 con densidad 2. **No es un móvil real.**

| Mapa | Sin límite | Procesador 4 veces más lento |
| --- | --- | --- |
| Klinkerdam | 60 FPS | 42 FPS |
| Winkelbeek | 60 FPS | 31 FPS |
| Spoordrecht | 60 FPS | 23 FPS |
| Duinzand | 60 FPS | 19 FPS |
| Casa de Els | 60 FPS | 26 FPS |

Preparar un mapa por primera vez tarda de 120 a 166 ms, y de 337 a 549 ms en el caso lento. El JavaScript ocupa unos 0,2 ms por fotograma sin límite, así que el coste está en pintar. En un móvil con tarjeta gráfica debería ir mejor, pero **falta comprobarlo**. Si va lento, lo primero es bajar la densidad máxima de 3 a 2.

## Accesibilidad

Botones de 44 píxeles o más, foco visible, teclado completo en el mapa, etiquetas para lector de pantalla, sin límite de tiempo salvo en el contrarreloj, y menos movimiento si el sistema lo pide. El mapa en sí no se puede recorrer solo con lector de pantalla.

## Deuda técnica

1. Las pruebas usan el puerto 8125 fijo y guardan sus capturas en `/tmp`. Conviene poder elegir los dos.
2. El código está muy compactado: cuesta leerlo y revisarlo. Un formateador y dividir `juego.js` ayudarían.
3. Ámbito global compartido: pasar a módulos evitaría choques de nombres, pero impediría abrir el juego con doble clic.
4. El base64 pesa alrededor de un tercio más que el mp3.
5. No hay integración continua.
