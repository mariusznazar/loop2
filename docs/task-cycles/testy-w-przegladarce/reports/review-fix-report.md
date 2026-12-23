PASS 905abf80ca55e221ef9a2499be03aa0d9f46f9ef

Review of the fix, range 7405ddd2..905abf80 (3 files, +43 -5). All three findings are fixed; no new finding.

## Findings of the file

- **I1 — fixed.** The test now holds the top of the bar of tabs at each height of each long screen, and at least one tab in sight. With `.tab-bar` made `position: relative`, the break that passed before, it fails: `character, the tab 2, phone layout, scrolled by 440 px: the top of the bar of tabs, in px`. On the healthy game the file passes, 5 of 5. The expected place comes from the place at the top of the page and the height scrolled, not from the code of the game. The rounding to a whole pixel hides no real shift. The author's extra breaks, such as a clipped ancestor, I read and did not run again.
- **I2 — fixed.** `check_instructions.py`: 0 errors, 0 warnings. The three paths stand whole.
- **M1 — fixed.** With no `.runs/local-start` and a PATH of Node alone, the failure says `openssl was found neither on PATH nor beside Git`, with no `ENOENT`.

None is contested.

## What the fix itself brings

- Critical, Important, Minor: none.
- No code made to pass a test: `src/` has no change, and no assertion was weakened.
- No place left that still states what the fix altered: D-75, the guideline and the skill `loop2-play` already said what the test now holds.

## The changed decisions, read whole

D-75, D-81, D-83, D-85, D-88, D-89, D-264, D-396, D-405 and D-417 were read whole at this head. None contradicts the change or the task's *Decisions in play*:

- **D-75, D-88:** the wait for the craftsman's project is gone and the set is named as the task gives it; the rationale says the adviser derived this and the game's author did not say it. The three scenarios of a lost answer have no earlier defect behind them, but the first sentence of D-75 names them in the set, so its "violates" line on a scenario with no defect does not reach them.
- **D-81, D-83, D-85:** the fourth level, the directory of its own and the fourth exemplar agree with the files and with `guidelines/testing.md`.
- **D-405:** the order agrees with `scripts/test.py` and its tests.
- **D-396:** only *Verification* changed, and it names what the measure checks; its two exceptions are those of `ALLOWED`.
- **D-417:** the inspection by an agent stays, and only a script outside the set of D-75 is a violation. Its *Rejected* turns down Playwright as a library for that inspection, not for the permanent tests, so it does not collide with D-690.
- **D-89, D-264:** the example and the rejected option agree with the new D-75 and D-81.

## Declined to judge

- The time and the 10 runs on GitHub: the orchestrator's.

## Checks

| Check | Result |
|---|---|
| `node --test tests/browser/screen-acts.test.mjs`, worktree of the head | 5 passed, 0 failed |
| the scroll scenario with `.tab-bar` `position: relative` | fails, as it should |
| the start of the local game with no `openssl` and no `.runs/local-start` | fails with the true reason |
| `npx eslint tests/browser`, `npx prettier --check tests/browser` | exit 0 |
| `check_instructions.py`, reviewed worktree | 0 errors, 0 warnings |
| `foundation_check.py`, reviewed worktree | 0 errors |

Not run: the full `npm test` (CI is the gate); the other two browser files again (the fix changes in them only `directory()` of their shared helper, and the author's run gave 32 of 32); the browser step on Linux. No check ran longer than 15 minutes. Free memory before the browser runs: 11 GB.

## Reach beyond the dispatch

None.

## Working copies

`.runs/review-whole-2/head` (worktree of 905abf80), removed with its directory.

## Unread material

None of this dispatch. The other gaps the report of the whole change lists stay as they stood: D-209, D-211 and D-276 in part, the end of the permission table of `guidelines/testing.md`, the end of `guidelines/coding.md`, the unchanged parts of the styleguide, and the invariants other than `node-test-selection`.

## Searches not found or unclear

None.
