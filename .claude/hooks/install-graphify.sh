#!/bin/bash
# SessionStart hook: makes the graphify CLI (PyPI package `graphifyy`) available in Claude Code
# cloud sessions, so `graphify update .` (needed to keep graphify-out/ fresh for
# scripts/check-graphify-freshness.test.js) never stalls a session on a manual install.
#
# - Cloud only: does nothing unless CLAUDE_CODE_REMOTE=true, so local machines are never touched.
# - Pinned: installs the graphifyy version recorded in the committed graphify-out/graph.json
#   (`graph.graphify_version`), so regenerated graphs match what main was built with; falls back
#   to the latest release only if that field can't be read.
# - Idempotent: skips when the `graphify` on PATH already reports that version.
# - Never blocks: one time budget (BUDGET seconds, under settings.json's 180 s hook timeout) covers
#   every install attempt, and the script always exits 0; a failed install only prints a warning.
set -uo pipefail

[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0

cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
bin_dir="${HOME:-/root}/.local/bin"
export PATH="$bin_dir:$PATH"
# Keep the install dir on PATH for the rest of the session, not just this hook.
[ -n "${CLAUDE_ENV_FILE:-}" ] && echo "export PATH=\"$bin_dir:\$PATH\"" >>"$CLAUDE_ENV_FILE"

want=""
if [ -f graphify-out/graph.json ]; then
  want=$(timeout 10 python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("graph",{}).get("graphify_version",""))' \
    graphify-out/graph.json 2>/dev/null || true)
fi
spec="graphifyy${want:+==$want}"

installed_version() { timeout 10 graphify --version 2>/dev/null | awk '{print $NF; exit}'; }

if command -v graphify >/dev/null 2>&1; then
  have=$(installed_version)
  if [ -z "$want" ] || [ "$have" = "$want" ]; then
    echo "✅ graphify ${have:-} already installed."
    exit 0
  fi
fi

BUDGET=160
deadline=$(( SECONDS + BUDGET ))
left() { local l=$(( deadline - SECONDS )); [ "$l" -gt 0 ] && echo "$l" || echo 0; }
attempt() { local t; t=$(left); [ "$t" -gt 5 ] && timeout "$t" "$@"; }

echo "== Installing graphify ($spec) for this cloud session =="
ok=1
if command -v uv >/dev/null 2>&1; then
  attempt uv tool install --force -q "$spec" && ok=0
fi
if [ "$ok" -ne 0 ]; then
  attempt python3 -m pip install -q --user "$spec" 2>/dev/null && ok=0
fi
if [ "$ok" -ne 0 ]; then
  attempt python3 -m pip install -q --user --break-system-packages "$spec" && ok=0
fi

if [ "$ok" -eq 0 ] && command -v graphify >/dev/null 2>&1; then
  echo "✅ graphify $(installed_version) installed."
else
  echo "⚠️  graphify install failed; install it manually (pip install $spec) before running \`graphify update .\`."
fi
exit 0
