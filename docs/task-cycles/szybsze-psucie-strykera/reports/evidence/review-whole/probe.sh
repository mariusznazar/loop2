cd .runs/worktrees/szybsze-psucie-strykera/.runs/review-whole/head
F=scripts/stryker/parallel-tap-runner.mjs
unset NODE_TEST_CONTEXT
echo "== head"; date +%T; node --test tests/mutation-test-runner.test.mjs 2>&1 | grep -E "^(✔|✖|ℹ (pass|fail)|  [A-Z])|not ok|ok " ; echo "exit ${PIPESTATUS[0]}"
sed -i 's/      await Promise.all(working);//' $F; git diff --stat
echo "== no wait for the files already started"; node --test tests/mutation-test-runner.test.mjs > ../b.txt 2>&1; echo "exit $?"; grep -E "✔|✖|ESRCH|Missing" ../b.txt | head -12
git checkout -- $F
sed -i 's/await promise.catch(() => {});/promise.catch(() => {});/' $F; git diff --stat
echo "== all files at once"; node --test tests/mutation-test-runner.test.mjs > ../c.txt 2>&1; echo "exit $?"; grep -E "✔|✖" ../c.txt | head -12
git checkout -- $F; git status --short
echo "== size"; python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py" 2>&1 | tail -4
echo "== eslint/prettier"; node node_modules/eslint/bin/eslint.js --max-warnings 0 scripts/stryker tests/mutation-test-runner.test.mjs tests/sim/carried-fields*.mjs; echo "exit $?"
node node_modules/prettier/bin/prettier.cjs --no-config --no-editorconfig --check scripts/stryker tests/mutation-test-runner.test.mjs tests/sim/carried-fields*.mjs; echo "exit $?"
date +%T
