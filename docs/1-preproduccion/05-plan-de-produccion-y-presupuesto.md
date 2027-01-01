# Plan de producción y presupuesto

Las fechas de lo ya hecho son reales. Lo que está por delante es una propuesta sin fechas, hasta que CMCeron las fije. Donde pone **[por rellenar]** no hay dato y no se ha inventado ninguno.

## Equipo

| Quién | Papel |
| --- | --- |
| CMCeron | Idea, dirección, decisiones de diseño, pruebas y aprobación |
| Claude (inteligencia artificial de Anthropic) | Diseño, código, dibujos, textos, sonido, pruebas automáticas y documentación |
| Persona nativa que revise el neerlandés | Sin asignar |
| Personas que prueben el juego | Sin asignar |

## Lo que ya está hecho

| Fecha | Hito |
| --- | --- |
| 27 dic 2026 | Idea y primer capítulo jugable |
| 27 dic 2026 | Documento de contenido aprobado |
| 27 dic 2026 | Estilo, personajes, tiendas, mercado, cocina y proporciones |
| 28 dic 2026 | Documentos de diseño y de flujo aprobados |
| 28 dic 2026 | Juego completo publicado: 7 capítulos y tres finales |
| 29 dic 2026 | Primeros comentarios: diálogos naturales, voz grabada, retratos y andar más lento |
| 1 ene 2027 | Viento y hojas, copia en el ordenador, kit de prensa y esta documentación |

## Lo que queda

| Hito | Qué incluye | Está hecho cuando | Fecha |
| --- | --- | --- | --- |
| **M1. Repositorio** | Subir código y documentación con Gitflow | `main` y `develop` existen y el juego arranca desde una copia limpia | Código: hecho el 1 ene 2027 (versión 0.9.0). Documentación: hecha el 1 ene 2027 |
| **M2. Prueba en móvil** | Jugar el capítulo 1 en un Android real | Se ha rellenado la plantilla del [plan de QA](../2-produccion/04-qa-y-playtesting.md) | [por rellenar] |
| **M3. Prueba cerrada** | De 5 a 10 personas que no conozcan el juego | Informe con fallos y opiniones | [por rellenar] |
| **M4. Revisión lingüística** | Una persona nativa lee el anexo de diálogos | Correcciones aplicadas y voz regrabada | [por rellenar] |
| **M5. Versión 1.0** | Arreglos, licencia y página propia | Etiqueta `v1.0.0` en `main` | [por rellenar] |
| **M6. Tiendas (opcional)** | itch.io, Google Play o Steam | Ficha publicada | [por rellenar] |

M1 y M2 no dependen entre sí. M4 conviene hacerla antes de M5, porque cambiar textos obliga a regrabar voces.

## Presupuesto

### Gasto hasta hoy

No hay ningún gasto registrado. Si lo hubo, apuntarlo aquí:

| Concepto | Importe |
| --- | --- |
| Suscripción a Claude | [por rellenar] |
| Otros | [por rellenar] |

Dibujos, música y efectos son propios. Las letras tienen licencia libre y los modelos de voz usados son de dominio público (CC0): ninguno cuesta dinero.

### Costes de publicar

Tarifas consultadas el 1 de enero de 2027. Conviene mirarlas otra vez antes de pagar.

| Destino | Coste | Fuente |
| --- | --- | --- |
| itch.io | Sin cuota. El reparto de ventas lo eliges tú: 10 % por defecto, y puede ser 0 % | [itch.io](https://itch.io/updates/open-revenue-sharing) |
| Google Play | 25 USD, una sola vez | [Google](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en) |
| Steam | 100 USD por juego, recuperables al llegar a 1.000 USD de ingresos brutos ajustados | [Steam](https://partner.steamgames.com/doc/gettingstarted/appfee?l=english) |
| Dominio propio | [por rellenar] | |
| Revisión por persona nativa | [por rellenar] | |

Google Play y Steam exigen además empaquetar el juego como aplicación, que no está hecho. En Google Play, las cuentas personales nuevas tienen que pasar antes una prueba cerrada con al menos 12 personas durante 14 días seguidos ([requisitos](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en-GB)).

### Trabajo

Si hace falta valorar las horas, por ejemplo para una entrega o una ayuda, esta es la tabla. El total es horas por tarifa.

| Tarea | Horas | Tarifa por hora | Total |
| --- | --- | --- | --- |
| Dirección y diseño | [por rellenar] | [por rellenar] | |
| Programación | [por rellenar] | [por rellenar] | |
| Arte y sonido | [por rellenar] | [por rellenar] | |
| Textos y revisión | [por rellenar] | [por rellenar] | |
| Pruebas | [por rellenar] | [por rellenar] | |

## Riesgos

| Riesgo | Efecto | Qué hacer |
| --- | --- | --- |
| Va lento en móviles modestos | Abandono | M2 cuanto antes. Hay margen para simplificar el ambiente |
| Errores o frases raras en neerlandés | Se aprende mal | M4 |
| La voz sintética suena poco natural | Peor pronunciación | Escucharla en M2 y M3; valorar voces reales |
| El nombre ya está registrado | Cambiarlo tarde sale caro | Comprobar marcas antes de M5. No se ha comprobado |
| Se pierde la partida al borrar datos del navegador | Frustración | Exportar e importar partida, en la hoja de ruta |
