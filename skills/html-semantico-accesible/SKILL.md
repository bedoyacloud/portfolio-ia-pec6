---
name: html-semantico-accesible
description: Revisar que el HTML sea correcto, semántico y accesible. Usar al crear o cambiar una página.
---

# HTML semántico y accesible

## Cuándo usarla
Al crear una página nueva o cambiar la estructura de una existente.

## Checklist
- [ ] Un solo `<h1>` por página y títulos sin saltos de nivel (`h1` → `h2` → `h3`).
- [ ] `<header>` con `<nav>`, contenido en `<main id="contenido">` y `<footer>`.
- [ ] Cada `<section>` lleva un título (`aria-labelledby`) o un `aria-label`.
- [ ] Enlace **«Saltar al contenido»** al principio del `<body>`.
- [ ] La página actual del menú lleva `aria-current="page"`.
- [ ] Cada campo del formulario tiene su `<label for="…">`.
- [ ] Botones que hacen algo → `<button type="button">`; enlaces que llevan a otra página → `<a>`. Nunca uno dentro del otro.
- [ ] Botones solo con icono (☰, ☀) con `aria-label`; el del menú, además, con `aria-expanded`.
- [ ] Imágenes con `alt`, `width`, `height` y `loading="lazy"`. Las «capturas» de degradado llevan `role="img"` y `aria-label`.
- [ ] `<meta name="description">`, Open Graph y favicon en todas las páginas.
- [ ] `aria-label` solo en elementos que lo admiten (no en un `<ul>` sin rol).

## Cómo validarlo
- Validador de la W3C: https://validator.w3.org/ (subir el archivo o pegar el código).
- La IA usó `html-validate` con la configuración recomendada.

## Estado (19 dic)
✅ Las 6 páginas validan sin errores; 9 errores de `aria-label` corregidos.
