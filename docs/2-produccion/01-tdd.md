# Documento de diseño técnico (TDD)

Estado del código el 1 de enero de 2027, versión 0.11.0.

## Resumen

| | |
| --- | --- |
| **Motor** | Propio, sobre Canvas 2D. Sin librerías ni motor comercial |
| **Lenguajes** | JavaScript sin transpilar, HTML y CSS |
| **Compilación** | Ninguna: los archivos del repositorio son los que se ejecutan |
| **Tamaño** | Código, unos 590 KB. Voz, unos 21 MB que se cargan por capítulos |
| **Servidor** | Ninguno propio. Basta con alojar archivos |
| **Guardado** | `localStorage` |
| **Dependencias externas** | Google Fonts (con alternativa si falla) |

**Por qué sin motor.** El juego tiene que abrirse en el móvil con un enlace, pesa poco y usa interfaz de texto, que en HTML sale accesible y nítida. A cambio, hay que mantener a mano lo que un motor daría hecho.

## Arquitectura

El código está repartido **por capas**. Cada capa usa las anteriores:

```mermaid
flowchart TD
  T[textos: lo que se lee en tu idioma] --> D[datos: palabras, diálogos, misiones]
  D --> M[motor: mapa, movimiento, sonido, partida]
  A[arte: todos los dibujos] --> M
  M --> S[sistemas: las reglas del juego]
  M --> I[interfaz: paneles y menús]
  S --> E[escenas: pueblos, combate, principio y final]
  I --> E
```

| Carpeta | Contenido | Para cambiar… |
| --- | --- | --- |
| `src/textos/` | Todo lo que se lee en el idioma de quien juega, un paquete por idioma (`es/`, `en/`, `de/`, `pl/`, `pt/`), y cómo se elige | una traducción, un botón, una explicación |
| `src/datos/` | Lo neerlandés y las listas: vocabulario, diálogos, capítulos, gramática, recetas, tiendas | una frase, un precio, una misión |
| `src/arte/` | Dibujos hechos por código: personas, suelo, edificios, objetos, comida, rivales, retratos | cómo se ve algo |
| `src/motor/` | Pantalla, mapa, movimiento, controles, sonido, voz, partida guardada y bucle | cómo se mueve o se guarda |
| `src/sistemas/` | Reglas: misiones, juegos de los capítulos, preguntas, De Tolk, tiendas, mercado, cocina, retos | cómo se juega |
| `src/interfaz/` | Paneles, menú, registro, creación de personaje y `estilos.css` | cómo son los menús |
| `src/escenas/` | Mapas de pueblos e interiores, ambiente, combate, cocina, compra, llegada, final y portada | un lugar o una escena |
| `recursos/voz/` | Grabaciones: `comun`, `tiendas` y de `c1` a `c7` | |

Cada archivo empieza con una línea que dice qué contiene.

Son scripts clásicos, no módulos, para que el juego se abra con doble clic. Todos comparten un ámbito global, y de ahí salen dos reglas: **respetar el orden de carga** de `index.html` y **no repetir nombres** de constantes o funciones. El reparto en capas es, por tanto, un acuerdo: el navegador no impide saltárselo. Dentro de una función sí se usan nombres de capas posteriores, por ejemplo cuando el bucle del motor dibuja una escena; al cargar el archivo, no.

`portada.js` se carga el último porque arranca el juego.

## Capítulos y sus juegos

`src/datos/capitulos.js` tiene la lista de pasos de cada capítulo. Cada juego propio es una función de `JUEGOS` (`src/sistemas/misiones.js`) con el tipo de paso como nombre: recibe `fin` y la llama al terminar. `mision()` pone el diálogo de antes, el de después y las monedas.

