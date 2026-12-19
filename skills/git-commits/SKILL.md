---
name: git-commits
description: Trabajar el proyecto con Git y subirlo a GitHub. Usar al terminar cada cambio.
---

# Git y GitHub

## Archivos de configuración
- **`.gitignore`:** archivos que Git no debe subir (`.DS_Store`, `node_modules/`, `.vscode/`, zips, `.env`).
- **`.gitattributes`:** guarda los saltos de línea como LF (así no hay diferencias entre Mac y Windows) y marca las imágenes como binarias.

## Cómo hacer un commit
```bash
git status                  # ver qué ha cambiado
git add .                   # preparar los cambios
git commit -m "fix: el menú se cierra con Esc"
```

Tipos de mensaje: `feat` (algo nuevo), `fix` (arreglo), `refactor` (reorganizar sin cambiar lo que se ve), `docs` (documentación), `chore` (configuración).

## Subir a GitHub por primera vez (pendiente)
1. En github.com → **New repository** → nombre `portfolio-ia`, **sin** README, `.gitignore` ni licencia (ya los tenemos).
2. En la terminal, dentro de la carpeta del proyecto:
   ```bash
   git remote add origin https://github.com/TU-USUARIO/portfolio-ia.git
   git push -u origin main
   ```
3. Copiar el enlace del repositorio en el README («Enlaces»).

## Estado (19 dic)
🟡 Repositorio local con 6 commits. Falta crear el repositorio en GitHub y hacer `git push`.
