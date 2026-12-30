#!/usr/bin/env bash
# Runs `sweep` of every reference program on seeds 1-500 in the given checkout, one file per program.
# usage: run-sweeps.sh <checkout dir> <side name>; the flags come from plan.psv beside this script.
set -u
dir="$1"; side="$2"
here=".runs/executor-3"
heavy="python <the shared queue script of this computer> --"
cd "$dir" || exit 2
mkdir -p ".runs/sweep-$side"
fails=0
while IFS="|" read -r id map ranks gear chest arch; do
  args=(sweep --map "$map" --program "$id" --seeds 1-500)
  [ -n "$ranks" ] && args+=(--ranks "$ranks")
  [ -n "$gear" ] && args+=(--gear "$gear")
  [ -n "$chest" ] && args+=(--chest "$chest")
  if [ "$arch" != "elementalMage" ]; then args+=(--overlay ".runs/overlays/$id.json"); fi
  args+=(--out ".runs/sweep-$side/$id.json")
  $heavy npm run --silent balance -- "${args[@]}" > ".runs/sweep-$side/$id.log" 2>&1
  code=$?
  [ "$code" -ne 0 ] && { echo "FAIL $side $id exit $code"; fails=$((fails+1)); }
done < "${3:-$here/plan.psv}"
echo "DONE $side fails=$fails"
