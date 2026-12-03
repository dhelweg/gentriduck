#!/usr/bin/env bash
# ADR-0027 C7: run a long build detached and write a SHA-pinned result file, so no agent has to
# wait on a 13-25 min build inside a live context (prompt-cache expiry during build waits cost
# 23% of all tokens in the #370 baseline). Plain bash; runs on Linux, macOS, WSL2 and Git Bash.
#
#   ops/build-detached.sh dbt     # uv run poe build
#   ops/build-detached.sh web     # cd web && npm run sources && npm run build
#
# Result: data/build-results/<sha>-<kind>.json  {sha, kind, dirty, exit_code, seconds, finished, log_tail}
# Full log: data/build-results/<sha>-<kind>.log   (data/ is gitignored)
# Pass this file's path in the handback; reviewers trust it only for the same SHA (ADR-0027 R3).
set -uo pipefail

kind="${1:-}"
case "$kind" in
    dbt) cmd='uv run poe build' ;;
    web) cmd='cd web && npm run sources && npm run build' ;;
    *) echo "usage: $0 <dbt|web>" >&2; exit 2 ;;
esac

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$DIR"
sha="$(git rev-parse --short=12 HEAD)"
dirty=false; [ -n "$(git status --porcelain --untracked-files=no)" ] && dirty=true
out="data/build-results"; mkdir -p "$out"
res="$out/$sha-$kind.json"; log="$out/$sha-$kind.log"
rm -f "$res"

nohup bash -c '
    start=$(date +%s)
    bash -c "$1" > "$2" 2>&1
    code=$?
    secs=$(( $(date +%s) - start ))
    # Decode the tail bytes as UTF-8 with replacement. This avoids cp1252 mojibake on Windows and a
    # UnicodeDecodeError on invalid bytes, and an empty result still gives valid JSON.
    # (No single quotes here: this whole block is inside a single-quoted bash -c string.)
    py="import json,sys; print(json.dumps(sys.stdin.buffer.read().decode(\"utf-8\",\"replace\")))"
    tailjson="$(tail -n 80 "$2" | python3 -X utf8 -c "$py" 2>/dev/null \
        || tail -n 80 "$2" | uv run python -X utf8 -c "$py" 2>/dev/null)"
    [ -n "$tailjson" ] || tailjson="\"\""
    printf "{\"sha\": \"%s\", \"kind\": \"%s\", \"dirty\": %s, \"exit_code\": %d, \"seconds\": %d, \"finished\": \"%s\", \"log_tail\": %s}\n" \
        "$3" "$4" "$5" "$code" "$secs" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$tailjson" > "$6.tmp" && mv "$6.tmp" "$6"
' _ "$cmd" "$log" "$sha" "$kind" "$dirty" "$res" >/dev/null 2>&1 &

note=""; [ "$dirty" = true ] && note=", UNCOMMITTED CHANGES - result is not SHA-pinned"
echo "build running ($kind @ $sha$note) -> result: $res   log: $log"
