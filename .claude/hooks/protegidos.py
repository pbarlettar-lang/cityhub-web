#!/usr/bin/env python3
"""Candado de Claude Code: pide confirmación antes de editar archivos delicados.
Lo llama .claude/settings.json (PreToolUse en Edit/Write/MultiEdit/NotebookEdit).
La lista de archivos está en .claude/hooks/protegidos.txt (una ruta o patrón por línea)."""
import fnmatch, json, os, sys

try:
    datos = json.load(sys.stdin)
except Exception:
    sys.exit(0)
ruta = (datos.get("tool_input") or {}).get("file_path") or (datos.get("tool_input") or {}).get("notebook_path") or ""
raiz = os.environ.get("CLAUDE_PROJECT_DIR") or datos.get("cwd") or os.getcwd()
rel = os.path.relpath(os.path.abspath(ruta), os.path.abspath(raiz)).replace(os.sep, "/") if ruta else ""
lista = os.path.join(os.path.dirname(os.path.abspath(__file__)), "protegidos.txt")
motivo = None
try:
    for linea in open(lista, encoding="utf-8"):
        linea = linea.strip()
        if not linea or linea.startswith("#"):
            continue
        patron, _, por_que = linea.partition("|")
        if fnmatch.fnmatch(rel, patron.strip()):
            motivo = por_que.strip() or "archivo delicado"
            break
except FileNotFoundError:
    sys.exit(0)
if motivo:
    print(json.dumps({"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": "ask",
        "permissionDecisionReason": f"{rel} es delicado: {motivo}. Confirma con Paolo antes de cambiarlo."}}))
sys.exit(0)
