# Cambios

## 0.12.0 (2027-01-02)

- El juego se puede jugar en español, inglés, alemán, polaco y portugués de Portugal. Se sigue aprendiendo neerlandés. El idioma se elige en la portada o en Ajustes, y la partida es la misma en todos.
- Cada idioma es un paquete aparte de la lógica, en `src/textos/`. Solo se carga el elegido, y para añadir otro basta con su carpeta y una línea.
- Están traducidos los diálogos, las 340 palabras con sus ejemplos, cómo suenan para quien habla cada idioma, los trucos de gramática y los menús.
- Falta que personas nativas revisen las cuatro traducciones nuevas.
- El tráiler, que pasa a durar un minuto, y la presentación, de trece diapositivas, enseñan los cinco idiomas.

## 0.11.1 (2027-01-02)

- Tráiler nuevo, de 56 segundos, con la cocina, las tiendas y los juegos de los capítulos.
- La presentación pasa a doce diapositivas: los juegos de cada capítulo, y cocinar y comprar de cerca.
- Dos capturas nuevas en el kit de prensa. El juego no cambia.

## 0.11.0 (2027-01-01)

- Los capítulos 2 a 7 dejan de repetir los mismos diez pasos. Cada uno cuenta algo y se aprende haciéndolo:
  - **2, cena familiar:** señalar quién es quién en la foto, poner cada cosa en su sitio, hacer tortitas con Daan y repartirlas.
  - **3, día de trabajo:** dos turnos en el café de Sanne, una tarta, pasarle cosas a Mo, comprar lo de la lista con cien euros y vestir el escaparate de Lotte.
  - **4, llegar a tiempo:** repartir cajas siguiendo indicaciones, poner cada maleta en su tren según la hora y una búsqueda contra el reloj.
  - **5, papeleo:** rellenar formularios de oído, atender a los pacientes de la doctora y apuntar las citas en la agenda.
  - **6, fiesta de la playa:** traer lo que pide el tiempo, completar la canción de Bram y averiguar qué hizo ayer cada uno.
  - **7, el final:** mudarte (contrato, arreglos y fianza), tu primer día (mensajes, papeles y tarta) o la fiesta (quién se queda, karaoke y una ronda), según el enfoque.
