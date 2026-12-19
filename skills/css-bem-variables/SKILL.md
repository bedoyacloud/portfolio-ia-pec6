---
name: css-bem-variables
description: Mantener el CSS ordenado con BEM, custom properties y rem. Usar al añadir o cambiar estilos.
---

# CSS con BEM, variables y rem

## Cuándo usarla
Siempre que se añadan estilos nuevos a `css/estilos.css`.

## Reglas
1. **Un solo archivo**, `css/estilos.css`, ordenado por los bloques del índice del principio.
2. **BEM:** `bloque__elemento--modificador`. Ejemplos del proyecto: `.price-card`, `.price-card__amount`, `.price-card--featured`, `.nav__link--active`.
3. **Colores solo con variables** de `:root` (`var(--color-acento)`); nunca un `#hex` suelto fuera de `:root`.
4. **Medidas en rem** (16 px = 1rem); los `@media` en px.
5. **Sin `!important`** y sin selectores con `#id`, para que la especificidad sea baja.
6. **Modo claro:** si se añade un color nuevo, darle también su valor en `:root[data-tema="claro"]` si hace falta.

## Comprobaciones rápidas
- Buscar `!important` → 0 resultados.
- Buscar `#` y `rgb(` fuera de `:root` → 0 resultados.
- Especificidad: https://jonassebastianohlsson.com/specificity-graph/

## Estado (19 dic)
✅ 0 `!important`, todos los colores en variables y medidas en rem.
