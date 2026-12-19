#!/usr/bin/env bash
# Sends the state of depth $1 to the signed-in page of session corr1, reloads and opens rule 1's editing.
set -e
playwright-cli -s=corr1 --raw run-code --filename ".runs/correction-1/send-state-$1.js"
playwright-cli -s=corr1 --raw eval "() => console.log('--- reload ---')" > /dev/null
playwright-cli -s=corr1 --raw eval "() => { location.hash = '#/'; }" > /dev/null; playwright-cli -s=corr1 reload > /dev/null
sleep 2
playwright-cli -s=corr1 --raw run-code --filename .runs/correction-1/open-rule.js
