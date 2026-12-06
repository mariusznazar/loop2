#!/bin/bash
cd /c/Storage/repos/loop2-wt/sciany-drabiny
: > .runs/fix-ci/each-results.txt
while read -r f; do
  s=$(date +%s)
  npm test -- "$f" > ".runs/fix-ci/each-last.log" 2>&1
  code=$?
  e=$(( $(date +%s) - s ))
  echo "$code ${e}s $f" >> .runs/fix-ci/each-results.txt
  if [ $code -ne 0 ]; then cp .runs/fix-ci/each-last.log ".runs/fix-ci/fail-$(basename "$f").log"; fi
done < .runs/fix-ci/all.txt
echo FINISHED >> .runs/fix-ci/each-results.txt
