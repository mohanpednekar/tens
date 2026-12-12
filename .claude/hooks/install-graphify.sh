#!/bin/bash
# SessionStart hook: makes the graphify CLI (PyPI package `graphifyy`) available in Claude Code
# cloud sessions, so `graphify update .` (needed to keep graphify-out/ fresh for
# scripts/check-graphify-freshness.test.js) never stalls a session on a manual install.
#
# - Cloud only: does nothing unless CLAUDE_CODE_REMOTE=true, so local machines are never touched.
# - Pinned: installs the graphifyy version recorded in the committed graphify-out/graph.json
#   (`graph.graphify_version`), so regenerated graphs match what main was built with; falls back
#   to the latest release only if that field can't be read.
# - Idempotent: skips when that version is already installed.
# - Never blocks: always exits 0; a failed install only prints a warning.
set -uo pipefail

[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0

cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
export PATH="$HOME/.local/bin:$PATH"

want=""
if [ -f graphify-out/graph.json ]; then
  want=$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("graph",{}).get("graphify_version",""))' \
    graphify-out/graph.json 2>/dev/null || true)
fi
spec="graphifyy${want:+==$want}"

have=""
if command -v graphify >/dev/null 2>&1; then
  have=$(python3 -m pip show graphifyy 2>/dev/null | sed -n 's/^Version: //p')
  [ -z "$have" ] && command -v uv >/dev/null 2>&1 && \
    have=$(uv tool list 2>/dev/null | sed -n 's/^graphifyy v//p' | head -1)
  if [ -z "$want" ] || [ "$have" = "$want" ]; then
    echo "✅ graphify ${have:-} already installed."
    exit 0
  fi
fi

echo "== Installing graphify ($spec) for this cloud session =="
ok=1
if command -v uv >/dev/null 2>&1; then
  timeout 150 uv tool install --force -q "$spec" && ok=0
fi
if [ "$ok" -ne 0 ]; then
  timeout 150 python3 -m pip install -q --user "$spec" 2>/dev/null && ok=0 || \
    { timeout 150 python3 -m pip install -q --user --break-system-packages "$spec" && ok=0; }
fi

if [ "$ok" -eq 0 ] && command -v graphify >/dev/null 2>&1; then
  echo "✅ graphify installed ($spec)."
else
  echo "⚠️  graphify install failed; install it manually (pip install $spec) before running \`graphify update .\`."
fi
exit 0
