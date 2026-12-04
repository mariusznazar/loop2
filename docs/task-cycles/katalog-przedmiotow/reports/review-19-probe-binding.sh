#!/usr/bin/env bash
# Probe of review 19, finding 1: a draw that gives the blows of "Mocne wiazanie" to weapons alone,
# as D-379 words the branch, fails the slice's test of pieces.
# Run from the root of the worktree at 6c2f645a after a build (`npm test -- tests/sim/pieces.test.mjs`).
# Exit code of the node run, at the time of the review: 1, one failing case,
# "a maker's level moves each number of clothing and of a shield by its own bonus, and
#  „Mocne wiązanie” adds blows to a bound shield and nothing to bound clothing".
set -euo pipefail
R=.runs/review-19/mut
mkdir -p "$R/tests/sim"
cp -r dist "$R/dist"
cp tests/sim/program-fixture.mjs tests/sim/understanding-fixture.mjs tests/sim/reference-programs.mjs \
  tests/sim/pieces.test.mjs "$R/tests/sim/"
# Line 95 of the built pieces.js: `if (maker !== null && names.includes("blows"))`
sed -i '95s/names.includes("blows")/ITEMS[item].weapon !== undefined/' "$R/dist/browser/sim/pieces.js"
node --test "$R/tests/sim/pieces.test.mjs" || true
rm -rf .runs/review-19
