#!/usr/bin/env bash
# each break alone, in the worktree copy, with the tests meant to catch it
S=src/browser/sim; T=tests/sim
try() { # label file sed-expression tests...
  l=$1; f=$2; e=$3; shift 3
  sed -i "$e" $f; git diff --stat -- src | head -1
  git diff --quiet -- src && echo "$l NOT APPLIED"
  bash ../run.sh $l "$@"; git checkout -q -- src; }
try m1-run-read $S/saved-game.ts '2000,2100s/uint32(read.dressingRandom)/read.dressingRandom as number/' $T/saved-game.test.mjs $T/saved-game-dish.test.mjs $T/saved-game-camp.test.mjs
try m2-camp-read $S/saved-game.ts '2380,2420s/uint32(read.dressingRandom)/read.dressingRandom as number/' $T/saved-game.test.mjs $T/saved-game-dish.test.mjs $T/saved-game-camp.test.mjs
try m3-run-seed $S/run.ts 's/streamState(seed, "dressing")/streamState(seed, "cooking")/' $T/saved-game-dish.test.mjs
try m4-camp-seed $S/camp-state.ts 's/streamState(seed, "dressing")/streamState(seed, "cooking")/' $T/saved-game-camp.test.mjs
try m5-run-carry $S/run.ts 's/dressingRandom: run.dressingRandom/dressingRandom: run.cookingRandom/' $T/cooking-run.test.mjs $T/saved-game.test.mjs $T/loop.test.mjs
try m6-camp-carry $S/camp-landing.ts 's/dressingRandom: camp.dressingRandom/dressingRandom: camp.cookingRandom/' $T/camp-landing.test.mjs $T/camp-cooking.test.mjs
