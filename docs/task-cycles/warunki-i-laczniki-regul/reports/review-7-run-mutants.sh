#!/usr/bin/env bash
# Applies one mutant at a time to the review worktree, runs the named test files, restores the file.
WT=.runs/review-slice-7/wt
OUT=.runs/review-slice-7/mutants
cd "$WT" || exit 1
run() { # name file sed-expression tests...
  local name=$1 file=$2 expr=$3; shift 3
  sed -i "$expr" "$file"
  if git diff --quiet -- "$file"; then echo "$name: MUTANT NOT APPLIED"; return; fi
  for t in "$@"; do
    npm test -- "$t" > "$OUT/$name-$(basename "$t").log" 2>&1
    local code=$?
    local fails
    fails=$(grep -c '^✖ ' "$OUT/$name-$(basename "$t").log")
    echo "$name $t exit=$code failing-lines=$fails"
  done
  git checkout -- "$file"
}
P=src/browser/sim/programs.ts
S=tests/sim/saved-game.test.mjs
R=tests/sim/previous-programs.test.mjs
run M1-empty-list-accepted $P 's/parts.length === 0)/parts.length === -1)/' $S
run M2-top-list-of-one-accepted $P 's/condition.parts.length === 1 \&\&/condition.parts.length === -1 \&\&/' $S
run M3-any-connective $P 's/!Object.hasOwn(CONNECTIVES, connective)/false/' $S
run M4-bound-101 $P 's/CONDITION_DEPTH_BOUND = 100;/CONDITION_DEPTH_BOUND = 101;/' $R
run M5-no-depth-check $P 's/if (depth > CONDITION_DEPTH_BOUND)/if (false)/' $S $R
run M6-version-20 src/browser/sim/saved-game.ts 's/SAVED_GAME_VERSION = 21;/SAVED_GAME_VERSION = 20;/' $R
git status --short
