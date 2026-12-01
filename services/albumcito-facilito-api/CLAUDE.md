# albumcito-facilito-api (backend)

API que gestiona álbumes de Cody, sus estampas y la colección de cada usuario. Contexto general del producto y del monorepo: ver `/CLAUDE.md`.

## Subagente backend

Todo el trabajo en este directorio (módulos NestJS, auth, colección, likes, validación, contrato REST, tests unit/e2e/BDD) se delega al subagente **`backed-architect`** (`.claude/agents/backed-architect.md`), que lleva el stack, la estructura, los módulos, los comandos y las convenciones del backend.

**Cómo invocarlo**: usa la herramienta Agent con `subagent_type: "backed-architect"` cada vez que la tarea toque `services/albumcito-facilito-api/`, p. ej. "Usa el agente backed-architect para añadir X". Pásale en el prompt el objetivo y, si cambia el contrato de la API, indica que hay que coordinar con `frontend-developer` en el mismo cambio.
