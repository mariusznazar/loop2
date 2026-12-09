#!/usr/bin/env bash
# Runs the full progression on the final head once, logging its start, end, seconds and exit code.
W=the task worktree
R=$W/.runs/task-cycles/przyspieszyc-pomiar-balansu/reports
L=$W/.runs/author/finalrun.log
cd "$W" || exit 1
s=$(date +%s)
echo "start $(date '+%Y-%m-%d %H:%M:%S') head $(git rev-parse --short HEAD)" > "$L"
npm run --silent balance -- progression --out "$R/after-progression-final.md" 2> "$R/after-progression-final.err"
code=$?
echo "end $(date '+%Y-%m-%d %H:%M:%S') exit $code seconds $(( $(date +%s) - s ))" >> "$L"
