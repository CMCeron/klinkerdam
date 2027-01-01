# Documento de diseño de niveles (LDD)

Hay cuatro pueblos al aire libre y trece interiores. Los planos se han sacado del juego el 1 de enero de 2027, con la posición real de cada cosa.

**Cómo leer los planos**

| Marca | Significado |
| --- | --- |
| Azul, con número | Palabra que se puede traducir |
| Amarillo, con letra mayúscula | Puerta o salida |
| Verde, con letra minúscula | Vecino. Pasea alrededor de ese punto |
| Rojo, con ! | Rival pequeño |
| Marrón, con número | Stroopwafel escondido |

Los planos muestran todo a la vez. En la partida, las puertas, vecinos y rivales aparecen según el capítulo.

## Principios

1. **Primero lo cercano.** La primera palabra de cada zona está a la vista al llegar.
2. **Un camino claro y rincones con premio.** La ruta principal es de ladrillo; los stroopwafels están fuera de ella.
3. **Nada inaccesible.** Una prueba automática recorre el camino hasta cada objeto y vecino.
4. **El rival pequeño no cierra el paso.** Se combate solo si quieres.
5. **Una flecha señala el siguiente paso**, también cuando está en otro mapa.

## Ritmo de un capítulo

| Momento | Actividad | Intensidad |
| --- | --- | --- |
| 1 | Conversación | Baja |
| 2 | Explorar y traducir | Media |
| 3 | Lección | Baja |
| 4 | Búsqueda de memoria | Media |
| 5 | Lección y gramática | Media |
| 6 | Explorar el resto | Media |
| 7 | Charla con Sem | Baja |
| 8 | Lección corta | Baja |
| 9 | Rival importante | Alta |
| 10 | Letra, pista y mensaje del ladrón | Calma y suspense |

El capítulo 1 no tiene lecciones: letreros, cocina, dibujo y «veo, veo». El 7 es más corto: nueve actividades y el final.

La duración por capítulo no se ha medido con personas.

## Cómo se conectan los mapas

```mermaid
flowchart LR
  K[Klinkerdam] --- W[Winkelbeek]
  K -. tren, cap. 4 .- S[Spoordrecht]
  K -. tren .- D[Duinzand, cap. 6]
  S -. tren .- D
  K --> K1[Tu casa · Escuela · Casa de Els, cap. 2 · Piso, cap. 7]
  W --> W1[Café · Lotte · Mo]
  S --> S1[Taller · Ayuntamiento, cap. 5 · Consulta, cap. 5 · Oficina, cap. 7]
  D --> D1[Tienda de la playa · Fiesta, cap. 7]
```

Winkelbeek se abre en el capítulo 3 y se llega andando. El tren une todos los pueblos ya abiertos.

## Klinkerdam

**Capítulos 1 y 2, mercado y final** · 480 × 704 píxeles

El tutorial. El canal parte el mapa en dos: abajo, lo que necesitas para aprender a traducir; arriba, el mercado y la escuela. El puente levantado es la primera puerta del juego y se abre al superar la prueba de Kees.

![Plano de Klinkerdam](../img/planos/klinkerdam.png)

**Recorrido**

1. Te levantas en tu casa, sales y Truus te espera a pocos pasos
2. La bicicleta, primera palabra, está junto a la puerta
3. Seis palabras, búsqueda y prueba de Kees en el lado sur
4. Se abre el puente: mercado, encargo de la tosti, vuelta a casa a cocinar
5. Examen de Anna en la escuela y combate con la gaviota

| Rival pequeño | Posición (x, y) | Aparición |
| --- | --- | --- |
| de gans | 410, 238 | Desde el final del capítulo 1, entre los puestos |

**Stroopwafels:** cinco en el lado sur, para el comienzo, y cinco en el norte o en los bordes, para quien explora.

## Winkelbeek

**Capítulo 3** · 500 × 500 píxeles

Una calle comercial con tres puertas seguidas. Se pasa casi todo el capítulo dentro de las tiendas, así que el exterior es corto.

![Plano de Winkelbeek](../img/planos/winkelbeek.png)

**Recorrido**

1. Café de Sanne: pedir una bebida
2. Tienda de Mo: precios y «geen»
3. Tienda de Lotte: ropa y colores
4. Vuelta a la tienda de Mo: combate con el robot

| Rival pequeño | Posición (x, y) | Aparición |
| --- | --- | --- |
| de wesp | 128, 372 | Desde el capítulo 3 |

## Spoordrecht

**Capítulos 4 y 5** · 680 × 570 píxeles

El mapa más ancho. La calle con tráfico organiza el espacio: estación a la izquierda, edificios públicos en el centro. Primero se aprende en la calle y después, en el capítulo 5, se abren el ayuntamiento y la consulta.

![Plano de Spoordrecht](../img/planos/spoordrecht.png)

