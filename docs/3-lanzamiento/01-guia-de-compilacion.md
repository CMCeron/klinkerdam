# Guía de compilación y publicación (Build Guide)

El juego **no se compila**: los archivos del repositorio son los que se ejecutan. Esta guía explica cómo arrancarlo, probarlo, versionarlo y publicarlo.

## Requisitos para jugar

El juego usa funciones del navegador que limitan la versión mínima. Solo se ha probado en Chromium; el resto se deduce de esas funciones.

| | Mínimo (estimado) | Recomendado (estimado) |
| --- | --- | --- |
| **Navegador** | Chrome o Edge 105, Safari 15.4, Firefox 121 | La última versión |
| **Móvil** | Android o iPhone con uno de esos navegadores | De gama media o superior |
| **Pantalla** | 360 × 560 | 390 × 780 o más |
| **Espacio y descarga** | Unos 21 MB con todas las voces | |
| **Conexión** | Para la primera carga de cada capítulo | |
| **Sonido** | No hace falta | Altavoz o auriculares |

Faltan pruebas en dispositivos reales para confirmar esta tabla. Ver [QA](../2-produccion/04-qa-y-playtesting.md).

## Requisitos para desarrollar

- Git.
- Un editor de texto.
- Python 3, solo para servir la carpeta. Vale cualquier otro servidor de archivos.
- Para las pruebas: Node.js y Playwright.
- Para regrabar voces: Python, Piper y Whisper.

## Arrancarlo

Desde la carpeta donde está `index.html`:

**Windows**

```
py -m http.server 8000
```

**macOS y Linux**

```
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Para pararlo, Ctrl + C.

Con doble clic en `index.html` también se abre, pero **sin las voces grabadas**, porque el navegador no deja leerlas sin servidor.

**Para verlo en el móvil:** con el ordenador y el móvil en la misma wifi, abre en el móvil `http://` seguido de la dirección IP del ordenador y `:8000`. En Windows, `ipconfig` muestra la dirección.

## Ramas: Gitflow

El repositorio sigue [Gitflow](https://www.atlassian.com/es/git/tutorials/comparing-workflows/gitflow-workflow).

| Rama | Para qué | Sale de | Se une a |
| --- | --- | --- | --- |
| `main` | Lo publicado. Cada versión lleva etiqueta | | |
| `develop` | Lo próximo | `main` | |
| `feature/nombre` | Una mejora o un arreglo normal | `develop` | `develop` |
| `release/1.1.0` | Preparar una versión: solo arreglos y textos | `develop` | `main` y `develop` |
| `hotfix/1.0.1` | Arreglo urgente de lo publicado | `main` | `main` y `develop` |

**Una mejora**

```
git switch develop
git pull
git switch -c feature/exportar-partida
# cambios
git add .
git commit -m "Añade exportar e importar partida"
git push -u origin feature/exportar-partida
```

Después se abre una *pull request* hacia `develop`.

**Una versión**

```
git switch -c release/1.0.0 develop
# pruebas y últimos arreglos
git switch main
git merge --no-ff release/1.0.0
git tag -a v1.0.0 -m "Klinkerdam 1.0.0"
git switch develop
git merge --no-ff release/1.0.0
git push origin main develop --tags
```

**Números de versión:** `MAYOR.MENOR.ARREGLO`. Sube el mayor si las partidas guardadas dejan de servir, el menor con contenido nuevo y el arreglo con correcciones. La versión actual es la primera que aparece en `CHANGELOG.md`. Propuesta: reservar la 1.0.0 para cuando se haya probado en un móvil real. Los cambios de cada versión se apuntan en `CHANGELOG.md`.

## Pasar las pruebas

Las pruebas están en `pruebas/` y esperan el juego en el puerto 8125 (se cambia con la variable `PUERTO`). Guardan capturas en `/tmp`, así que en Windows lo más cómodo es usar WSL. La primera vez hay que instalar Playwright; el resto de pruebas se explica en `pruebas/README.md`.

```
npm install --no-save playwright
npx playwright install chromium
python3 -m http.server 8125 &
node pruebas/llega.js
node pruebas/anda3.js
node pruebas/textos.js
node pruebas/capitulos.js
node pruebas/cocina.js
node pruebas/tienda.js
node pruebas/repaso.js
node pruebas/bot.js vivir .85 9
```

`bot.js` acepta `vivir`, `trabajar` o `colegas`, la proporción de aciertos y el capítulo hasta el que juega (9 es hasta el final). Tarda entre dos y tres minutos por enfoque.

## Publicar

1. Terminar la rama `release` y etiquetar `main`.
2. Subir a un alojamiento de archivos estáticos **todo menos** `pruebas/` y `docs/`.
3. Abrir el enlace en un móvil, jugar hasta tener De Tolk y comprobar que se oye.

| Destino | Qué hace falta |
| --- | --- |
| Enlace de claude.ai | Lo que se usa ahora. Se actualiza desde el proyecto |
| GitHub Pages | Activarlo en el repositorio. El repositorio es público, así que entra en el plan gratuito; ver la [documentación](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) |
| itch.io | Un zip con `index.html` en la raíz |
| Google Play o Steam | Empaquetarlo como aplicación. No está hecho |

**Cuidado con las partidas.** Se guardan en el navegador de cada persona y para cada dirección web: si el juego cambia de dirección, se empieza de cero. Dentro de claude.ai hay además una copia en la cuenta.

## Volver atrás

Publicar de nuevo la etiqueta anterior. Si la versión retirada había cambiado el formato de la partida, comprobar antes que la antigua sabe leerlo.

## Problemas frecuentes

| Qué pasa | Por qué | Qué hacer |
| --- | --- | --- |
| No se oye la voz | Abierto con doble clic | Usar el servidor local |
| No suena nada al empezar | El navegador espera un toque | Tocar la pantalla; mirar el volumen y Ajustes |
| No se ven los cambios | Caché | Ctrl + F5 |
| «py» no se reconoce | Falta Python | Instalarlo desde [python.org](https://www.python.org/downloads/) |
| Pantalla sin juego | Un nombre repetido entre archivos, o un archivo nuevo sin añadir a `index.html` | Abrir la consola con F12 y leer el error |
