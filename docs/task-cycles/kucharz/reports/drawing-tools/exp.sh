# a fresh wired copy of the base's code with the cook's files, and the tests of the figures on it
set -e
cd .runs/drawing
rm -rf .runs/drawing/exp; mkdir exp
cp -r wt/src wt/tests wt/scripts wt/assets wt/.claude wt/package.json exp/
python tools/wire.py exp
sed -i 's/craftsman: "craftsman" }/craftsman: "craftsman", cook: "cook" }/; s/if (character !== "craftsman") stills/if (character === "elementalMage") stills/' exp/tests/ready-hands.test.mjs
cd exp; node --import ../tools/ts.mjs --test --test-concurrency=2 "$@" > ../look/exp.txt 2>&1 || true
grep -E "^(# (tests|pass|fail)|✖|ℹ (tests|pass|fail))" ../look/exp.txt | head -40
