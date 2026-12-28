#!/usr/bin/env bash
# usage: stryker-run.sh <directory> <name> <mutate>
cd "$1" || exit 9
out=".runs/worktrees/szybsze-psucie-strykera/.runs/author/$2"
mkdir -p "$out"
rm -f stryker.log .runs/stryker/mutation.json
echo "start $(date +%T)" > "$out/times"
node node_modules/@stryker-mutator/core/bin/stryker.js run --fileLogLevel debug --mutate "$3" > "$out/out.txt" 2>&1
code=$?
echo "end $(date +%T) exit $code" >> "$out/times"
cp .runs/stryker/mutation.json stryker.log "$out/" 2>/dev/null
exit $code
