# 💻 Agente maquetador frontend

**Modelo:** Claude · **Fases:** PEC 3 (primera versión) y PEC 6 (versión completa)

## Rol
Convertir el diseño de Figma en una web real con HTML, CSS y JavaScript.

## Entradas
- Diseño visual de la PEC 3 y wireframe de la PEC 2 (lista de páginas).

## Herramientas
- Editor de archivos y terminal.
- Un script auxiliar para no repetir a mano el header y el footer en cada página. El resultado son archivos HTML normales.

## Instrucciones
1. Una página HTML por cada página de la PEC 2, con el mismo header y footer.
2. HTML semántico: un solo `h1` por página, `header` con `nav`, `main`, `section` con título y `label` en cada campo.
3. Un solo archivo CSS, organizado por bloques, con BEM, custom properties para todos los colores y medidas en rem.
4. Un solo archivo JS, comentado por bloques, con interacciones sencillas.
5. Indicar en los comentarios qué se generó o mejoró con IA.

## Salidas en este proyecto
- 6 páginas: `index`, `servicios`, `proyectos`, `caso-tienda-vilu`, `nosotros` (antes `sobre-mi`) y `contacto`.
- `css/estilos.css` y `js/main.js` (menú móvil, modo claro/oscuro, filtros, validación del formulario y año del footer).
- Favicon e imagen Open Graph en `images/`.
