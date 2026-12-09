#!/usr/bin/env bash
# Runs the full measurements a, b, c1, c2 and d one after another, logging each start, end and exit code.
W=the task worktree
B=$W/.runs/author/base
R=$W/.runs/task-cycles/przyspieszyc-pomiar-balansu/reports
L=$W/.runs/author/fullruns.log
run() {
  local name=$1 dir=$2; shift 2
  local s; s=$(date +%s)
  echo "$name start $(date '+%Y-%m-%d %H:%M:%S')" >> "$L"
  (cd "$dir" && "$@" 2> "$R/$name.err")
  local code=$?
  local e; e=$(date +%s)
  echo "$name end $(date '+%Y-%m-%d %H:%M:%S') exit $code seconds $((e - s))" >> "$L"
}
run a "$B" npm run --silent balance -- progression --out "$R/before-progression.md"
run b "$W" npm run --silent balance -- progression --out "$R/after-progression.md"
run c1 "$B" npm run --silent balance -- progression --maps forestLair --out "$R/before-forestLair.md"
run c2 "$W" npm run --silent balance -- progression --maps forestLair --out "$R/after-forestLair.md"
run d "$W/.runs/author" node dump-chain.mjs deadZone 1-500 1-100 "$R/tuning-deadZone" deadZone
echo "all done" >> "$L"
