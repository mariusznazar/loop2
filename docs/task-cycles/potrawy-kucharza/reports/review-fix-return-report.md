PASS da8a364529ee7c5c6c495baa9bb4b6a79e356de1

Review of the fix of the return step's findings, range 54e9afc19..da8a36452.

## The findings
1. **D-344, a dish whose time passed writes no entry (Important): fixed.** The test in `tests/sim/dish-effect.test.mjs` now steps a soup with one minute left, asserts that no dish works after it and that no `dishReplaced` comes. Mutant M1, which survived before, fails it.
2. **D-196, the rule stays after a reset (Important): fixed.** The new test in `tests/sim/camp-cooking-pick.test.mjs` runs the real `resetByScope` with the characters on a game whose cook bought „Duży garnek”, asserts the camp program is kept whole and that a new cook passes the rule over. Mutant M2, which survived before, fails it. The greyed-cell test in `tests/view/camp-cooking-pick.test.mjs` now quotes the sentence of D-196 it asserts.
3. **D-992, the load named as unchecked (Minor): fixed.** *Verification* is `none`, the pair is gone, and the load test in `tests/sim/saved-game.test.mjs` carries the sentence. Mutants M3 and M4 fail that test.

No finding was contested.

## New in the fix diff
None. The fix changes no product code; its assertions are written by hand and follow the requirement. No other place states what the fix altered.

## Declined to judge
None.

## Checks
| Check | Result |
|---|---|
| `node m.mjs` (now `reports/review-fix-return-mutants.mjs`, output in `.txt` beside it) through heavy.py, 2 processes, on a copy of `dist` in a worktree of the head | no mutant: 134 pass, 0 fail; M1 1 fail, M2 1 fail, M3 and M4 33 fail each, the load test among them |
| `foundation_check.py` | 0 errors |
| `npx prettier --check`, `npx eslint` on the 4 changed test files | 0, 0 |

Not run: `npm test` (CI is the gate); a build (no product code changed). No check ran longer than 15 minutes.

## Reaches beyond the dispatch
None.

## Working copies
`.runs/review-return/` (script, output and the worktree `wt`): removed.

## Unread material
none

## Searches not found or unclear
none
