# AGENTS · Agentes que han trabajado en el proyecto

Este proyecto se hizo con **Claude** (app de Claude, de Anthropic). La IA trabajó en distintos **roles** o agentes, cada uno con su tarea, sus herramientas y sus reglas. **Carlos** es el supervisor humano: decide, revisa y aprueba.

## Equipo

| Agente | Archivo | Qué hace | Fases |
| --- | --- | --- | --- |
| 🧑 Supervisor (Carlos) | [`agents/supervisor-carlos.md`](agents/supervisor-carlos.md) | Define el encargo, decide y revisa | Todas |
| 🔎 Investigador | [`agents/investigador.md`](agents/investigador.md) | Referencias, análisis y memoria | PEC 1 |
| 🎨 Diseñador en Figma | [`agents/disenador-figma.md`](agents/disenador-figma.md) | Wireframe y diseño visual en Figma | PEC 2 y 3 |
| 💻 Maquetador frontend | [`agents/maquetador-frontend.md`](agents/maquetador-frontend.md) | HTML, CSS y JavaScript | PEC 3 y 6 |
| 📱 Revisor responsive y calidad | [`agents/revisor-calidad.md`](agents/revisor-calidad.md) | Pruebas en 11 anchos, validación HTML e interacciones | PEC 6 |
| 📝 Documentador y Git | [`agents/documentador-git.md`](agents/documentador-git.md) | Commits, README, PLAN, AGENTS y SKILLS | PEC 6 |

## Cómo se reparten el trabajo

```mermaid
flowchart LR
  C[Supervisor: Carlos] -->|encargo y decisiones| I[Investigador]
  I -->|referencias y estilo| D[Diseñador en Figma]
  D -->|guía de estilo y páginas| M[Maquetador frontend]
  M -->|código| R[Revisor responsive y calidad]
  R -->|errores encontrados| M
  R -->|código validado| G[Documentador y Git]
  G -->|commits y docs| C
```

## Reglas comunes a todos los agentes

1. **Idioma:** español, claro y sin tecnicismos innecesarios. Carlos está aprendiendo.
2. **Carlos decide.** Si una decisión cambia el resultado (páginas, reparto de proyectos, tecnología), se le pregunta o se sigue lo que ya ha dicho.
3. **Coherencia con la PEC 3:** colores, tipografías y componentes del Figma.
4. **Nada sin probar:** el código se abre en el navegador antes de darlo por bueno.
5. **Transparencia:** queda escrito qué hizo la IA y qué decidió o cambió Carlos (README y PLAN).
6. **Datos reales:** no se inventan datos de contacto, opiniones ni resultados; se dejan marcados como pendientes.