- El capítulo 1 cambia sus dos exámenes por tres cosas que se hacen: devolver los letreros del pueblo a su sitio, poner las palabras en el dibujo de la clase y jugar al «veo, veo».
- Los mensajes de la oficina tienen respuestas falsas creíbles: hay que entender lo que preguntan.
- El capítulo 1 explica «ik ben, jij bent», con Kees.
- Ninguna palabra se queda sin practicar: las que aún no se han usado salen primero en repasos y combates, y el capítulo 7 recoge las que queden.
- Las palabras, la historia, los jefes y el repaso son los de antes. Las partidas guardadas siguen valiendo, también a mitad de capítulo.
- Se ganan menos monedas (2 por paso y 10 por jefe), el final cuesta 50 y la historia pasa por las tiendas de Lotte, Fatima y Kiki.
- Las compras de los capítulos 3, 4 y 6 ya no paran la historia: si no te llegan las monedas o sales sin comprar, se sigue adelante.
- En pantallas pequeñas, los botones de los paneles quedan siempre a la vista.
- Las lecciones ya no acaban en preguntas de una en una: se unen parejas, cada palabra con lo que significa, en tableros de cinco como mucho.
- Las palabras que se te están olvidando se marcan en el mapa con un globo. Si las recuerdas, ganas una moneda.
- «Ik ben, jij bent» vuelve en todos los capítulos, y desde el 3 también una frase del truco anterior.
- Mo vende muebles para tu casa: una planta, una lámpara, un reloj y un televisor.
- Arreglado: en las frases de los trucos se leía «nuev{a}» en vez de «nuevo» o «nueva».
- Unas 355 grabaciones de voz nuevas.
- Pruebas nuevas: `pruebas/capitulos.js`, y `pruebas/copia.js`, que hace una copia para probar capítulos sueltos. `bot.js` usa ahora `pruebas/jugador.js`, que sabe jugar todos los pasos.
- Repaso entre capítulos: del 2 al 7, cada lección añade dos preguntas de capítulos anteriores, marcadas como «Repaso», y los jefes del 2 al 6 mezclan palabras de antes.
- La primera búsqueda ya no enseña la respuesta en español: lleva un hueco, como las demás.
- Los letreros del puente y de la escuela pierden las letras con el robo y las recuperan al terminar la historia.
- La pista del final recuerda algo que sí te han dicho.
- Las preguntas para ordenar acaban en interrogación.
- Un banco y tres macizos de flores que quedaban tapados por casas y árboles están ahora a la vista.
- Prueba nueva, `pruebas/repaso.js`.
- Las seis tiendas se ven de cerca, cada una con su decorado y su tendero detrás del mostrador: tocas lo que quieres, completas la frase para pedirlo en neerlandés, lo llevas a la cesta y pagas con monedas de 1, 5 y 10. Se pueden comprar hasta seis cosas de una vez. Precios, género y partidas guardadas no cambian.
- 162 grabaciones de voz nuevas: las frases para pedir, los números del once al veinte y lo que dice cada tendero, con su propia voz.
- Prueba nueva, `pruebas/tienda.js`.
- Cocinar cambia por completo: cada paso es un minijuego visto de cerca, que se hace con el dedo, el ratón o el teclado. Hay catorce gestos (cortar, pelar, untar, verter, remover, voltear…) y de una a tres estrellas por paso y por plato.
- Las nueve recetas tienen pasos nuevos en neerlandés, con sus 22 grabaciones de voz. El recetario guarda el mejor resultado. Las partidas guardadas siguen valiendo.
- Pruebas nuevas: `pruebas/cocina.js` y `pruebas/voz/nuevas.py`, que graba solo las frases que faltan.
- En pantallas apaisadas, como la de un ordenador, los 13 interiores tienen su propio plano, más ancho que alto: caben enteros, con la puerta a la vista. En vertical, en el móvil, siguen igual, y las partidas guardadas siguen valiendo.
- Prueba nueva, `pruebas/ancha.js`, que lo comprueba. Con `PANTALLA=1919x870` delante, las que usan `base.js` se pasan como en un ordenador.
- Documentación al día: textos, anexo de diálogos, los 17 planos, capturas de las tiendas y del café, y la presentación. `pruebas/planos.js` vuelve a dibujar los planos.

## 0.10.1 (2027-01-01)

- Las capturas del README y del kit de prensa, que faltaban en el repositorio. El juego no cambia.

## 0.10.0 (2027-01-01)

- Código repartido por capas en `src/`, y voces en `recursos/voz/`. El juego se ve y se juega igual, y las partidas guardadas siguen valiendo.
- Textos en español reunidos en `src/textos/es/`, preparados para añadir otros idiomas.
- Prueba nueva, `pruebas/textos.js`, que avisa de textos fuera de su sitio o sin traducir.
- Quitados seis dibujos que nunca llegaban a verse.

## 0.9.4 (2027-01-01)

- Presentación en PowerPoint y PDF. El juego no cambia.

## 0.9.3 (2027-01-01)

- Tráiler nuevo y guion del pitch deck actualizado. El juego no cambia.

## 0.9.2 (2027-01-01)

- Licencia MIT.
- Autoría, precio, gastos y fechas completados en la documentación. El juego no cambia.

## 0.9.1 (2027-01-01)

- Documentación completa en `docs/` y README definitivo. El juego no cambia.

## 0.9.0 (2027-01-01)

Primera versión en el repositorio: juego completo, pendiente de que se pruebe a fondo en un móvil real.

- Siete capítulos con tres enfoques (vivir, trabajar o colegas) y tres finales.
- Cuatro pueblos, tiendas, mercado, nueve recetas, combates y cinco retos.
- Voces grabadas, retratos, y ambiente con viento, hojas, pájaros y nubes.
