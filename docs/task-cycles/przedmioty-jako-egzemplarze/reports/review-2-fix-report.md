PASS a978acfb53cfbbc2fae8514cd26ff534e2d6c07b

# Review of the fix of slice 2's findings — task `przedmioty-jako-egzemplarze`

Fix range `89770a37a23fb82451703b45b21caacc97f9fe57..a978acfb`, one commit:
`a978acfb test: :white_check_mark: list the tests of pieces and of the pieces in the saved game among the test files of the mutation run (D-94)`.
`git rev-parse HEAD` in the task's worktree is `a978acfb53cfbbc2fae8514cd26ff534e2d6c07b`, the head
given. The diff is two added lines in `stryker.config.json` and nothing else.

Counts: blocking 0, Minor 0, out of scope 0.

## Findings of `reports/fix-2-findings.md`

**I-1 — fixed.** `stryker.config.json` `tap.testFiles` now lists `tests/sim/saved-game-pieces.test.mjs`,
after `tests/sim/saved-game.test.mjs`. `npm test -- tests/quality/test_mutation_test_selection.py` passes
on the new head (exit 0); on `89770a37` it failed (exit 1, `reports/review-2-probe/mutation-selection.log`).
The list holds 61 entries, all different, against 62 `tests/sim/*.test.mjs` files less `rules.test.mjs`,
so no other file is missing.

The fix also adds `tests/sim/pieces.test.mjs`, which slice 1 added. This is correct and needed: my
probe log of the head, `reports/review-2-probe/mutation-selection.log:13-15`, already named both
`tests/sim/pieces.test.mjs` and `tests/sim/saved-game-pieces.test.mjs` as missing, and my finding I-1
named only the second. The invariant `mutation-test-selection` needs both, and without the first the
test would stay red. So the second line is the rest of I-1, not a change beyond it.

## The fix diff itself

- It changes only the list of test files of the mutation run. No product code, test or expectation
  changes, so it can break no behaviour. Nothing in it passes a test without meeting the requirement:
  the test compares the whole directory with the whole list, and the list now matches.
- Each entry stands in the list's alphabetical order, as the file keeps it. The line endings stay LF
  (`git ls-files --eol stryker.config.json`: `i/lf w/lf`), and the JSON parses.
- The fixer's claims match what I checked: the test fails before the fix with both names and passes
  after it, and the commit touches one file.

## Declined to judge

none

## Checks run

From the worktree root `the task's worktree root`:

| Command | Exit |
|---|---|
| `git diff 89770a37a23fb82451703b45b21caacc97f9fe57..a978acfb` and `git log --oneline` of the same range | 0 (one commit, one file, 2 lines added) |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 |
| `git ls-files --eol stryker.config.json` | 0 (`i/lf w/lf`) |
| `node -e` that loads `stryker.config.json` and counts `tap.testFiles` and its distinct entries | 0 (61 and 61) |
| `ls tests/sim/*.test.mjs \| wc -l` | 0 (62, `rules.test.mjs` among them) |

Not run:
- The full `npm test`: it belongs to the orchestrator.
- A mutation run: the review of the slice already ran StrykerJS with `saved-game-pieces.test.mjs` added
  to a copy of the list, and all 33 mutants of the new code were killed (`reports/review-2-probe/stryker.log`).
  The fix makes the project's own list match that copy, apart from the one extra file of slice 1.

## Reach beyond the dispatch

- `reports/review-2-probe/mutation-selection.log`: I read my own earlier log to check the fixer's claim
  that `pieces.test.mjs` was missing too.

## Working copies

none: the checks ran in the task's worktree and changed no tracked file (`git status --short` is empty).
`npm test` rebuilt the ignored `dist/` as it always does.

## Unread material

none

## Searches not found or unclear

none
