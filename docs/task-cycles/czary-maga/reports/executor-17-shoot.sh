#!/usr/bin/env bash
# shoot.sh <mode> <size>: the state of the mode loaded, the scene shot with and without the glow.
set -euo pipefail
cd the task's worktree
bash .runs/executor-17/load-state.sh ".runs/executor-17/state-$1.json" > /dev/null
sed -e "s/__MODE__/$1/" -e "s/__SIZE__/$2/" .playwright-cli/shoot.js > .playwright-cli/shoot-now.js
playwright-cli -s=ex17 --raw run-code --filename .playwright-cli/shoot-now.js | tail -1
