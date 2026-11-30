#!/bin/bash
# usage: stage.sh <doc.json> <start-minute> <wait-seconds> [pace]
doc="$1"; start="$2"; wait="$3"; pace="${4:-1×}"
cd the task's worktree
URL="https://127.0.0.1:63418"
.runs/executor-23/send.sh "$doc" >/dev/null
playwright-cli reload >/dev/null 2>&1; sleep 1
playwright-cli goto "$URL/#/postac/1/przejscie" >/dev/null 2>&1; sleep 1
echo "== BEFORE"; playwright-cli --raw eval "$(cat .playwright-cli/read.js)" 2>&1 | grep -v '" :: ",' | grep -E "minute|\"now\"|Teraz|plecak|gear|bar-" 
playwright-cli --raw run-code "async (page) => { await page.getByRole('button', {name:'$pace', exact:true}).click(); await page.getByRole('button', {name:'Wznów', exact:true}).click(); await page.waitForTimeout(${wait}000); const p = page.getByRole('button', {name:'Pauza', exact:true}); if (await p.count()) await p.click(); return 'ran'; }" >/dev/null 2>&1
echo "== AFTER"; playwright-cli --raw eval "$(cat .playwright-cli/read.js)" 2>&1 | grep -v '" :: ",' > .runs/executor-23/after.txt; cat .runs/executor-23/after.txt | grep -E "minute|plecak|gear|bar-|\"now\"|reguła|min\"" 
m=$(grep -o 'Minuta [0-9]*' .runs/executor-23/after.txt | grep -o '[0-9]*')
echo "== SIM at minute $m"; node .runs/executor-23/expect-run.mjs "$doc" $((m - start))
