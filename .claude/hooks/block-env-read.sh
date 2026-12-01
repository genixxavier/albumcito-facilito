#!/usr/bin/env bash
# PreToolUse hook: impide que Claude lea archivos .env (secretos) con Read, Grep o Bash.
# Permite plantillas: .env.example, .env.sample, .env.template, .env.dist.
# Salida: exit 2 + mensaje en stderr = bloquea la llamada y le explica el motivo a Claude.

input=$(cat)
tool=$(jq -r '.tool_name // empty' <<<"$input")

# ¿Este nombre de archivo (basename) es un .env con secretos?
is_secret_env() {
  local b=${1##*/}
  case "$b" in
    .env.example | .env.sample | .env.template | .env.dist) return 1 ;;
    .env* | *.env) return 0 ;;
  esac
  return 1
}

block() {
  echo "Bloqueado: no se permite leer archivos .env (contienen secretos y quedarían en el historial del chat). Usa .env.example para ver las variables esperadas, o pide al usuario que te confirme un valor sin pegarlo." >&2
  exit 2
}

case "$tool" in
  Read)
    f=$(jq -r '.tool_input.file_path // empty' <<<"$input")
    [ -n "$f" ] && is_secret_env "$f" && block
    ;;
  Grep)
    # path (archivo) y glob pueden apuntar a un .env
    for v in $(jq -r '[.tool_input.path, .tool_input.glob] | map(select(. != null)) | .[]' <<<"$input"); do
      is_secret_env "$v" && block
    done
    ;;
  Bash)
    cmd=$(jq -r '.tool_input.command // empty' <<<"$input")
    # Separa en tokens por espacios, operadores, comillas, '=' y backticks
    while IFS= read -r tok; do
      [ -n "$tok" ] && is_secret_env "$tok" && block
    done < <(printf '%s\n' "$cmd" | tr -s ' \t\n;|&<>()"'"'"'=`' '\n')
    ;;
esac
exit 0
