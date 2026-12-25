# Fix of the red CI run: the one-button end window

**Status:** done.

**Commit:** `03c7ad68` on `task/mapy-rzemieslnika`, on top of `de6a99a3`, not pushed. `tests/browser/end-window.test.mjs` 4 added, 0 removed. No product code changed.

**Finding:** CI part 4 (`.runs/ci-part4.log`, lines 136-149): `with one map opened its button stands beside Restart on a phone`, `599 !== 543`.

## Cause

At 360 px the button row of the window has 318 px, and „Restart”, „Zakończ”, „Otwarte: Las →” and the two gaps need 317.64 px on Windows: 0.36 px spare. Probe `ci-fix-probe.test.mjs` beside this report, run locally on the one-map window:

| Page width, extra letter spacing | Button tops, with the wrapper | Button tops, wrapper removed from the page |
|---|---|---|
| 360, none | 599 599 599 | 599 599 599 |
| 359, none | 543 543 599 | 543 543 599 |
| 358, none | 543 543 599 | 543 543 599 |
| 360, 0.1px | 543 543 599 | 543 543 599 |
| 600, 0.1px | 547 547 547 | 547 547 547 |

The second row reproduces the CI's two values. The window wraps the same way with and without the wrapper my change added, so a window with few buttons is laid out as before, and the fault is in the test. That the runner's text is wider is an inference from this and the CI numbers; I did not run Linux and did not measure its widths.

## Fix

The case sets a page 600 px wide, still the phone layout, where the three buttons have over 200 px to spare. The list of many takes a row of its own at any width, so the case still catches it. Rejected: asserting that the wrapper's `display` is `contents`, which holds the means and not what the player sees. Cost if wrong: the case no longer looks at 360 px, where the row depends on the font, before this task as after it.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/browser/end-window.test.mjs`, selector broken (`:has(> :nth-child(3))` removed) | 1 | the one-button case fails, `547 !== 491` |
| the same, selector restored | 0 | 4 pass |
| the same, with `letter-spacing: 0.5px` added to the window's buttons for this run | 0 | 4 pass |
| `npm test -- tests/quality/test_quality_invariants.py` (shared queue) | 0 | 8 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

The full gate was not run, and nothing was run on Linux.

**Walk:** none, since the fix changes a test only and nothing a user sees.

## A correction to the slice report

`executor-19-report.md` says one opened map gives one row with „Restart” and „Zakończ” at 360 px. That holds on this computer by 0.36 px; with wider text, as on the runner, „Otwarte” stands one row below, as it did before this task.

## Other places that state what changed

`none`. **Unread material:** none; of the CI log I read lines 77-153. **Searches not found or unclear:** none.

## Working copies

`.runs/executor-19/` (the probe, a kept copy of the stylesheet, logs), removed by full path. The stylesheet was restored after both temporary edits; `git status` was clean after the commit.
