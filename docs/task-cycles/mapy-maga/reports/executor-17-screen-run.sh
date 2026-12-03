#!/usr/bin/env bash
# Brings out the stocks of every reference program once, then screens each variant of the given round
# in its own process. usage: screen-run.sh <round> [extra variants JSON]
cd the task's worktree || exit 1
d=.runs/executor-17
mkdir -p $d/stocks $d/out/screen
if [ ! -f $d/stocks/done ]; then
  node --input-type=module -e 'const { REFERENCE_PROGRAMS } = await import("./tests/sim/reference-programs.mjs"); process.stdout.write(Object.keys(REFERENCE_PROGRAMS).join("\n") + "\n")' |
    xargs -P 14 -I{} node $d/stock.mjs $d/chain.json {} $d/stocks/{}.json >$d/out/stocks.log 2>&1 || {
    echo "stocks failed"
    exit 1
  }
  : >$d/stocks/done
  echo "stocks brought out"
fi
names=$(node $d/variants.mjs $d/variants "$@") || exit 1
echo "$names" | tr -d '\r' |
  xargs -P 14 -I{} node $d/screen.mjs $d/chain.json $d/stocks $d/variants/{}.json $d/out/screen/{}.json
echo "round ended: $?"