| Paso | Datos | Sistema |
| --- | --- | --- |
| `sirve`, `recado`, `viste` | `oficios.js` | `servir.js`, `recados.js` |
| `tekening` | `EN_TEKENING`, en `arte/escenas-cerca.js` | `tekening.js` |
| `lleva`, en el mapa | `LLEVA`, en `encargos.js` | `llevar.js` |
| `raadsel`, `foto`, `mesa`, `trenes`, `cura`, `agenda` | `PISTAS`, en `escuchar.js` | `senalar.js`, con los dibujos de `arte/escenas-cerca.js` |
| `form`, `contract` | `FORMULARIOS`, en `papeleo.js` | `papeleo.js` |
| `lied`, `karaoke` | `CANCIONES`, en `playa.js` | `fiesta.js` |
| `ayer` | `playa.js` | `fiesta.js` |
| `correo`, `gasten`, `paga` | `CONTESTA` y `PAGOS`, en `capitulo7.js` | `contestar.js` |

**Para añadir un juego:** sus frases en `src/datos/`, su traducción en `TXT.frases` (y en `TXT.huecos` con `___` donde la traducción daría la respuesta), su función en `JUEGOS`, el paso en `CH` y cómo lo juega el robot en `pruebas/jugador.js`.

Los tres capítulos 7 (`CH7`) se crean con `fin7()` y tienen los mismos pasos en el mismo orden.

**Lecciones:** `leccion()` enseña las tarjetas y después llama a `empareja()` (`parejas.js`). Con `solo` se salta las parejas, porque la práctica es el juego siguiente.

**Olvido en el mapa:** `apagada(o)` dice si una cosa lleva globo, y `recuerda(i)` (`traductor.js`) hace la pregunta. Los muebles comprados llevan `si` en su mapa y `hayW()` no los cuenta, para que una misión no te mande a tu casa.

**Palabras sin usar:** `crece()` marca con `p` cada palabra con la que se ha hecho algo. `sinUsar()` las pone primero en repasos y combates, y `paraLeccion()` recoge en el capítulo 7 las que queden.

**Si cambian los pasos de un capítulo,** sube `PLAN` y añade a `MUDANZA` a qué paso nuevo va cada uno de los viejos. Así una partida a medias sigue donde estaba.

## Cocina

Una receta es una lista de pasos en `src/datos/recetas.js`: frase, lo que hay que coger, minijuego y sus opciones. `src/escenas/cocinar.js` lleva el orden de los pasos, el dedo y las estrellas; `src/sistemas/gestos-cocina.js` tiene los minijuegos, y `src/arte/cocina-cerca.js`, los dibujos.

Cada minijuego cumple el mismo contrato, explicado al principio de `gestos-cocina.js`. Su función `mano(t)` dice por dónde va el dedo: la usan a la vez la mano de ejemplo, el teclado y las pruebas, así que un minijuego nuevo queda probado al escribirla. La pista y la traducción de cada frase están en `TXT.cocina.pasos`.

## Tienda de cerca

`src/escenas/comprar.js` lleva la compra por fases: mirar, pedir, llevar a la cesta y pagar. Comparte con la cocina el lienzo y las chispas (`src/escenas/mesa.js`). `plano_()` dice dónde está cada cosa según la pantalla y `zonas()`, qué se puede tocar o arrastrar; el ratón, el dedo, el teclado y las pruebas usan esas mismas zonas. Nada se gasta ni se recibe hasta pagar lo justo.

Para añadir una tienda: su género en `TIENDA` y cómo se pide cada cosa en `PEDIR` (`src/datos/tiendas.js`), su significado en `TXT.tiendas.pides` y su decorado en `ESCAPARATE` (`src/arte/tienda-cerca.js`): tamaño de los huecos, cajón o peana, dónde se pone la compra, bolsa y fondo. En `PEDIR`, la palabra que hay que elegir es la última, o la que va entre asteriscos (`de *witte* jas`). `pega()` (`src/sistemas/tiendas.js`) dice por qué algo no se puede pedir.

Cada tendero habla con su voz: las grabaciones están en `recursos/voz/tiendas.json`, con la clave del vecino delante (`mo|zeg het maar`). Las de Noor están en `comun.json`, sin prefijo. `say(texto, obligado, quien)` busca primero la de quien habla.

