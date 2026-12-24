#!/usr/bin/env bash
# go.sh <pc|phone> <scenario> <batch size> <docs,...>
cd the task's worktree || exit 1
W=$1; A=$(cat .runs/executor-26/address); D26=.runs/executor-26
CFG=.playwright/cli.config.json; [ "$W" = phone ] && CFG=.playwright/cli.phone.config.json
node -e 'const fs=require("node:fs");const c=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));c.browser.launchOptions={args:["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]};fs.writeFileSync(".playwright-cli/gpu.config.json",JSON.stringify(c));' $CFG
count() { powershell -File $D26/who.ps1 | tr -d '\r' | sed -n 's/^count //p'; }
trap 'playwright-cli close' EXIT
OPEN=0
for try in 1 2 3; do
  bash $D26/gate.sh || exit 9
  sleep $((RANDOM % 7)); [ "$(count)" = 0 ] || continue
  playwright-cli open --config=.playwright-cli/gpu.config.json $A >/dev/null
  sleep 2; if [ "$(count)" = 1 ]; then OPEN=1; break; fi
  echo "another browser beside mine: closed mine"; playwright-cli close; sleep 15
done
[ $OPEN = 1 ] || { echo "no turn"; exit 9; }
[ "$2" = flash ] && { for m in ${4//,/ }; do
  node $D26/run.mjs $W $D26/s-open.js $m > .playwright-cli/run.js && playwright-cli --raw run-code --filename .playwright-cli/run.js
  playwright-cli --raw run-code --filename .claude/skills/loop2-play/frames.js | node .claude/skills/loop2-play/save-frames.mjs > $D26/frames.log
  playwright-cli --raw eval '() => { const b=document.querySelector(".scene").getBoundingClientRect(), k=800/innerWidth; return [Math.round(b.x*k),Math.round(b.y*k),Math.round(b.width*k),Math.round(b.height*k)].join(",") }' > $D26/region
  echo "== $m"; node .claude/skills/loop2-scene-art/flashes.mjs --log $D26/frames.log --region "$(tr -d '"\r\n' < $D26/region)" --scale 0.625
done; exit 0; }
[ "$2" = frost ] && { for i in 0 8 16; do node $D26/batch.mjs $W $D26/states/light.json $i $((i+8)) $D26/frost '{"zero":[900,2900],"full":[900,2900],"solved":[5000],"death":[5000]}' 0 > .playwright-cli/run.js; timeout 280 playwright-cli --raw run-code --filename .playwright-cli/run.js || echo "stopped $i"; done; exit 0; }
IFS=, read -ra D <<< "$4"
for ((i=0;i<${#D[@]};i+=$3)); do
  part=$(IFS=,; echo "${D[*]:i:$3}")
  node $D26/run.mjs $W $2 "$part" > .playwright-cli/run.js && timeout 280 playwright-cli --raw run-code --filename .playwright-cli/run.js || echo "stopped at $i"
done
playwright-cli console error | tail -8
