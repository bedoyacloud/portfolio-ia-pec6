---
name: responsive-detalle
description: Revisar y corregir los fallos típicos del responsive en las 6 páginas. Usar después de cualquier cambio de HTML o CSS.
---

# Responsive a detalle

## Cuándo usarla
- Después de añadir o cambiar una sección, una tarjeta o el header.
- Antes de cada entrega.

## Anchos que hay que probar
320 · 360 · 375 · 414 · 600 · 768 · 901 · 960 · 1024 · 1280 · 1440 px.

En el navegador: **F12 → icono de móvil (Toggle device toolbar)** → escribir el ancho.

## Checklist (fallos que más se repiten)
- [ ] **Scroll horizontal:** al deslizar a los lados no se mueve la página. Si se mueve, buscar el elemento que sobresale.
- [ ] **Rejillas:** usar `repeat(auto-fit, minmax(min(100%, 15rem), 1fr))`. El `min(100%, …)` evita tarjetas más anchas que un móvil de 320 px.
- [ ] **Header:** el logo, el menú y los botones caben en una fila. Si no, el menú ☰ tiene que aparecer antes (aquí, a 900 px).
- [ ] **Menú móvil:** se abre, los enlaces no tocan el borde, se cierra al elegir una página y con Esc.
- [ ] **Zonas táctiles:** botones, enlaces del menú y del footer, filtros y campos miden al menos **44 px** de alto (`--tactil-minimo`).
- [ ] **Textos:** los títulos usan `clamp()` y no se cortan; los emails largos llevan `overflow-wrap: anywhere`.
- [ ] **Formularios:** campos con `font-size: 1rem` (16 px) para que el iPhone no haga zoom.
- [ ] **Tablas:** dentro de `.table-wrap` (`overflow-x: auto`), con un aviso en móvil.
- [ ] **Alturas:** nada de `height` fijo en secciones o tarjetas; usar `min-height` o `aspect-ratio`.
- [ ] **Imágenes:** `max-width: 100%` y `height: auto`.
- [ ] **Hover:** solo dentro de `@media (hover: hover)`, para que no se quede «pegado» en el móvil.
- [ ] **Anclas:** `scroll-margin-top` para que el header fijo no tape el título.
- [ ] **Movimiento reducido:** `@media (prefers-reduced-motion: reduce)` quita transiciones.

## Puntos de corte del proyecto
| Ancho | Qué cambia |
| --- | --- |
| ≤ 960 px | Hero, servicios, contacto, caso y «Sobre mí» a una columna; footer a dos columnas |
| ≤ 900 px | Aparece el botón ☰ y el menú se despliega debajo del header; se oculta «Hablemos» del header |
| ≤ 520 px | Perfiles apilados, botones del hero y de la llamada a la acción a todo el ancho, footer a una columna |

## Revisión automática (la usó la IA)
Con Playwright se abre cada página en cada ancho y se comprueba:
- que `document.documentElement.scrollWidth` no es mayor que el ancho de la ventana;
- que ningún elemento se sale por la derecha;
- la altura de cada elemento táctil.

## Estado (19 dic)
✅ Sin scroll horizontal ni elementos fuera de pantalla en ninguno de los 11 anchos. Corregidos: header a 768 px, menú pegado al borde y enlaces del footer de 36 px.
