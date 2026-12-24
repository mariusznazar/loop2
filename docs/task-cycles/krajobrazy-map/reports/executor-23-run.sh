#!/usr/bin/env bash
# run.sh <pc|phone> <docs.json> <out> <times> <frost> [dust.png]: all documents in batches in one browser, closed at the end
cd the task's worktree || exit 1
W=$1 F=$2 O=$3 T=$4 FR=$5 DU=$6; A=$(cat .runs/executor-23/address); mkdir -p $O .playwright-cli
bash .runs/executor-23/gate.sh || exit 9
CFG=.playwright/cli.config.json; [ "$W" = phone ] && CFG=.playwright/cli.phone.config.json
node -e 'const fs=require("node:fs");const c=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));c.browser.launchOptions={args:["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]};fs.writeFileSync(".playwright-cli/gpu.config.json",JSON.stringify(c));' $CFG
playwright-cli open --config=.playwright-cli/gpu.config.json $A >/dev/null
trap 'playwright-cli close' EXIT
N=$(node -p 'Object.keys(JSON.parse(require("fs").readFileSync(process.argv[1]))).length' $F)
for ((i=${START:-0};i<N;i+=12)); do
  node .runs/executor-23/batch.mjs $W $F $i $((i+12)) $O "$T" $FR $DU > .playwright-cli/batch.js
  timeout 150 playwright-cli --raw run-code --filename .playwright-cli/batch.js || echo "batch $i stopped"
done
playwright-cli console error | tail -5
