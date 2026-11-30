#!/bin/bash
# shoot.sh <name> <facing: keep|left|right> <dead: yes|no> <resume: yes|no>
set -euo pipefail
cd the task's worktree
sed -e "s/__NAME__/$1/" -e "s/__FACING__/$2/" -e "s/__DEAD__/$3/" -e "s/__RESUME__/${4:-yes}/" .runs/fix-whole/shoot.js > .playwright-cli/fixwhole-shoot.js
playwright-cli -s=fixwhole --raw run-code --filename .playwright-cli/fixwhole-shoot.js
