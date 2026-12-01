#!/usr/bin/env bash
# Lanza Claude Code cargando las variables locales en el entorno, para que
# .mcp.json pueda expandir ${STITCH_API_KEY} sin guardar la key en el repo.
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -f ./.env ]; then
  set -a
  # shellcheck disable=SC1091
  . ./.env
  set +a
fi
exec claude "$@"
