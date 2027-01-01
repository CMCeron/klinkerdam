# Documento de diseño del juego (GDD)

Describe el juego tal como está construido el 1 de enero de 2027, en la versión 0.11.0. Las cifras salen del código. Donde el juego se apartó del diseño aprobado, se dice en [Cambios respecto al diseño](#cambios-respecto-al-diseño).

## Índice

1. [Pilares](#pilares)
2. [Bucle de juego](#bucle-de-juego)
3. [Controles](#controles)
4. [Mecánicas](#mecánicas)
5. [Combate](#combate)
6. [Rivales](#rivales)
7. [Progresión](#progresión)
8. [Economía](#economía)
9. [Cocina](#cocina)
10. [Mercado y retos](#mercado-y-retos)
11. [Pantallas](#pantallas)
12. [Reglas de aprendizaje](#reglas-de-aprendizaje)
13. [Cambios respecto al diseño](#cambios-respecto-al-diseño)

## Pilares

1. **Entender antes que memorizar.** Cada palabra llega con dibujo, sonido, frase y situación.
2. **Curiosidad.** Los nombres están ocultos; descubrirlos es la recompensa.
3. **Fallar sale barato.** Se pierden monedas, nunca palabras ni avance.
4. **El pueblo habla neerlandés.** Ninguna instrucción del juego va en boca de un vecino.

## Bucle de juego

![Ciclo del juego](../img/flujo-ciclo.png)

- **Cada minuto:** acercarse, traducir o hablar, responder, recibir monedas.
- **Cada capítulo:** conversar, aprender las palabras de una situación y usarlas enseguida en un juego propio de ese capítulo, gramática, charla de Sem, rival importante, letra y pista.
- **Toda la partida:** reunir las seis letras de WOORDEN, encontrar al ladrón y terminar el capítulo 7 del enfoque elegido. Después quedan los otros dos enfoques.

## Controles

| Acción | Móvil | Teclado y ratón |
| --- | --- | --- |
| Andar | Tocar un sitio, o arrastrar el dedo | Clic, flechas o W A S D |
| Hablar, entrar, usar | Botón amarillo | Espacio o Intro |
| Traducir | Botón «Traducir» | T (o Espacio si no hay nadie con quien hablar) |
| Cerrar un panel | Botón del panel o gesto de volver | Escape |
| Menú | Botón «Menú» | Clic en «Menú» |

Al tocar un sitio, el personaje busca solo el camino. Al tocar algo con lo que se puede actuar, va hasta allí.

## Mecánicas

### Traducir con De Tolk

Al acercarte a una cosa se activa «Traducir». De Tolk muestra artículo, palabra, traducción, cómo suena y una frase de ejemplo, y lo dice en voz alta. La palabra pasa al Registro; en el mapa, el nombre vuelve a quedar oculto.

Durante una búsqueda de memoria, De Tolk solo traduce lo que nunca has visto.

### Hablar

Los vecinos hablan en neerlandés y la traducción va debajo, en la franja de De Tolk. Antes de recibir el aparato solo ves descrito el gesto de quien te habla. Cuando respondes, eliges entre dos frases en neerlandés; si fallas, se explica por qué y vuelves a elegir. Desde el capítulo 2 puedes tocar palabras sueltas de un diálogo para ver qué significan.

### Buscar de memoria

Un vecino pide algo, por ejemplo «Waar is de kat?», y lo señalas en el mapa. Son cuatro encargos por búsqueda. Tras dos fallos aparece una ayuda.

Solo la del capítulo 4 va contra el reloj: 75 segundos para llegar al tren. Si se acaban no se pierde nada; cambia lo que te dicen.

### Juegos de los capítulos

Las palabras se enseñan con fichas y se practican haciendo algo con ellas, en vez de con un examen. Todo se entiende escuchando: la traducción deja en blanco justo lo que hay que descubrir.

| Cap. | Situación | Qué se hace |
| --- | --- | --- |
| 1 | El pueblo sin palabras | Devolver los letreros a su sitio, poner las palabras en el dibujo de la clase y jugar al «veo, veo» |
| 2 | Cena familiar | Señalar en la foto, poner cada cosa en su sitio, cocinar con Daan y repartir las tortitas |
| 3 | Día de trabajo | Servir en el café en dos turnos, hornear la tarta, pasarle cosas a Mo, comprar sin pasarse de cien euros y vestir un maniquí |
| 4 | Llegar a tiempo | Repartir cajas con indicaciones, poner maletas en su tren según la hora y correr al andén |
| 5 | Papeleo | Rellenar formularios, atender a quien le duele algo y apuntar citas en la agenda |
| 6 | Fiesta de la playa | Traer lo que hace falta según el tiempo, completar una canción y averiguar qué hizo ayer cada uno |
| 7, vivir | Mudanza | Repartir las cajas, rellenar el contrato de oído, arreglar el piso y pagar la fianza |
| 7, trabajar | Primer día | Montar el escritorio, contestar mensajes, repartir papeles e invitar a tarta |
| 7, colegas | La fiesta | Buscar lo que falta, decidir quién se queda, cantar en el karaoke y pagar una ronda |

Fallar nunca corta el juego: te lo dicen y repites. Cada acierto cuenta como repaso de esa palabra.

### Andar

| | |
| --- | --- |
| A pie | 70 píxeles por segundo |
| En bicicleta | 128 píxeles por segundo, solo al aire libre |
| Tren | Desde el capítulo 4, gratis, entre los pueblos abiertos |

### Personaje

Chica o chico, 6 tonos de piel, 9 peinados, 8 colores de pelo, 8 abrigos, 4 prendas de abajo y 6 accesorios. En tiendas hay 3 abrigos y 4 accesorios más. Se cambia en el espejo de casa. Los textos en español concuerdan con la elección.

## Combate

![Combate](../3-lanzamiento/kit-de-prensa/capturas/ancha-06-combate.png)

Por turnos. Empiezas con 5 corazones. En tu turno eliges:

| Acción | Qué haces | Efecto |
| --- | --- | --- |
| **Golpe rápido** | Responder una pregunta fácil | −1 al rival, o −2 si contestas en menos de 6 segundos |
| **Golpe fuerte** | Ordenar letras o una frase | −2 al rival |
| **Mochila** | Usar un objeto | No gasta el turno |
| **Dejarlo** | Salir | No se pierde nada |

Si fallas, pierdes un corazón y ves la respuesta correcta. El rival no tiene turno propio: solo golpea cuando fallas.

| Objeto | Efecto |
| --- | --- |
| Stroopwafel | +1 corazón |
| Plato cocinado | De +2 a +4 corazones, según la receta |
| Café | El siguiente golpe vale doble |
| Paraguas | Para el siguiente golpe del rival |
| Pista | Quita dos respuestas malas en el siguiente golpe rápido |

**Ganar:** +10 monedas contra un rival importante, +5 contra uno pequeño. **Perder:** −10 o −3, sin bajar de cero, y puedes repetir. Las palabras nunca se pierden.

Al ganar, el rival recupera su nombre y se calma: no se hace daño a nadie. El combate final exige además elegir la frase «Welkom!».

## Rivales

![Rivales](../img/rivales.png)

| Capítulo | Rival pequeño (opcional) | Vida | Rival importante | Vida |
| --- | --- | --- | --- | --- |
| 1 | de gans, el ganso | 4 | de meeuw, la gaviota | 7 |
| 2 | de spin, la araña | 5 | het stofmonster, el monstruo de polvo | 8 |
| 3 | de wesp, la avispa | 5 | de robot, la caja enloquecida | 9 |
| 4 | de duif, la paloma | 5 | de stormwolk, la nube de tormenta | 10 |
| 5 | de mug, el mosquito | 5 | de papierdraak, el dragón de papel | 11 |
| 6 | de kwal, la medusa | 5 | de krab, el cangrejo | 11 |
| 7 | Los anteriores, con 1,5 veces su vida | | de woordendief, el ladrón de palabras | 14 |

Los pequeños reaparecen 90 segundos después de vencerlos. Los importantes pertenecen a la historia y preguntan palabras de su capítulo.

## Progresión

![Capítulos](../img/flujo-capitulos.png)

| Cap. | Título | Lugar | Gramática | Palabras comunes |
| --- | --- | --- | --- | --- |
| 1 | El pueblo | Klinkerdam | Saludos, números del 1 al 10, *ik ben* y *jij bent* | 24 |
| 2 | La casa | Casa de Els | Plurales, *mijn* y *jouw* | 38 |
| 3 | Comer y comprar | Winkelbeek | *Niet* y *geen* | 41 |
| 4 | Moverse | Spoordrecht | Verbo en segundo lugar y la hora | 38 |
| 5 | Gestiones | Spoordrecht | Poder, querer y tener que | 38 |
| 6 | Tiempo libre | Duinzand | Contar lo que hiciste | 38 |
| 7 | Según el enfoque | Piso, oficina o fiesta | Repaso | 16 propias |

**Enfoques:** vivir allí, trabajar o colegas. Cada uno añade 5 palabras por capítulo del 2 al 6 y un capítulo 7 propio. Se puede cambiar en cualquier momento sin perder nada.

**Qué se desbloquea:** el puente (capítulo 1), los retos (al acabar el 1), la casa de Els (2), los globos de las palabras que se olvidan (2), Winkelbeek y cuántas hay que repasar, en el menú (3), el tren y las bicicletas (4), el ayuntamiento y la consulta (5), Duinzand (6).

## Economía

Una sola moneda, sin dinero real.

| Entrada | Monedas |
| --- | --- |
| Rival importante / pequeño | +10 / +5 |
| Plato entregado a quien lo pidió | +10 |
| Reto del día | +10 |
| Reto o misión del mercado | +5 |
| Cada paso de la historia que se completa | +2 |
| Cliente atendido en el café, sin fallos / con alguno | +2 / +1 |
| La tarta para Sanne | +5 |
| Recordar una palabra con globo | +1 |

| Salida | Monedas |
| --- | --- |
| Derrota contra rival importante / pequeño | −10 / −3 |
| Stroopwafel, café | 3, 5 |
| Pista, paraguas | 4, 6 |
| Ingredientes | 1 a 3 |
| Recetas | 12 (Sanne y Mo), 14 (Kiki) |
| Abrigos | 8, 8 y 10 |
| Gorra, gafas de sol, sombrero, capa | 6, 8, 9 y 14 |
| Cometa para casa | 10 |
| Planta, lámpara, reloj y televisor para casa | 8, 12, 15 y 20 |
| Bicicleta, y cada color | 20, y 5 |
| Fianza, tarta o ronda del capítulo 7 | 50 (si no te llega, se sigue sin pagar) |

Comprar también enseña: el precio se oye en neerlandés y hay que pagar la cantidad correcta. En las seis tiendas se pide cada cosa con su frase y se paga moneda a moneda, mientras se oye la cuenta.

**Equilibrio observado:** tres partidas automáticas, con un 85 % de aciertos, acabaron con 115 a 123 monedas después de comprar lo que pide la historia y de pagar el final. Antes eran unas 185. Comprar todo lo que se vende una sola vez cuesta 201, así que siempre queda algo en lo que gastar. Falta confirmarlo con jugadores.

## Cocina

![Cocina](../3-lanzamiento/kit-de-prensa/capturas/ancha-07-cocina.png)

Se cocina en casa, paso a paso y visto de cerca. Cada paso tiene tres partes:

1. **Entender.** Se lee y se oye la frase, «Snijd de kaas», con una pista que no da la respuesta. Hay que tocar lo que pide entre cuatro dibujos. En los pasos de «bakken», «koken», «roeren» y «stampen» se elige el utensilio.
2. **Hacer.** Sale la traducción y empieza un minijuego con el gesto del verbo. Si no se toca nada, una mano enseña cómo se hace.
3. **Nota.** De una a tres estrellas, con «Perfect!», «Goed zo!» o «Het kan beter.». Cada error al elegir quita una.

| Gesto | Cómo se juega | Qué cuenta |
| --- | --- | --- |
| Cortar | Recorrer la línea de puntos | No desviarse |
| Pelar, untar, espolvorear | Frotar hasta cubrirlo todo | El tiempo |
| Colocar, echar | Arrastrar y soltar | La puntería |
| Verter | Mantener pulsado y soltar en la línea | La medida |
| Romper el huevo | Tocar en la zona verde, dos veces | El momento |
| Remover | Hacer círculos | El ritmo |
| Voltear, dorar, hornear | Esperar al punto dorado | El momento |
| Hervir | Mantener el fuego en la zona verde | La constancia |
| Machacar | Tocar los trozos | El tiempo |

No se puede perder: todo plato se termina. La media de los pasos da las estrellas del plato, y con una sola cura un corazón menos. El recetario guarda el mejor resultado de cada receta. Se puede salir a medias sin gastar ingredientes. Caben tres platos en la mochila.

| Receta | Cómo se consigue | Cap. | Cura |
| --- | --- | --- | --- |
| de tosti | Encargo de Kees (obligatoria) | 1 | 2 |
| de pannenkoek | Encargo de Daan | 2 | 2 |
| de erwtensoep | Encargo de opa Henk | 2 | 3 |
| de appeltaart | Café de Sanne | 3 | 3 |
| de stamppot | Tienda de Mo | 3 | 3 |
| de poffertjes | Encargo de Joris | 4 | 3 |
| de kippensoep | Encargo de la doctora Vos | 5 | 4 |
| de kibbeling | Tienda de la playa | 6 | 4 |
| de oliebol | Encargo de Willem, tras el final | 7 | 4 |

**Muebles para tu casa:** Mo vende una planta (8), una lámpara (12), un reloj (15) y un televisor (20). Se ven en tu casa de Klinkerdam.

## Mercado y retos

**Mercado de Noor:** los carteles cambiados, atender el puesto, la cuenta y el ganso. Cada misión da 5 monedas y, la primera vez, un ingrediente. Atender el puesto y la cuenta vuelven a pagar al repetirlas; las otras dos, no.

| Reto | En qué consiste |
| --- | --- |
| Contrarreloj | Todas las respuestas posibles en 60 segundos |
| Memoria | Emparejar dibujos y palabras |
| De o het | Una racha que termina al primer fallo |
| Frases | Ordenar cinco frases |
| Reto del día | Diez preguntas distintas cada día, una vez al día |

**Coleccionables:** 10 stroopwafels escondidos en Klinkerdam. Cada uno enseña un número.

## Pantallas

![Pantallas](../img/flujo-pantallas.png)

Título · creación del personaje · mapa con objetivo arriba y botones abajo · ficha de De Tolk · diálogo con retrato · pregunta · lección con parejas · juego del capítulo · combate · cocina · tienda · menú (registro, mochila, retos, viajar, bicicleta, enfoque y ajustes) · fin de capítulo.

## Reglas de aprendizaje

- *De* va siempre en azul y *het* en naranja, y además siempre escrito.
- **Tipos de pregunta:** del dibujo a la palabra, de la palabra al dibujo, significado, *de* o *het*, escuchar y elegir, ordenar letras y ordenar frases.
- **Nivel por palabra:** de 0 a 5. Sube con cada acierto y baja con cada fallo.
- **Olvido:** una palabra está a punto de olvidarse cuando pasan más de 0,7 × 2^nivel días sin verla. Con nivel 0 son unas 17 horas; con nivel 5, unos 22 días. El repaso empieza por esas. Desde el capítulo 2, lo que está a punto de olvidarse lleva un globo con una interrogación en el mapa: al tocarlo hay que decir cómo se llama, y acertar da una moneda.
- **Repaso entre capítulos:** del 2 al 7, cada lección añade dos preguntas de capítulos anteriores, marcadas como «Repaso». En los jefes del 2 al 6, hasta la mitad de las palabras son de antes. Siempre salen primero las que aún no se han usado y las que más falta hace repasar. El capítulo 7 recoge todas las que queden sin usar: las 258 palabras de una partida se practican al menos una vez.
- En las lecciones, las palabras nuevas se practican uniendo parejas, en tableros de cinco como mucho. En el repaso, las preguntas falladas vuelven al final hasta acertarlas.
- Cada truco de gramática desde el capítulo 2 añade una frase de «zijn», y desde el 3, una frase del truco anterior.

La lista completa está en el [anexo de vocabulario](../2-produccion/anexo-vocabulario.md).

## Cambios respecto al diseño

| Diseño aprobado | Juego actual | Motivo |
| --- | --- | --- |
| La traducción de los diálogos se escondía desde el capítulo 5 | Siempre a la vista, bajo la frase | Decisión de Clementina Maria Ceron Sanchez, 29 de diciembre |
| Los vecinos usaban algo de español | Solo neerlandés natural | Decisión de Clementina Maria Ceron Sanchez, 29 de diciembre |
| De Tolk mejoraba por fases (oído, sin red) | Traduce cosas y diálogos desde el principio | Consecuencia de lo anterior |
| Tecla M para el menú | No existe | Sin construir |
| Personajes de 16 × 16 | 16 × 32 | Decisión de Clementina Maria Ceron Sanchez, 27 de diciembre |
