# PLAN · Historial del proyecto con IA

Registro de todo el proyecto, de la idea a la entrega: qué se pidió, qué hizo la IA, qué decidió Carlos y qué quedó. Las fechas son de 2026.

**Leyenda:** 🧑 decisión de Carlos · 🤖 trabajo de la IA · 🐞 error encontrado y corregido · 📦 entrega

---

## Fase 0 · Contexto

- **Curso:** Diseño Web, CEI Sevilla (octubre 2026).
- **Encargo general:** dos versiones del proyecto final, una **a mano** y otra **con IA**, que avanzan juntas por PEC.
- **Herramienta principal:** Claude (app de Claude), con conectores de Figma y Claude Docs.

## Fase 1 · PEC 1 · Idea y referencias (16–18 oct)

**16 oct**
- 🧑 Carlos comparte el enunciado de la PEC 1 y sus ideas: un portfolio para demostrar que crea webs, aplicaciones, chatbots e infraestructura en VPS (Contabo); modernizar la web de los autobuses urbanos de Dos Hermanas con ubicación en tiempo real; demos de webs con IA a 300 € y 500 €; y una web que explique las APIs.
- 🤖 La IA recomienda centrarse en el **portfolio personal** y deja los autobuses y las APIs como casos futuros dentro del portfolio.

**17 oct**
- 🧑 Carlos explica que el profesor valora más el código.
- 🤖 La IA ajusta la recomendación: el portfolio encaja con el servicio de «webs con IA» → **portfolio con IA**.
- 🧑 Carlos acepta.
- 🤖 La IA abre las 10 webs de referencia en el navegador y saca sus tipografías y colores reales del código de cada página.
  - Portfolio: Brittany Chiang, Josh W. Comeau, midu.dev, Lee Robinson y Adham Dannaway.
- 🤖 Redacta la memoria inicial en Claude Docs y la exporta a PDF, junto con un PDF con las URL.
- 🤖 Decisiones de diseño del portfolio: modo oscuro, acento **albero** `#E9A23B` (guiño a Sevilla), Inter + JetBrains Mono y una portada con dos perfiles («webs y apps» / «backend e infraestructura»), inspirada en Adham Dannaway.

**18 oct**
- 🧑 Pide validarla contra el enunciado → 🤖 falta el análisis de «páginas» de cada web.
- 🧑 Pide que sea corta → 🤖 se añaden las páginas de cada referencia y se reduce de 11 a 5 páginas.
- 📦 Entrega PEC 1: `Memoria_inicial_proyecto_final.pdf`.

## Fase 2 · PEC 2 · Wireframes (25 oct)

- 🤖 **Proyecto con IA:** con el conector de Figma, la IA crea el archivo «PEC 2 · Wireframe portfolio (proyecto con IA)», con 6 páginas en baja fidelidad: Inicio, Servicios, Proyectos, Caso de proyecto, Sobre mí y Contacto. El header y el footer son componentes.

## Fase 3 · PEC 3 · Diseño visual (30 oct)

- 🤖 **Proyecto con IA:** página «PEC 3 · Diseño visual» en Figma.
  - Guía de estilo: 9 estilos de color, 11 estilos de texto y sistema de botones.
  - Componentes: card de servicio, card de precio, card de proyecto, tag, paso, FAQ, header con 4 variantes y footer.
  - 4 páginas: Inicio, Servicios, Proyectos y Contacto.
- 🤖 Código del portfolio en HTML, CSS y JS (`portfolio-ia.zip`): 4 páginas, modo claro/oscuro, filtros y formulario.
- 🐞 El plan gratuito de Figma se queda sin usos a mitad del trabajo → 🧑 Carlos actualiza su plan y la IA termina los diseños.
- 📦 Entrega PEC 3: Figma y código del proyecto con IA.

## Fase 4 · PEC 6 · Proyecto completo con IA (19 dic)

**Encargo:** web completa y navegable, coherente con la PEC 3, con JavaScript, responsive a detalle, Git (`.gitignore` y `.gitattributes`), historial (este archivo), agentes, skills y README. Carlos pide que la IA lo haga en automático y revisarlo después.

| Paso | Qué se hizo | Commit |
| --- | --- | --- |
| 1 | 🤖 Se descomprime `portfolio-ia.zip`, se inicia Git y se añaden `.gitignore` y `.gitattributes` | `chore: estructura inicial…` |
| 2 | 🤖 Se añaden las páginas de la PEC 2 que faltaban («Sobre mí» y «Caso de proyecto»), el CSS se reescribe con BEM, rem y variables, se mejora el HTML semántico y la accesibilidad del JS, y se añaden favicon y Open Graph | `feat: páginas de la PEC 2…` |
| 3 | 🤖 Revisión responsive en 11 anchos con Playwright. 🐞 Tres errores: header desbordado a 768 px, menú móvil pegado al borde y enlaces del footer de 36 px | `fix(responsive): …` |
| 4 | 🤖 Validación con html-validate. 🐞 9 errores de `aria-label` en listas | `fix(html): …` |
| 5 | 🤖 Los últimos colores escritos a mano pasan a variables | `refactor(css): …` |
| 6 | 🤖 Documentación: README, PLAN, AGENTS y SKILLS | `docs: …` |

**Comprobaciones finales (19 dic):**
- 6 páginas, 1 `h1` en cada una, HTML sin errores en html-validate.
- Sin scroll horizontal en 320–1440 px; zonas táctiles de al menos 44 px en móvil.
- Probado en navegador: menú (abrir, Esc, cerrar), tema (se recuerda entre páginas), filtros y formulario (vacío y correcto).
- 0 `!important`; todos los colores en custom properties.

## Fase 5 · Después de la entrega (20 dic)

| Qué | Quién |
| --- | --- |
| Se decide convertir el proyecto en la web de un negocio real, CreaTuApp, y publicarla en creatuapp.es | 🧑 |
| Cambio de marca y textos, nuevos precios (600 € y 1.800 €), destacados con capturas reales (tiendas-vilu.creatuapp.es, CitaEmbajadaAmericana.com y VPS propio como tercera opción) y medición con PageSpeed | 🤖 con indicaciones de Carlos |
| Se quita el proyecto «Autobuses Dos Hermanas» de todas las páginas |
| Despliegue en el VPS de Contabo con GitHub Actions | 🧑 con Claude Code |
| La documentación del curso se separa del repositorio público | 🤖 por decisión de Carlos |

## Próximos pasos

- [ ] 🧑 Revisar el resultado en Live Server y marcar en el README lo revisado.
- [ ] 🧑 Apuntar en el README los cambios que haga a mano.
- [ ] 🧑 Crear el repositorio en GitHub, hacer `git push` y poner el enlace en el README.
- [ ] Datos reales: WhatsApp, email, LinkedIn, GitHub, foto y QR (ver `skills/contenido-real/SKILL.md`).
- [ ] Capturas reales de los proyectos.

---

> Para añadir una entrada: fecha, quién (🧑/🤖), qué se pidió, qué se hizo y el commit si lo hay.
