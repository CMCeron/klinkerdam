# Biblia de arte

Todo lo que se ve está dibujado por código para este juego: no hay imágenes de terceros. Los archivos están en `src/arte/`.

Las láminas de este documento se hicieron durante el diseño con el sistema de dibujo del juego; las capturas son del juego real.

## Estilo

**Pueblo holandés luminoso, de ladrillo, agua y tulipanes, visto desde arriba.** Cálido y algo cómico, sin violencia. Los rivales son animales y cosas de casa sacadas de quicio, no monstruos.

![Estilo](../img/estilo-32.png)

| Regla | Detalle |
| --- | --- |
| Rejilla | Personajes de 16 × 32 píxeles. En el mapa se amplía siempre por un número entero |
| Luz | Desde arriba a la izquierda, con borde iluminado y lado en sombra |
| Contorno | Oscuro y teñido del color del objeto |
| Sombra | La silueta del propio dibujo, proyectada en el suelo |
| Textura | Ladrillo en espiga, hierba con matas, agua que cambia con la profundidad |
| Lectura | Todo debe entenderse sin leer, porque los nombres están ocultos |
| Letreros | En blanco desde el robo; el del puente (MARKT) y el de la escuela (SCHOOL) recuperan sus letras al terminar la historia |

## Paleta

| Color | Código | Uso |
| --- | --- | --- |
| Azul Delft | `#1C4FA8` | Reservado para palabras con *de* |
| Naranja | `#C8450A` | Reservado para palabras con *het* |
| Amarillo impermeable | `#FFC62E` | Botón principal y objetivo |
| Ciruela oscuro | `#2B1D33` | Texto, bordes y contornos |
| Verde acierto | `#1D7A3F` | Respuesta correcta |
| Turquesa De Tolk | `#1F8F8A` | Todo lo que dice el traductor |
| Verde prado | `#5FB044` | Suelo |
| Ladrillo | `#C96F4E` | Calles y casas |
| Agua | `#2F8FCB` | Canal, estanque y mar |

El azul y el naranja no se usan en botones ni avisos, para no confundirlos con los artículos.

## Letra

- **Pixelify Sans:** título y botones grandes.
- **Nunito:** todo lo demás, y siempre las palabras en neerlandés. Pixelify Sans une la «f» y la «i», y *fiets* se leía mal.

Las dos tienen licencia SIL Open Font 1.1 ([Nunito](https://github.com/google/fonts/blob/main/ofl/nunito/OFL.txt), [Pixelify Sans](https://github.com/google/fonts/blob/main/ofl/pixelifysans/OFL.txt)).

## Proporciones

![Escala](../img/escala.png)

El personaje es la regla de medir. Las puertas son algo más altas que él; mesas, encimeras y mostradores le llegan a la cintura; la comida cabe en una mano. En combate, el rival no abulta más que tú.

## Personajes

Cada vecino se reconoce por silueta y color. Hay 22 vecinos más el protagonista, con cuatro direcciones y pasos en cada una.

![Personajes principales](../img/personajes-1.png)
![Vecinos](../img/personajes-2.png)
![Más vecinos](../img/personajes-3.png)
![Personajes andando](../img/personajes-andando.gif)

| Personaje | Rasgos que no deben cambiar |
| --- | --- |
| Protagonista | De partida, impermeable amarillo, para destacar en cualquier fondo |
| Truus | Pelo blanco alborotado con un lápiz en el moño, gafas de taller, delantal de cuero y llave inglesa |
| Kees | Gorra azul marino y barba pelirroja |
| Noor | Delantal blanco sobre vestido verde |
| Anna | Pelo rojizo y chaqueta naranja |
| Sem | Gorro turquesa, chaqueta azul y mochila |
| Willem | Sombrero y abrigo morados, bufanda verde menta |

### Protagonista

![Opciones](../img/crear-personaje.png)
![Ejemplos](../img/protagonista-ejemplos.png)

### Retratos

En los diálogos sale un busto de 72 × 78 píxeles con siete expresiones, parpadeo y movimiento de boca. La expresión se elige según lo que se dice.

![Diálogo con retrato](../3-lanzamiento/kit-de-prensa/capturas/ancha-05-dialogo.png)

## Rivales

Ocho dibujos en bucle por rival, y dieciséis para el ladrón, con las letras girando a su alrededor.

![Rivales animados](../img/rivales-animados.gif)

## Entornos

| Pueblo | Carácter | Elementos propios |
| --- | --- | --- |
| Klinkerdam | Antiguo y tranquilo | Canal, puente, molino, tulipanes, mercado |
| Winkelbeek | Comercial y alegre | Escaparates, toldos, puesto de patatas |
| Spoordrecht | Ciudad con prisa | Estación, tranvía, semáforo, museo, hotel |
| Duinzand | Vacaciones | Dunas, faro, mar, sombrillas, hoguera |

![Duinzand](../3-lanzamiento/kit-de-prensa/capturas/ancha-09-duinzand.png)
![Spoordrecht](../3-lanzamiento/kit-de-prensa/capturas/ancha-10-spoordrecht.png)

### Interiores, tiendas y mercado

![Cocina](../img/cocina.png)
![Tienda y mercado](../img/tienda-y-mercado.png)

Cada interior se ve de frente, con la pared del fondo a la vista. Los muebles que se usan (cocina, nevera, espejo) están separados para poder llegar a ellos.

### Vistas de cerca

La cocina y las seis tiendas se ven de cerca: la comida, las manos y los objetos crecen, pero siguen siendo pixel art con la misma luz y el mismo contorno. Cada tienda tiene su color, su decorado y su tendero detrás del mostrador.

![Cocina de cerca](../3-lanzamiento/kit-de-prensa/capturas/ancha-07-cocina.png)
![Tienda de cerca](../3-lanzamiento/kit-de-prensa/capturas/ancha-08-tienda.png)

**Ambiente:** viento, hojas, pájaros, humo y nubes. Se apaga en Ajustes o si el sistema pide menos movimiento.

## Interfaz y HUD

![HUD](../3-lanzamiento/kit-de-prensa/capturas/ancha-03-pueblo.png)

- **Arriba a la izquierda:** objetivo, en neerlandés y debajo en español.
- **Arriba a la derecha:** monedas y Menú.
- **Abajo a la derecha:** «Traducir» y el botón de acción. Ajustes permite pasarlos a la izquierda.
- **Paneles:** fondo blanco, borde oscuro de 3 píxeles y sombra dura. De Tolk, siempre en turquesa.
- **Botones:** 44 píxeles de alto como mínimo.

## Lista de comprobación para un dibujo nuevo

1. ¿Se reconoce sin nombre?
2. ¿Guarda proporción con el personaje?
3. ¿La luz viene de arriba a la izquierda?
4. ¿Evita el azul y el naranja reservados en la interfaz?
5. ¿Se distingue sobre hierba, ladrillo y arena?
