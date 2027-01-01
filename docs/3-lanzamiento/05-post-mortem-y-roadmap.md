# Post-mortem y hoja de ruta

## Post-mortem del desarrollo

Balance a 1 de enero de 2027, **antes de publicar**. Se basa en lo que pasó de verdad.

### Lo que se hizo

En seis días, del 27 de diciembre al 1 de enero, el proyecto pasó de una captura de referencia a un juego completo: 7 capítulos, 4 pueblos, 340 palabras, 13 rivales y voz en casi todo.

### Lo que salió bien

- **Documentos antes que código.** Contenido, diseño y flujo se aprobaron antes de construir el juego entero.
- **Maquetas para decidir.** Ver los personajes a 16 × 16 y a 16 × 32 resolvió en minutos la elección de estilo.
- **Un robot que juega.** Completar la historia sola, en menos de dos minutos, permite cambiar cosas sin miedo.
- **Sin dependencias.** Nada que instalar y nada que se quede obsoleto.
- **Jugar con ojos críticos.** Repasar el juego como si fuera de otra persona, con nota y lista de fallos, llevó a cambiar los exámenes por juegos propios en cada capítulo.
- **La historia une todo.** Ocultar los nombres, el traductor y el final cuentan lo mismo.

### Lo que salió mal

| Qué pasó | Por qué | Lección |
| --- | --- | --- |
| Hubo que reescribir los diálogos | Sonaban a libro de texto y mezclaban idiomas | Leer los textos en voz alta y pedir opinión con el primer capítulo |
| «Escuchar» no funcionaba en el móvil | Se confió en la voz del sistema, que allí no existía | Probar en el dispositivo real desde el primer día |
| Los pies se movían unas 20 veces por segundo | La animación dependía del tiempo, no de la distancia | Mirar el juego en movimiento, no solo capturas |
| Muebles desproporcionados | No había una regla de escala al empezar | Fijar la medida del personaje antes de dibujar |
| Los capítulos 2 a 6 repetían los mismos diez pasos, con muchas preguntas de test | Se construyeron con una plantilla | Partir de una situación y de lo que se hace en ella |
| La cocina y las tiendas eran listas de botones | Se hizo primero lo que funcionaba | Lo que se repite mucho merece verse y tocarse |
| El mundo parecía quieto | El ambiente se dejó para el final | Incluir algo de vida desde la primera versión |
| Aún no se sabe cómo va en un móvil real | Las pruebas son automáticas, en un servidor | Es lo primero que queda por hacer |

### Después de publicar

Sin datos todavía: no hay descargas ni opiniones de fuera.

## Hoja de ruta

Propuesta ordenada por prioridad. Sin fechas comprometidas.

### Hecho en la 0.11.0

- Juegos propios en los siete capítulos, en lugar de exámenes.
- Cocina con minijuegos y seis tiendas vistas de cerca.
- Repaso entre capítulos y globos en las palabras que se olvidan.
- Interiores anchos para ordenador.
- Muebles para la casa, en los que gastar monedas.

### Antes de la 1.0

1. Jugar en un móvil real y arreglar lo que salga.
2. Que una persona nativa revise textos y voz.
3. Prueba con 5 a 10 personas.
4. Comprobar que el nombre está libre.
5. Arreglar la prueba pendiente (P-02).
6. Volver a grabar las escenas de cocina y tienda del tráiler.

### 1.1: más cómodo

- Exportar e importar la partida.
- Instalar en el móvil y jugar sin conexión.
- Volumen de voz y música por separado.
- Menos detalle visual en móviles lentos.
- Tecla para abrir el menú.

### 1.2: más que aprender

- Preguntas de hablar, con el micrófono.
- Encargos opcionales después del final.
- Estadísticas de lo aprendido.

### 2.0: más mundo

- Un quinto pueblo y un nivel más alto de neerlandés.
- Explicaciones en otros idiomas. El código ya está preparado: ver [TDD](../2-produccion/01-tdd.md#idiomas).
- Aplicación para Google Play o Steam.

### Descartado por ahora

**Multijugador.** Obligaría a tener servidores, cuentas y moderación, y el juego no lo necesita.
