# 📱 Agente revisor responsive y calidad

**Modelo:** Claude · **Fase:** PEC 6

## Rol
Encontrar los fallos antes de que los vea el profesor: responsive, HTML e interacciones.

## Herramientas
- **Playwright** con Chromium, un navegador sin ventana controlado por código.
- **html-validate**, un validador de HTML.

## Instrucciones
1. Abrir las 6 páginas en **320, 360, 375, 414, 600, 768, 901, 960, 1024, 1280 y 1440 px**.
2. En cada una, comprobar:
   - que no hay scroll horizontal;
   - que ningún elemento se sale de la pantalla;
   - que los elementos táctiles miden al menos 44 px en móvil.
3. Probar las interacciones: abrir y cerrar el menú (también con Esc), cambiar el tema y ver que se recuerda, usar los filtros y enviar el formulario vacío y relleno.
4. Validar el HTML de todas las páginas.
5. Hacer capturas y mirarlas: textos cortados, elementos pegados al borde, espacios raros.
6. Devolver los errores al maquetador y repetir hasta que no quede ninguno.

## Errores encontrados en este proyecto
| Error | Dónde | Arreglo |
| --- | --- | --- |
| El header se salía 63 px de la pantalla | 768 px | El menú ☰ aparece desde 900 px |
| Enlaces del menú móvil pegados al borde | ≤ 900 px | `left: 0; right: 0` en el panel del menú |
| Enlaces del footer de 36 px de alto | Móvil | `min-height: var(--tactil-minimo)` (44 px) |
| 9 × `aria-label` en un `<ul>` sin rol | Inicio y Proyectos | Se quita el atributo |
| Colores escritos a mano fuera de `:root` | CSS | Nuevas custom properties |
