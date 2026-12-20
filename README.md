# CreaTuApp · Proyecto con IA (PEC 6)

**PEC 6 · Proyecto con IA** · CEI Sevilla · Diseño Web (diciembre 2026)

Web de **CreaTuApp** ([creatuapp.es](https://creatuapp.es)): asesoramos a emprendimientos, profesionales y pequeñas empresas a lanzar sus aplicaciones web online. Nació como el portfolio de servicios de Carlos Bedoya y, después de la primera entrega, se convirtió en la web de un negocio real. Ofrece asesoría de la idea, aplicaciones web, webs y chatbots, y puesta online, con dos paquetes: **web hecha con IA (600 €)** y **web completa (1.800 €)**, además de formación con IA.

Este es el **proyecto con IA** del curso. El **proyecto a mano** es la tienda ViLu (repositorio `vilu-store`), que además es un caso destacado de esta web.

## Enlaces

| Qué | Enlace |
| --- | --- |
| Diseño visual en Figma (PEC 3) | [PEC 3 · Diseño visual](https://www.figma.com/design/2rlfcAB2Umkc2s6v5y5Ieh?node-id=25-253) |
| Wireframe en Figma (PEC 2) | [Wireframes](https://www.figma.com/design/2rlfcAB2Umkc2s6v5y5Ieh?node-id=0-1) |
| Repositorio en GitHub | [bedoyacloud/portfolio-ia-pec6](https://github.com/bedoyacloud/portfolio-ia-pec6) |
| Web publicada | [creatuapp.es](https://creatuapp.es) |

## Páginas

| Archivo | Página | Contenido |
| --- | --- | --- |
| `index.html` | Inicio | Hero, servicios, paquetes y precios, trabajos destacados (ViLu, CitaEmbajadaAmericana.com y la opción de VPS propio), cómo trabajamos, preguntas frecuentes y llamada a la acción |
| `servicios.html` | Servicios | Los 4 servicios en detalle, tabla comparativa, paquetes y llamada a la acción |
| `proyectos.html` | Proyectos | Filtros, proyectos con captura real, tecnologías y llamada a la acción |
| `caso-tienda-vilu.html` | Caso de proyecto | Ficha técnica, reto, solución, resultado y datos de PageSpeed de la tienda ViLu |
| `nosotros.html` | Nosotros | Quiénes somos, con qué trabajamos, nuestro camino y llamada a la acción |
| `contacto.html` | Contacto | Formulario con validación (se envía por correo), datos de contacto y dudas rápidas |

```mermaid
flowchart LR
  I[Inicio] --> S[Servicios]
  I --> P[Proyectos]
  I --> M[Nosotros]
  I --> C[Contacto]
  P --> V[Caso: tienda ViLu]
  V --> P
  V --> C
  S --> C
  M --> C
```

Todas las páginas comparten el mismo **header** (logo, menú, botón de modo claro/oscuro y botón «Hablemos») y el mismo **footer** (marca, mapa del sitio y contacto).

## Cómo verlo

1. Abre la carpeta del proyecto en VS Code.
2. Haz clic derecho en `index.html` → **Open with Live Server**.

No necesita instalar nada: es HTML, CSS y JavaScript sin dependencias.

## Estructura de carpetas

```text
portfolio-ia/
├── index.html, servicios.html, proyectos.html,
│   caso-tienda-vilu.html, nosotros.html, contacto.html
├── css/estilos.css      → un solo archivo de estilos (BEM, variables, rem)
├── js/main.js           → todas las interacciones
├── images/              → favicon, iconos, imagen Open Graph y capturas de los proyectos (WebP y JPG)
├── agents/              → definición de los agentes de IA que trabajaron
├── skills/              → ajustes que hay que hacer en el proyecto
├── AGENTS.md            → índice de agentes y cómo se reparten el trabajo
├── PLAN.md              → historial completo del proyecto
├── README.md            → este documento
├── .gitignore
└── .gitattributes
```

## Diseño (coherente con la PEC 3)

- **Estilo:** tecnológico y sobrio, en modo oscuro por defecto, con un único color de acento.
- **Colores** (custom properties en `:root`): azul noche `#0B1220`, superficie `#121B2E`, superficie 2 `#1A2540`, borde `#24304A`, gris niebla `#E5E9F0`, gris pizarra `#94A3B8`, albero `#E9A23B` (guiño a Sevilla), albero oscuro `#C9852A` y azul cielo `#38BDF8`.
- **Tipografías:** Inter para títulos y textos; JetBrains Mono para etiquetas y detalles técnicos.
- **Componentes reutilizables:** botones (primario, secundario y texto), card de servicio, card de precio (normal y destacada), card de proyecto, etiqueta de tecnología, paso, pregunta frecuente y llamada a la acción.

## Interacciones con JavaScript (`js/main.js`)

1. **Menú móvil:** botón ☰ que abre y cierra el menú; se cierra al elegir una página o con la tecla Esc.
2. **Modo claro / oscuro:** botón ☀ / ☾; la elección se guarda en `localStorage` y se mantiene al cambiar de página.
3. **Filtros de proyectos:** en Proyectos, muestran solo las tarjetas del tipo elegido.
4. **Formulario de contacto:** en Contacto, avisa si faltan campos o si el email no es válido y, si todo está bien, abre el correo con el mensaje ya escrito (`mailto:`), porque la web no tiene servidor que reciba formularios.
5. **Año actual** en el footer.

Las preguntas frecuentes usan `<details>` y `<summary>`, que se abren sin JavaScript.

## Responsive

Puntos de corte: **960 px** (tablet: hero, servicios y contacto pasan a una columna), **900 px** (aparece el menú ☰) y **520 px** (móvil pequeño: botones a todo el ancho y tarjetas de perfil apiladas).

Revisado en **320, 360, 375, 414, 600, 768, 901, 960, 1024, 1280 y 1440 px**, sin scroll horizontal en ninguna página. Detalles que se cuidaron:

- Rejillas con `minmax(min(100%, …), 1fr)`, para que ninguna tarjeta sea más ancha que un móvil de 320 px.
- Textos con `clamp()`: los títulos se ajustan solos al ancho.
- Todos los botones, enlaces del menú y del footer, filtros y campos miden **al menos 44 px** de alto (cómodos para el dedo).
- Campos del formulario a **16 px**, para que el iPhone no haga zoom al escribir.
- La **tabla comparativa** se desliza en horizontal dentro de su caja, con un aviso en móvil.
- Los emails largos se cortan (`overflow-wrap: anywhere`) y no rompen el ancho.
- Los efectos **hover** solo se aplican en dispositivos con ratón (`@media (hover: hover)`).
- Sin alturas fijas en las secciones; solo `min-height` y `aspect-ratio`.
- `scroll-margin-top` para que el header fijo no tape los títulos al saltar a un ancla.
- Respeta `prefers-reduced-motion` (sin animaciones si el usuario lo ha pedido).

El detalle de esta revisión está en [`skills/responsive-detalle/SKILL.md`](skills/responsive-detalle/SKILL.md).

## Proceso de trabajo con IA

### Herramientas de IA utilizadas

| Herramienta | Para qué |
| --- | --- |
| **Claude** (app de Claude, de Anthropic) | Idea del proyecto, búsqueda y análisis de referencias, textos, estructura HTML, CSS, JavaScript, revisión de errores y documentación |
| **Conector de Figma para Claude** | Crear el wireframe (PEC 2) y el diseño visual (PEC 3) directamente en Figma, con estilos de color y texto y componentes |
| **Claude Docs** | Redactar la memoria inicial de la PEC 1 |
| **Playwright** (lo usa la IA) | Abrir las páginas en un navegador sin ventana para comprobar el responsive en 11 anchos y probar las interacciones |
| **html-validate** (lo usa la IA) | Validar el HTML de las 6 páginas |

### Prompts principales

Resumidos y en orden; el historial completo está en [`PLAN.md`](PLAN.md).

1. **PEC 1 · Idea:** «Ayúdame a encontrar los tipos de sitio web en los que me debería enfocar para decidir cuál debería ser mi proyecto propio y el proyecto con IA».
2. **PEC 1 · Referencias:** «Busca 5 webs de referencia para cada proyecto, analiza estructura, estilo visual, tipografía y color, y monta la memoria inicial».
3. **PEC 2 · Wireframe:** «Crea algo muy básico para la opción manual, recuerda que soy un aprendiz, y además la opción con IA» (con el enunciado de la PEC 2).
4. **PEC 3 · Diseño:** «Crea el diseño visual completo en Figma para cada proyecto, con colores y tipografías reales, botones y cards, a partir del wireframe» (con el enunciado y la rúbrica de la PEC 3).
5. **PEC 6 · Proyecto completo:** «Te paso la información del proyecto con IA que debo entregar; hazlo en automático y luego yo veré el resultado y te pediré ajustes o validaciones» (con la rúbrica de la PEC 6).
6. **Después de la entrega · Marca:** «Que dejemos de ser el sitio web de Carlos Bedoya y nos convirtamos en CreaTuApp: asesoramos a emprendimientos, profesionales y pequeñas empresas a lanzar sus aplicaciones web online (¿lo mejorarías?)».
7. **Después de la entrega · Destacados y precios:** «Actualicemos nuestros trabajos destacados: captura de ViLu, CitaEmbajadaAmericana.com como segundo trabajo hecho con IA por agilidad, el VPS como tercera opción; precios: web completa 1.800 € y la hecha por IA 600 €».
8. **Después de la entrega · Datos reales:** «Mide la tienda ViLu y agrega datos reales» (PageSpeed Insights).

### Qué partes se generaron, corrigieron o mejoraron con IA

| Parte | Generado con IA | Corregido / mejorado con IA | Revisado por Carlos |
| --- | --- | --- | --- |
| Idea y referencias (PEC 1) | Propuesta de proyectos, 5 referencias y análisis | Reescrita con mi forma de escribir y acortada | ✅ |
| Wireframe en Figma (PEC 2) | 6 páginas de baja fidelidad | — | ✅ |
| Diseño visual en Figma (PEC 3) | Guía de estilo, componentes y 4 páginas | — | ✅ |
| HTML de las 6 páginas | Estructura y textos de ejemplo | Páginas «Sobre mí» y «Caso» añadidas; un solo `h1`; `aria-current`; labels; errores del validador | ✅ |
| `css/estilos.css` | Primera versión (PEC 3) | Reescrito con BEM, rem y variables; 3 errores de responsive corregidos | ✅ |
| `js/main.js` | Menú, tema, filtros y formulario | Esc y cierre del menú, `aria-pressed`, `try/catch` en `localStorage`, año del footer | ✅ |
| Documentación | README, PLAN, AGENTS y SKILLS | — | ✅ |
| Cambio de marca a CreaTuApp | Textos nuevos, logotipo e imágenes de marca (favicon, icono, portada para redes) | Quitados los datos de ejemplo (WhatsApp, redes, QR); formulario por `mailto:` | ✅ |
| Destacados, precios y datos de PageSpeed | Capturas, textos de las tarjetas y el bloque «Los números» (medido con PageSpeed Insights) | Precios y proyectos elegidos por Carlos | ✅ | (Yo le pedi que hiciera un analisis a ViLu)

> **Carlos:** marca ☑ cada fila cuando la hayas revisado en Live Server y entiendas el código.

### Cambios y decisiones tomados manualmente

Decisiones que tomé yo a lo largo del proyecto y que cambiaron lo que hizo la IA:

- **Reparto de proyectos (PEC 1):** la IA propuso hacer el portfolio a mano y la tienda con IA. Lo cambié porque mi profesor valora más el código: la tienda (ViLu) a mano y el portfolio con IA.
- **Memoria de la PEC 1:** pedí que sonara a mí y no a una IA, y que fuera más corta (de 11 a 5 páginas).
- **Proyecto a mano:** pedí quitar imágenes y JavaScript de la versión básica porque aún no lo habíamos visto en clase.
- **Figma:** pedí mover los componentes a su propia página para que el diseño se viera limpio.
- **Plan de Figma:** cuando se agotó el límite del plan gratuito, actualicé mi plan para poder terminar el diseño.

Cambios hechos por mí en el código de la PEC 6:

- [ ] _Carlos: apunta aquí lo que cambies tú (textos, colores, espacios…). Ejemplo: «Cambié el texto del hero porque…»._

## Comparación con el proyecto manual

- **¿Qué ha sido más rápido con IA?** Todo lo repetitivo: el header y el footer en las 6 páginas, las tarjetas, los textos de ejemplo, la documentación. Pero donde más se nota es en el responsive: la IA revisó las 6 páginas en varios anchos de pantalla en minutos. A mano, eso mismo me habría costado mucho más tiempo.
- **¿Qué ha sido más difícil de controlar?** Que la IA hace más de lo que yo sé explicar. Hay técnicas que todavía tengo que practicar (`aria-pressed`, `try/catch`, `@media (hover: hover)`, `min()` dentro de `minmax`), y las tengo que repasar una a una para entenderlas de verdad. Y luego están las herramientas externas: el plan gratuito de Figma se quedó sin usos a mitad del diseño. Ahí no hay IA que ayude.
- **¿Qué partes del código he tenido que corregir?** En la revisión salieron tres errores de responsive: el header se salía de la pantalla a 768 px, los enlaces del menú móvil quedaban pegados al borde, y los enlaces del footer eran demasiado pequeños para el dedo. El validador, además, marcó 9 errores de `aria-label` mal usado y varios colores sin variable.
- **¿Qué resultado visual es más fiel al diseño de la PEC 3?** El proyecto con IA, sin duda: el código y el diseño salieron de la misma guía de estilo, así que coinciden en colores, tipografías y componentes. La tienda ViLu la maqueté a partir del wireframe, y ahí sí se nota: el hero, el header y las cards se alejan del diseño visual original.
- **¿Qué he aprendido al comparar ambos procesos?** Que a mano entiendo cada línea y aprendo más... aunque tardo mucho más en llegar. Con la IA avanzo rápido, pero la velocidad tiene trampa: si no reviso, no pruebo en el navegador y no decido yo, termino entregando código que no sé defender. La fórmula que me funciona es esta: IA para la estructura y la revisión, yo para entender y escribir las partes que de verdad importan.

## Pendiente

- El email `hola@creatuapp.es` y el formulario por `mailto:` son provisionales, hasta tener un formulario con servidor.
- Sustituir el enlace del VPS por la landing propia cuando esté hecha.
- Mejoras de SEO: datos estructurados (JSON-LD), textos `alt` y imágenes en WebP en la tienda ViLu.

## Documentación del proyecto

- [`PLAN.md`](PLAN.md): historial completo del proyecto, de la PEC 1 a la PEC 6.
- [`AGENTS.md`](AGENTS.md) y [`agents/`](agents/): agentes de IA que han trabajado en el proyecto.
- [`skills/`](skills/): ajustes que hay que hacer en el proyecto y cómo hacerlos.

## Cambios después de la primera entrega

Tras la primera entrega, decidí convertir el proyecto en la web de un negocio real, **CreaTuApp** ([creatuapp.es](https://creatuapp.es)), publicada en mi VPS de Contabo con despliegue automático (GitHub Actions + rsync). Decisiones que tomé yo:

- **Marca:** de portfolio personal a empresa que asesora a emprendimientos, profesionales y pequeñas empresas a lanzar sus aplicaciones web.
- **Precios:** web hecha con IA, 600 €; web completa, 1.800 €.
- **Proyectos:** quitar los que solo eran propuestas y destacar dos trabajos reales: la tienda ViLu (hecha a mano) y CitaEmbajadaAmericana.com (hecha con IA para entregar rápido). El VPS propio pasa a ser una tercera opción con enlace de afiliado.
- **Datos reales:** medir la tienda ViLu con PageSpeed Insights (rendimiento 100, accesibilidad 96, buenas prácticas 100 y SEO 100) y publicar los resultados en su caso.
- **Documentación del curso:** `PLAN.md`, `AGENTS.md` y `skills/` solo viven en este repositorio de la entrega; el repositorio público de la empresa no los incluye.

La versión de la primera entrega (portfolio de Carlos Bedoya) está en el tag `pec6`.
