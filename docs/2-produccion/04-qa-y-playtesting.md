# Plan y reporte de pruebas (QA y playtesting)

Solo se recogen pruebas hechas de verdad. Lo pendiente aparece como pendiente, con la plantilla lista para rellenar.

## Resumen al 1 de enero de 2027, versión 0.11.0

| Área | Estado |
| --- | --- |
| Partida completa automática en los tres enfoques | ✅ Termina, sin errores |
| Llegar andando a cada objeto y vecino | ✅ |
| Juegos de los capítulos, tiendas, cocina, mercado y retos | ✅ |
| Pantallas pequeñas y apaisadas | ✅ Sin errores |
| Móvil Android real | ⬜ Pendiente |
| iPhone, Safari y Firefox | ⬜ Pendiente |
| Revisión por una persona nativa | ⬜ Pendiente |
| Pruebas con personas ajenas al proyecto | ⬜ Pendiente |

## Pruebas automáticas

Hechas con Playwright y Chromium sobre la versión 0.11.0, el 1 de enero de 2027.

| Prueba | Qué comprueba | Resultado |
| --- | --- | --- |
| `bot.js` | Juega la historia entera, con un 85 % de aciertos | Los tres enfoques llegan al final. 0 errores, 258 palabras, todas practicadas, y de 115 a 123 monedas |
| `capitulos.js` | Los juegos de los capítulos, sus fallos y las partidas a medias | Correcto |
| `llega.js` | 3.789 comprobaciones de acceso | Correcto. Solo «falla» lo que hay al otro lado del puente en el capítulo 1, que es lo previsto |
| `anda3.js` | 150 rutas al azar | 0 puntos dentro de un obstáculo |
| `anda.js` | Animación al andar | Entre 5,5 y 6 cambios de pie por segundo |
| `func.js`, `func2.js` | Tiendas, recetas, mercado, retos y recarga | Correcto. Ver P-02 |
| `cocina.js` | Las nueve recetas, con puntero, ratón y teclado; salir a medias, cocinar mal y partidas sin estrellas | Correcto |
| `tienda.js` | Las seis tiendas: comprar los 36 artículos, pagar mal, devolver y salir sin gastar | Correcto |
| `repaso.js` | Parejas, repaso de palabras anteriores, búsquedas y letreros | Correcto |
| `ancha.js` | Los interiores en una pantalla de 1919 × 870 | Caben enteros |
| `vieja.js` | Convertir partidas antiguas | Correcto |
| `suena.js` | Voz de los capítulos | Ninguna frase de los capítulos sin voz |
| `textos.js` | 1.249 paneles y textos, con un idioma de mentira | Ningún texto fuera de `src/textos/`, ninguna frase sin usar ni sin traducir en los cinco idiomas |
| `mov.js`, `amb.js` | Viento y ajuste de movimiento | Correcto |
| `pan.js`, `dial.js`, `ini2.js` | Paneles, diálogos y comienzo | Sin errores |
| `chico.js`, `corto.js` | De 360 × 560 a 844 × 390 | Sin errores |

**Cambio de estructura (versión 0.10.0).** Se comparó la versión anterior con la nueva: 24.361 pasos de juego y 603 dibujos, iguales. Después se repitieron la partida completa en los tres enfoques, `llega.js`, `anda3.js`, `func.js`, `func2.js`, `vieja.js` y `suena.js`. También abre con doble clic.

