#!/bin/bash
# SessionStart hook for Claude Code on the web.
# Installs npm dependencies so lint/build/test commands work in a fresh
# remote session. Runs synchronously so deps are guaranteed ready before
# the agent starts working (no async race condition).
set -euo pipefail

# Only run in Claude Code on the web (remote) sessions.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR"

# npm install (not `ci`) so the cached container state after this hook
# completes can be reused/extended across the session.
if [ -f package.json ]; then
  npm install
fi
