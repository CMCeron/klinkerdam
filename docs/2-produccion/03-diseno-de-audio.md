# Diseño de audio

Todo el sonido es propio: la música y los efectos los genera el navegador mientras juegas, y la voz está grabada con síntesis.

## Objetivos

1. **La voz manda.** Lo que se aprende tiene que oírse claro; música y efectos van por debajo.
2. **Cada acción suena distinta,** para saber si has acertado sin leer.
3. **Nada es imprescindible.** Voz, efectos y música se apagan por separado.

## Música

Ocho melodías cortas en bucle, con una voz principal de onda triangular y un bajo suave. Las notas están en `MUS`, en `src/motor/sonido.js`.

| N.º | Dónde suena | Tono | Pulsos por minuto | Carácter |
| --- | --- | --- | --- | --- |
| 0 | Klinkerdam | Do mayor | 108 | Paseo tranquilo |
| 1 | Winkelbeek | Fa mayor | 116 | Alegre |
| 2 | Spoordrecht | Re mayor | 122 | Con prisa |
| 3 | Duinzand y su tienda | Sol mayor | 100 | Relajado |
| 4 | Casas, escuela, oficinas y noche | Do mayor | 84 | Íntimo |
| 5 | Tiendas de Winkelbeek y taller | Fa mayor | 96 | Juguetón |
| 6 | La fiesta | La mayor | 128 | Animado |
| 7 | Combates | La menor | 138 | Tenso |

**Qué tiene de dinámica:** cambia con el lugar y con el combate, y se detiene si sales de la aplicación. No hay capas que entren y salgan dentro de una misma melodía, y el cambio es directo, sin fundido.

## Efectos

Son secuencias de notas cortas, con `beep(...)`. Las cifras son hercios.

| Momento | Notas |
| --- | --- |
| Acierto | 523, 659, 784 (sube) |
| Fallo | 220, 175 (baja) |
| De Tolk escanea | 880, 1175 |
| Palabra nueva | 659, 880 |
| Stroopwafel encontrado | 784, 988 |
| Puerta | 330, 262 |
| Prueba de Kees o de Anna superada | 196, 262, 330, 392, 523 |
| Combate ganado, plato listo | 523, 659, 784, 1047 |
| Fin de la historia | 392, 523, 659, 784, 1047 |

Acierto y fallo se distinguen por la dirección, subir o bajar, y no solo por el timbre.

## Voz

| | |
| --- | --- |
| **Grabaciones** | 2.061 |
| **Formato** | mp3, 32 kbps, mono, 22.050 Hz |
| **Paquetes** | `comun`, `tiendas` y de `c1` a `c7`, unos 21 MB en total |
| **Técnica** | Voz sintética con Piper |
| **Licencia de los modelos** | CC0 (dominio público) |

| Modelo | Quién lo usa |
| --- | --- |
| `nl_NL-pim` | De Tolk y parte de los hombres |
| `nl_NL-ronnie` | Otros hombres y los rivales |
| `nl_BE-nathalie` | Mujeres. Tiene acento de Flandes |

Cada vecino lleva su propio tono y velocidad para que no suenen iguales.

**Si falta una frase,** se compone con partes ya grabadas y, si no se puede, la dice la voz neerlandesa del sistema. Si tampoco existe, el juego avisa.

### Al cambiar un texto en neerlandés

1. `pruebas/voz/saca.js` reúne las frases del juego.
2. `pruebas/voz/graba.py` las graba.
3. `pruebas/voz/repite.py` las transcribe con Whisper, detecta las flojas y las repite.
4. `pruebas/suena.js` avisa de las que no tienen voz.

Si solo hay unas pocas frases nuevas, `pruebas/voz/nuevas.py` sustituye a los pasos 2 y 3: graba las que faltan, las revisa y quita las que ya no se usan, sin tocar las demás.

Los scripts trabajan en `/tmp/voz` y dejan el resultado en `recursos/voz/`. Piper (`piper-tts`, GPL-3.0) se instala aparte y no va en el repositorio; el juego solo lleva las grabaciones.

### Calidad conocida

En la revisión automática, 177 grabaciones no se entendían bien a la primera y quedaron 62 tras repetirlas. «No se entiende» significa que Whisper transcribió otra cosa; con palabras sueltas se equivoca a menudo, así que no todas estarán mal. **Ninguna persona nativa las ha escuchado todavía.**

## Mejoras propuestas

- Voces femeninas con acento de Países Bajos, o grabaciones de personas.
- Fundido corto al cambiar de melodía.
- Volumen independiente para voz y música, en vez de solo sí o no.
- Bajar la música mientras alguien habla.
