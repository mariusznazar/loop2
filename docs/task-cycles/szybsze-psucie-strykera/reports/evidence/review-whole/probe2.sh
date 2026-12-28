cd .runs/worktrees/szybsze-psucie-strykera/.runs/review-whole/head
B="node node_modules/typescript-compiler/bin/tsc -p tsconfig.browser.json"
S=src/browser/sim/carried-save.ts
git status --short
sed -i 's/^    hints: carriedHints(field("hints")),/    hints: version === 30 ? base.hints : carriedHints(field("hints")),/' $S; git diff -U0 $S | tail -2; $B; echo "build $?"
node --test --test-concurrency=2 tests/sim/carried-fields-30.test.mjs tests/sim/carried-fields-31.test.mjs > ../h.txt 2>&1; echo "exit $?"; grep -E "^(✔|✖)|\+ +'|^ *[+-] .*game\." ../h.txt | sort -u | head
git checkout -- $S; $B; echo "build $?"
mv tests/sim/carried-fields-29.test.mjs ../; node --test tests/sim/carried-fields-versions.test.mjs > ../v.txt 2>&1; echo "exit $?"; grep -E "✖|29" ../v.txt | head -4; mv ../carried-fields-29.test.mjs tests/sim/
node --test --test-concurrency=2 tests/sim/carried-fields.test.mjs tests/sim/carried-fields-26.test.mjs tests/sim/carried-fields-versions.test.mjs > ../g.txt 2>&1; echo "exit $?"; grep -E "^(✔|✖)" ../g.txt
git status --short
