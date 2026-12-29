#!/bin/bash
# usage: run-sweeps.sh <side-root> <out-dir> <tsv>
# Runs `sweep` for every line of the tsv on one side, through the shared queue, seeds 1-500.
# Writes <out-dir>/<program>.json and a line per program to <out-dir>/status.txt: program, exit code.
side="$1"; out="$2"; tsv="$3"
mkdir -p "$out"
: > "$out/status.txt"
while IFS=$'\t' read -r id map args; do
  [ -z "$id" ] && continue
  # shellcheck disable=SC2086
  (cd "$side" && python the shared test queue script -- node balance/cli.mjs sweep --map "$map" --program "$id" --seeds 1-500 $args --out "$out/$id.json" > "$out/$id.stdout" 2> "$out/$id.stderr")
  code=$?
  printf '%s\t%s\n' "$id" "$code" >> "$out/status.txt"
done < "$tsv"
echo "DONE" >> "$out/status.txt"