Para repetirlas, ver la [guía de compilación](../3-lanzamiento/01-guia-de-compilacion.md#pasar-las-pruebas).

## Rendimiento (FPS)

**Objetivo:** 60 FPS, y nunca menos de 30.

Medido en un servidor sin tarjeta gráfica, no en un móvil:

| Mapa | FPS sin límite | FPS con procesador 4 veces más lento |
| --- | --- | --- |
| Klinkerdam | 60 | 42 |
| Winkelbeek | 60 | 31 |
| Spoordrecht | 60 | 23 |
| Duinzand | 60 | 19 |
| Casa de Els | 60 | 26 |

El caso lento no llega a 30 FPS en tres de los cinco mapas. Es una simulación dura, sin aceleración gráfica, así que **hace falta medirlo en un teléfono** antes de decidir si hay que optimizar.

## Registro de fallos

### Resueltos

| N.º | Fallo | Cómo se detectó | Solución |
| --- | --- | --- | --- |
| R-01 | Los vecinos hablaban de forma poco natural y mezclaban español | Clementina Maria Ceron Sanchez, 29 dic | Diálogos reescritos, solo en neerlandés, con traducción debajo |
| R-02 | Al andar, los pies cambiaban demasiado rápido, unas 20 veces por segundo | Clementina Maria Ceron Sanchez, 29 dic | El paso depende de la distancia recorrida |
| R-03 | «Escuchar» no sonaba en el móvil | Clementina Maria Ceron Sanchez, 29 dic | Voces grabadas dentro del juego |
| R-04 | Los vecinos hablaban desde lejos | Clementina Maria Ceron Sanchez, 29 dic | Se acercan antes de hablar |
| R-05 | *Fiets* se leía mal con la letra pixelada | Pruebas de diseño | Nunito para las palabras en neerlandés |
| R-06 | Muebles desproporcionados | Clementina Maria Ceron Sanchez, 27 dic | Todo a escala del personaje |
| R-07 | El mundo parecía muy estático | Clementina Maria Ceron Sanchez, 1 ene | Viento, hojas, pájaros, humo y nubes |

| R-08 | En ordenador, los interiores no cabían en la pantalla | Clementina Maria Ceron Sanchez, 1 ene | Plano apaisado para cada interior |
| R-09 | La pantalla de las tiendas no gustaba | Clementina Maria Ceron Sanchez, 1 ene | Tiendas vistas de cerca |
| R-10 | Los capítulos 2 a 6 repetían los mismos pasos y abusaban de las preguntas | Repaso del juego, 1 ene | Juegos propios en cada capítulo |
| R-11 | Un banco y tres macizos de flores quedaban tapados | Repaso del juego, 1 ene | Cambiados de sitio, y `repaso.js` lo vigila |
| R-12 | La pista del final recordaba algo que no se había dicho | Repaso del juego, 1 ene | Pista corregida |
| R-13 | Sin monedas, las compras obligatorias paraban la historia | Repaso del juego, 1 ene | Se sigue adelante sin comprar |
| R-14 | Se leía «nuev{a}» en los trucos | Repaso del juego, 1 ene | «Nuevo» o «nueva», según el personaje |
| P-01 | `func.js` y `func2.js` se paraban en su último paso | Solo pruebas | Ya terminan, sin errores |

### Abiertos

| N.º | Fallo | Gravedad | Nota |
| --- | --- | --- | --- |
| A-01 | Abierto con doble clic no suenan las voces grabadas | Media | El navegador impide leer archivos desde `file://`. Con un servidor local funciona |
| A-02 | 62 grabaciones dudosas según la revisión automática | Media | Falta que alguien las escuche |
| A-03 | Sin conexión se pierden las letras de Google Fonts | Baja | Se ve con letras del sistema |
| A-04 | El nombre del jugador no tiene voz grabada | Baja | Se usa la voz del sistema, si existe |
| P-02 | `func.js` marca el reto «de o het» como no terminado | Solo pruebas | El robot siempre acierta y la racha no acaba nunca. En `func2.js` termina bien |

**Gravedad:** alta, no se puede seguir; media, estorba o enseña mal; baja, detalle.

## Opiniones de jugadores

Hasta ahora solo ha jugado y opinado Clementina Maria Ceron Sanchez. Sus comentarios del 29 de diciembre y el 1 de enero son los fallos R-01 a R-04, R-07, R-08 y R-09.

**No hay ninguna sesión de playtesting con otras personas.**

## Plan de playtesting

### Sesión 1: un móvil real

Jugar el capítulo 1 entero en el móvil de siempre, con sonido.

| Dato | Anotar |
| --- | --- |
| Modelo y versión de Android | |
| Navegador o aplicación | |
| Fecha | |
| ¿Va fluido? ¿Dónde se atasca? | |
| ¿Suenan la voz, los efectos y la música? | |
| ¿Se pulsan bien los botones con una mano? | |
| ¿Se conserva la partida al cerrar y volver? | |
| Minutos hasta terminar el capítulo 1 | |
| Batería gastada | |

### Sesión 2: personas que no conocen el juego

De 5 a 10 personas que hablen español y no sepan neerlandés. Observar sin ayudar durante 20 minutos.

| Pregunta | Cómo se mide |
| --- | --- |
| ¿Entienden qué hacer sin explicación? | Minutos hasta traducir la bicicleta |
| ¿Aprenden? | Palabras recordadas al día siguiente, de una lista de 10 |
| ¿Se atascan? | Lugar y motivo de cada parón |
| ¿Es justo el combate? | Derrotas contra la gaviota |
| ¿Seguirían? | Lo piden ellas, o lo dejan |

**Después, tres preguntas:** qué fue lo mejor, qué fue lo más pesado y qué no se entendió.

### Plantilla de sesión

| Persona | Fecha | Dispositivo | Llegó hasta | Atascos | Palabras al día siguiente | Comentario |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

## Cómo apuntar un fallo

1. Qué hacías, en qué capítulo y en qué lugar.
2. Qué esperabas y qué pasó.
3. Dispositivo y navegador.
4. Captura, si se puede.

En GitHub, cada fallo es una incidencia, y su arreglo va en una rama `feature/…` o `hotfix/…`.

## Antes de publicar una versión

- [ ] `bot.js` termina en los tres enfoques
- [ ] `llega.js` y `anda3.js` correctos
- [ ] `suena.js` sin frases mudas y `textos.js` sin avisos, si cambió algún texto
- [ ] `capitulos.js`, `cocina.js`, `tienda.js`, `repaso.js` y `ancha.js` correctos
- [ ] Una partida guardada anterior se abre bien
- [ ] Capítulo 1 jugado en un móvil real
