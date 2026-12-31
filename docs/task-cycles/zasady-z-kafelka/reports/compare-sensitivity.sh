#!/bin/sh
# Shows that compare-runs.mjs notices a broken rule: breaks one line of the built simulation of the copy
# <change> at a time, compares, and puts the file back. The copy is thrown away; never the worktree itself.
#   sh compare-sensitivity.sh <base checkout> <copy of the change: dist, balance, tests, package.json>
here=$(dirname "$0")
sim="$2/dist/browser/sim"
probe() {
  echo "== $1"
  cp "$sim/$2" "$sim/$2.kept"
  sed -i "$3" "$sim/$2"
  cmp -s "$sim/$2" "$sim/$2.kept" && [ -n "$3" ] && echo "NOT BROKEN"
  node "$here/compare-runs.mjs" --base "$base" --change "$change" --seeds 1-5 --workers 4 --programs forestBest,wastelandDenFight,slopeRidgeWarmTunic,clubOf-flame,clubOf-ember,clubOf-frost | cut -c1-260
  mv "$sim/$2.kept" "$sim/$2"
}
base=$1
change=$2
probe "nothing broken" run.js ''
probe "temperature one degree lower" surroundings.js 's/return map ?? MAPS\[at.mapId\];/const own = map ?? MAPS[at.mapId]; return { ...own, ambientTemperature: own.ambientTemperature - 1 };/'
probe "no skill suppressed" surroundings.js 's/return surroundingsHere(at).suppresses ?? NONE;/return NONE;/'
probe "powers of enchanted things alone not suppressed" enchanting.js 's/return silencesPowers(suppressed) ? undefined : piece?.enchantment;/return piece?.enchantment;/'