**Recorrido**

1. Joris pide el billete junto a la estación
2. Palabras de ciudad por la calle
3. Lecciones con Fatima y Joris: direcciones y la hora
4. Combate con la nube, que devuelve los trenes
5. Capítulo 5: ayuntamiento, consulta y dragón de papel

| Rival pequeño | Posición (x, y) | Aparición |
| --- | --- | --- |
| de duif | 320, 226 | Desde el capítulo 4, en la acera |
| de mug | 320, 410 | Desde el capítulo 5, al otro lado de la calle |

## Duinzand

**Capítulo 6** · 560 × 580 píxeles

Espacio abierto, sin calles que guíen. Los objetos están repartidos por la arena para invitar a pasear. Baja la tensión antes del final.

![Plano de Duinzand](../img/planos/duinzand.png)

**Recorrido**

1. Sofie te lleva a la playa
2. Palabras por la arena
3. Bram, la hoguera y el pasado
4. Combate con el cangrejo y última letra

| Rival pequeño | Posición (x, y) | Aparición |
| --- | --- | --- |
| de kwal | 500, 176 | Desde el capítulo 6, en la arena |

## Interiores

Cada interior tiene dos planos con los mismos muebles, palabras y vecinos. El vertical, el de las imágenes, sale en el móvil. El apaisado, de 190 píxeles de alto y entre 300 y 340 de ancho, sale cuando la pantalla es claramente más ancha que alta, y cabe entero en ella.

### Tu casa

Cocina, nevera, libro de recetas y espejo. Es el refugio: aquí no hay palabras que traducir ni rivales.

200 × 250 píxeles

![Plano de Tu casa](../img/planos/micasa.png)

### La escuela

Mesa de los retos, que se abre al terminar el capítulo 1.

210 × 240 píxeles

![Plano de La escuela](../img/planos/aula.png)

### La casa de Els

Una habitación por cada grupo de palabras: cocina arriba, salón en el centro, dormitorio y baño abajo. La araña acecha junto al baño.

236 × 300 píxeles · Dentro: Els, Daan

![Plano de La casa de Els](../img/planos/els.png)

### El café de Sanne

Bebidas y comidas a la vista. Compra de stroopwafels, café y una receta.

210 × 260 píxeles · Dentro: Sanne

![Plano de El café de Sanne](../img/planos/cafe.png)

### La tienda de Lotte

Ropa expuesta alrededor del mostrador.

210 × 250 píxeles · Dentro: Lotte

![Plano de La tienda de Lotte](../img/planos/modas.png)

### La tienda de Mo

Alimentos y caja. Escenario de la historia del robot.

210 × 250 píxeles · Dentro: Mo

![Plano de La tienda de Mo](../img/planos/momo.png)

### El taller de bicis

Bicicletas y sus colores. Sin palabras propias.

200 × 230 píxeles · Dentro: Fatima

![Plano de El taller de bicis](../img/planos/taller.png)

### El ayuntamiento

Objetos de oficina tras el mostrador de De Wit.

230 × 280 píxeles · Dentro: De heer De Wit

![Plano de El ayuntamiento](../img/planos/gemeente.png)

### La consulta

Pocos objetos, todos de salud.

200 × 240 píxeles · Dentro: Dokter Vos

![Plano de La consulta](../img/planos/consulta.png)

### La tienda de la playa

Gafas, cometa y receta.

200 × 230 píxeles · Dentro: Kiki

![Plano de La tienda de la playa](../img/planos/playa.png)

### Tu piso nuevo

Capítulo 7, enfoque vivir. Cajas y herramientas de mudanza.

230 × 270 píxeles · Dentro: Ria

![Plano de Tu piso nuevo](../img/planos/piso.png)

### La oficina

Capítulo 7, enfoque trabajar. Puestos de trabajo y sala de reunión.

240 × 290 píxeles · Dentro: Karin

![Plano de La oficina](../img/planos/kantoor.png)

### La fiesta

Capítulo 7, enfoque colegas. Música, comida y luces.

240 × 280 píxeles · Dentro: Jip, Bram, Sofie

![Plano de La fiesta](../img/planos/feest.png)

## Cómo añadir un mapa

1. Añadir la entrada en `MAPA` (`src/escenas/pueblos.js` o `interiores.js`) con tamaño, objetos, puertas, vecinos y rivales.
2. Las palabras nuevas, en `src/datos/vocabulario.js`, con su traducción en `src/textos/es/palabras.js` y su dibujo en `src/arte/`.
3. Poner una puerta en cada sentido.
4. Si es un interior, añadir su plano apaisado en `interiores-anchos.js`, moviendo los muebles por grupos, y pasar `ancha.js`.
5. Pasar `llega.js` y `anda3.js` para comprobar que se llega a todo.
6. Regenerar el plano con `mapas.js`.