## Idiomas

El juego enseña siempre neerlandés. Lo que puede cambiar es el idioma de quien juega, que puede ser español, inglés, alemán, polaco o portugués de Portugal.

Cada idioma es un paquete aparte de la lógica: una carpeta de `src/textos/` con cuatro archivos (`interfaz.js`, `palabras.js`, `dialogos.js` y `mundo.js`). Las reglas propias de una lengua, como los plurales o quitar el artículo, también van en su paquete.

- **Diálogos.** En `src/datos/` está solo la frase neerlandesa. Su traducción se busca por esa misma frase, igual que la voz: `T('Welkom!')` encuentra la suya en `src/textos/es/dialogos.js`.
- **Resto de textos.** El código pide `TXT.parte.nombre`. Los textos fijos de la página llevan `data-t` (o `data-ta` para el lector de pantalla) en `index.html`.
- **Idioma elegido.** Se elige en la portada o en Ajustes (`src/interfaz/idiomas.js`), se guarda en `klinkerdam-idioma`, en `localStorage`, y la página se vuelve a cargar. La partida es la misma en todos los idiomas.
- **Carga.** `src/textos/carga.js` trae solo el idioma elegido. El español se carga siempre, porque lo que un idioma no tenga traducido sale en español.
- **Según el personaje.** `{chica/chico}` elige una de las dos formas y `{n}` es su nombre: `Estou {cansada/cansado}`. El español usa además `{a}` y `{el}`.
- **Pronunciación.** El «suena como» de cada palabra está escrito para quien lee en ese idioma.

**Para añadir uno:**

1. Copiar `src/textos/en/` con el código del idioma, por ejemplo `fr/`, y cambiar `idioma('en'` por `idioma('fr'` en sus archivos.
2. Traducir la parte derecha de cada frase. La neerlandesa no se toca.
3. Añadir el idioma a `IDIOMAS`, en `src/textos/idioma.js`. Los botones y la carga salen de ahí.
4. Pasar `node pruebas/textos.js`, que avisa de lo que falta y de cualquier texto escrito fuera de su capa.

Las traducciones al inglés, alemán, polaco y portugués no las ha revisado nadie que los tenga como lengua materna.

## Bucle principal

`frame(t)` se ejecuta con `requestAnimationFrame`:

1. Calcula el tiempo transcurrido, con un máximo de 50 ms para que una pausa no haga saltar al personaje.
2. Mueve al jugador, las escenas, los vecinos y los rivales.
3. Coloca la cámara. Dentro de una casa, `plano()` elige antes el plano vertical o el apaisado según la pantalla; si cambia, se vuelve a la entrada.
4. Dibuja el suelo ya preparado, los objetos ordenados por profundidad, el ambiente y los indicadores.

La misión actual es `pasos()[st.step]`. Cada paso tiene un tipo (`talk`, `words`, `lesson`, `find`, `quiz`, `gram`, `focus`, `dish`, `compra`, `guisa`, `boss`, `end`, y los de `JUEGOS`), y `sig()` pasa al siguiente y guarda.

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
| `borden` | Dónde dejaste cada letrero del capítulo 1 |
| `foco`, `hecho7`, `s7` | Enfoque, finales conseguidos y punto de cada capítulo 7 |
| `mon`, `inv`, `ing`, `plat` | Monedas, objetos, ingredientes y platos |
| `rec`, `own`, `letras`, `waf` | Recetas, compras, letras y stroopwafels |
| `est` | Mejor resultado de cada receta, de 1 a 3 estrellas |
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

1. Las pruebas guardan sus capturas en `/tmp`. Conviene poder elegir la carpeta.
2. El código está muy compactado: cuesta leerlo y revisarlo. Ya está repartido en archivos pequeños; falta pasarle un formateador.
3. Ámbito global compartido: pasar a módulos evitaría choques de nombres, pero impediría abrir el juego con doble clic.
4. El base64 pesa alrededor de un tercio más que el mp3.
5. No hay integración continua.
