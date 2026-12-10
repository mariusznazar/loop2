PASS 2711b13d91a0db259508585cd40385ee508e207c

# Review of the fix of slice 10

Range `4d46f926..2711b13d`, one commit, one file: `tests/view/combat-line-spells.test.mjs`, two numbers in a fixture.

Counts: 0 blocking, 0 new Minor, 0 out of scope.

## Findings of the findings file

### I1. `tests/view/combat-line-spells.test.mjs` passes on the base and fails on the head: **fixed**

- Practice went from 70 to 130 for `sparkSpell` and from 30 to 55 for `gustSpell` (lines 213-214). Both now give level 5 on their thresholds (10, 30, 70, 130, 220 and 5, 15, 30, 55, 90), the tier of `firstBlow` and of `galeOpening`.
- The file exits 0 on the new head.
- No expectation, assertion or `decision:` line changed. The reason for the new fixture values is the requirement (D-494, D-496).

## What the fix broke

Nothing found. No product code changed, so no code made to pass a test came in. No other place in the file states the old practice values.

## The three Minor findings of the first review

They are not in the findings file, and this fix leaves them as they were. They block nothing.

## Checks

Run in a copy at `2711b13d`.

| Command | Exit | Result |
|---|---|---|
| `git rev-parse HEAD` (task worktree) | 0 | `2711b13d…`, as given |
| `node scripts/build.mjs` | 0 | built |
| `node --test tests/view/combat-line-spells.test.mjs` | 0 | passed |
| `node --test` over the 38 `tests/**/*.test.mjs` that name the saved-game load, save or route | 0 | 1199 tests, 1199 passed, 0 failed, 0 skipped |
| `node node_modules/prettier/bin/prettier.cjs --check tests/view/combat-line-spells.test.mjs` | 0 | formatted |
| `node node_modules/eslint/bin/eslint.js tests/view/combat-line-spells.test.mjs` | 0 | clean |

Not run: the full gate (`npm test`), held back by the cycle; the Python tests that name the saved game and `foundation_check.py`, since the fix changes only the fixture of one Node test; StrykerJS, since no simulation file changed.

## Declined to judge

none

## Reach beyond the dispatch

- `src/browser/sim/data/skills.ts`: the tiers of `firstBlow` and `galeOpening` and the thresholds of their skills, to check the new values.

## Working copies

- `.runs/review-slice-10/wt`, a detached worktree of `2711b13d` with a plain copy of `node_modules` (no `npm ci`), and the logs beside it in `.runs/review-slice-10/`: removed (`git worktree remove --force`, `git worktree prune`, then the directory). The task worktree is clean at the head.

## Unread material

none of the fix's material: the findings file, the fix report, `fix.md` and the diff were read whole. The unread parts named in the first review's report stay as they were.

## Searches not found or unclear

none
