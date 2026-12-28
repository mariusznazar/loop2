cd .runs/worktrees/szybsze-psucie-strykera
git worktree add --detach .runs/review-whole/head 8e5230b5 2>&1 | tail -1
cd .runs/review-whole/head || exit 9
npm ci > ../ci.txt 2>&1; echo "npm ci $?"
unset NODE_TEST_CONTEXT
t() { node --test tests/mutation-test-runner.test.mjs > ../$1.txt 2>&1; echo "$1 exit $?"; grep -E "^(✔|✖)" ../$1.txt; }
t head
K=node_modules/@stryker-mutator/core/dist/src/utils/object-utils.js
cp $K ../k.js
sed -i "s/treeKill(pid, 'SIGKILL', (err) => {/((p, s, done) => { try { process.kill(p, s); } catch {} done(); })(pid, 'SIGKILL', (err) => {/" $K
diff ../k.js $K
t only-the-runner-killed
cp ../k.js $K
node node_modules/eslint/bin/eslint.js --max-warnings 0 scripts/stryker tests/mutation-test-runner.test.mjs; echo "eslint $?"
node node_modules/prettier/bin/prettier.cjs --no-config --no-editorconfig --check scripts/stryker tests/mutation-test-runner.test.mjs; echo "prettier $?"
echo done-all
