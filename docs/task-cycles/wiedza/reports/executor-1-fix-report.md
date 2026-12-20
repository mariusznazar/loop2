# Fix report of executor 1 (slice 1, review 1)

**Status:** done. Commit `2b7844ae` (on `23cf7cb0`), files `stryker.config.json` (+1) and `tests/sim/knowledge-seen.test.mjs`.

## Findings
- **I1 fixed.** `"tests/sim/knowledge-seen.test.mjs"` added to `tap.testFiles` of `stryker.config.json` after `judging.test.mjs`. Check: `npm test -- tests/quality/test_mutation_test_selection.py` exit 0 (1 test OK); it failed on the head as the reviewer wrote.
- **I2 fixed.** The case „one list grown” became a table over the five kinds (`GROWN`): for each of `trees`, `actions`, `conditions`, `items`, `creatures` a test grows that list alone and asserts a new state, every count at its length, and the argument (deep-frozen) unchanged. Checks: `npm test -- tests/sim/knowledge-seen.test.mjs` exit 0 (10 pass). Stryker on `src/browser/sim/knowledge-seen.ts`: 28 mutants, 28 killed, 0 survived, score 100 % (reviewer: 20 of 28). Command: `node node_modules/@stryker-mutator/core/bin/stryker.js run <config> --mutate "src/browser/sim/knowledge-seen.ts"`, exit 0, where `<config>` was a copy of `stryker.config.json` in `.runs/executor-1/` with `tap.testFiles` reduced to the new test, because the default run stops in its initial test run on `tests/sim/previous-programs.test.mjs`, which Slice 2 repairs (same failure on the head without my change). 
- Other checks: `npx eslint` and `npx prettier --check` of the touched files exit 0.
- Not run: the full gate; `tests/sim/saved-game.test.mjs` and the other earlier checks, since this fix touched no code they run.

## Own-work check
- Requirement most likely unmet after the fix: the growth of any one kind sets the counts (D-531, and its Rationale on a new condition alone). Check: Stryker above, with the five tests; the mutants `counts.<kind> > seen.<kind>` → `false` and `||` → `&&` are all killed. Showed 100 %.

## Defects left uncorrected
none (the Minor findings of `review-1-report.md` are not fixed in this round).

## Unread material
none beyond the earlier report; `fix.md` and the findings file read whole.

## Searches not found or unclear
none

## Working copies
`.runs/executor-1/` (the reduced Stryker config, outputs), `.stryker-tmp/` and `.runs/stryker/` in the worktree: removed.
