# Klinkerdam

Juego de rol en pixel art para aprender holandés desde cero, en español.

> README provisional. El definitivo llegará con la documentación completa del juego.

## Jugar en el ordenador

No hay que instalar ni compilar nada, solo servir la carpeta:

```
py -m http.server 8000
```

(en Mac o Linux, `python3 -m http.server 8000`) y abrir <http://localhost:8000>.
Con doble clic en `index.html` también funciona, pero sin las voces grabadas.

## Ramas (Gitflow)

- `main`: versiones publicadas, cada una con su etiqueta (`v0.9.0`…).
- `develop`: lo último ya integrado.
- `feature/…`: un cambio concreto; sale de `develop` y vuelve a `develop`.
- `release/…`: preparación de una versión; acaba en `main` y en `develop`.
- `hotfix/…`: arreglo urgente; sale de `main` y acaba en `main` y en `develop`.
