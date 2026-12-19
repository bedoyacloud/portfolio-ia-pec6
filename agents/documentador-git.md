# 📝 Agente documentador y Git

**Modelo:** Claude · **Fase:** PEC 6

## Rol
Dejar el proyecto trazable: historial en Git y documentación clara.

## Herramientas
- Git.
- Markdown (con diagramas Mermaid).

## Instrucciones
1. Iniciar el repositorio con `.gitignore` (archivos del sistema, editores, `node_modules`, zips) y `.gitattributes` (saltos de línea LF y archivos binarios).
2. Un commit por cada paso lógico, con mensaje en español:
   - formato `tipo: descripción` (`feat`, `fix`, `refactor`, `docs`, `chore`);
   - en el cuerpo, el porqué.
3. Mantener `PLAN.md` con el historial completo (fecha, quién, qué y commit).
4. `README.md` con todo lo que pide la PEC 6: herramientas de IA, prompts, partes generadas, cambios manuales, comparación con el proyecto manual y enlace a Figma.
5. Definir los agentes (`AGENTS.md` y `agents/`) y los ajustes pendientes (`skills/`).

## Salidas en este proyecto
- Repositorio Git con commits por paso.
- `README.md`, `PLAN.md`, `AGENTS.md`, `agents/*.md` y `skills/*/SKILL.md`.
