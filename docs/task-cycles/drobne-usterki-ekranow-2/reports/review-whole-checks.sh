cd .runs/review-whole/wt || exit 9
export OUT=.runs/review-whole
SIM="tests/sim/encounters.test.mjs tests/sim/rule-signs.test.mjs tests/sim/encounter-turns.test.mjs"
VIEW="tests/view/now-frame.test.mjs tests/view/now-lines.test.mjs tests/view/world-area.test.mjs tests/view/over-screen.test.mjs tests/view/run-screen.test.mjs"
step() { echo "== $1"; shift; "$@" > "$OUT/last.log" 2>&1; echo "exit $?"; grep -aE "^(not ok|# (tests|pass|fail)|ℹ (tests|pass|fail)|✖)" "$OUT/last.log" | sort -u | head -20; }
step "head build" npm run build
step "head sim+view" node --test --test-concurrency=2 $SIM $VIEW
step "size rules head" node tests/quality/eslint-size-rules.mjs; tail -3 "$OUT/last.log"
step "head browser" node --test tests/browser/credits-window.test.mjs
step "geometry" node --test tests/browser/geometry.test.mjs
git checkout -q b6d9a9f5 -- src
step "base src build" npm run build
step "base src sim" node --test --test-concurrency=2 $SIM
step "base src browser" node --test tests/browser/credits-window.test.mjs
tail -40 "$OUT/last.log"
echo done
