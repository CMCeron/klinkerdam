# Post-mortem y hoja de ruta

## Post-mortem del desarrollo

Balance a 1 de enero de 2027, **antes de publicar**. Se basa en lo que pasó de verdad.

### Lo que se hizo

En seis días, del 27 de diciembre al 1 de enero, el proyecto pasó de una captura de referencia a un juego completo: 7 capítulos, 4 pueblos, 340 palabras, 13 rivales y voz en casi todo.

Lo último en entrar fueron los juegos propios de cada capítulo, la cocina y las tiendas vistas de cerca, y los avisos de las palabras que se olvidan.

### Lo que salió bien

- **Documentos antes que código.** Contenido, diseño y flujo se aprobaron antes de construir el juego entero.
- **Maquetas para decidir.** Ver los personajes a 16 × 16 y a 16 × 32 resolvió en minutos la elección de estilo.
- **Un robot que juega.** Completar la historia sola, en menos de dos minutos, permite cambiar cosas sin miedo.
- **Sin dependencias.** Nada que instalar y nada que se quede obsoleto.
- **Aprender haciendo.** Los capítulos repetían los mismos diez pasos. Ahora cada uno tiene sus juegos, y la historia y las palabras no han cambiado.
- **La historia une todo.** Ocultar los nombres, el traductor y el final cuentan lo mismo.

### Lo que salió mal

| Qué pasó | Por qué | Lección |
| --- | --- | --- |
| Hubo que reescribir los diálogos | Sonaban a libro de texto y mezclaban idiomas | Leer los textos en voz alta y pedir opinión con el primer capítulo |
| «Escuchar» no funcionaba en el móvil | Se confió en la voz del sistema, que allí no existía | Probar en el dispositivo real desde el primer día |
| Los pies se movían unas 20 veces por segundo | La animación dependía del tiempo, no de la distancia | Mirar el juego en movimiento, no solo capturas |
| Muebles desproporcionados | No había una regla de escala al empezar | Fijar la medida del personaje antes de dibujar |
| El mundo parecía quieto | El ambiente se dejó para el final | Incluir algo de vida desde la primera versión |
| Aún no se sabe cómo va en un móvil real | Las pruebas son automáticas, en un servidor | Es lo primero que queda por hacer |

### Después de publicar

Sin datos todavía: no hay descargas ni opiniones de fuera.

## Hoja de ruta

Propuesta ordenada por prioridad. Sin fechas comprometidas.

### Antes de la 1.0

1. Jugar en un móvil real y arreglar lo que salga.
2. Que una persona nativa revise textos y voz.
3. Prueba con 5 a 10 personas.
4. Comprobar que el nombre está libre.
5. Arreglar las dos pruebas pendientes (P-01 y P-02).

### 1.1: más cómodo

- Exportar e importar la partida.
- Instalar en el móvil y jugar sin conexión.
- Volumen de voz y música por separado.
- Menos detalle visual en móviles lentos.
- Tecla para abrir el menú.

### 1.2: más que aprender

- Preguntas de hablar, con el micrófono.
- Encargos nuevos para vecinos con poco papel.
- Más cosas en las que gastar monedas al final.
- Estadísticas de lo aprendido.

### 2.0: más mundo

- Un quinto pueblo y un nivel más alto de neerlandés.
- Explicaciones en otros idiomas. El código ya está preparado: ver [TDD](../2-produccion/01-tdd.md#idiomas).
- Aplicación para Google Play o Steam.

### Descartado por ahora

**Multijugador.** Obligaría a tener servidores, cuentas y moderación, y el juego no lo necesita.
