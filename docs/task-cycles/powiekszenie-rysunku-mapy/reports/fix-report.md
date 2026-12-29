# Fix report: the findings of the whole review

**Status:** done

## Findings

1. **Important, fixed.** `tests/view/map-window.test.mjs` has a new case: it builds the game with `createGameView` on the run screen, opens the window, follows the address to Siedziba and back, and reads that no window stands. It carries the `decision: D-1100` line of the sentence on leaving. *Verification* of D-1100 needs no change, since this part is now held.
2. **Minor, fixed.** The comment of the phone block in `src/browser/run-screen.css` names D-396.

## Files and commits

Range from the reviewed head `54455f7043d2b99f951883e9f00c5e13859ed943`. Commit `e5605d8d4b348cedae3e2b9c0a597a8c66fc4cab` "test: :white_check_mark: hold that leaving the screen closes the window of the large map", not pushed.

| File | Added | Removed |
|---|---|---|
| tests/view/map-window.test.mjs | 69 | 1 |
| src/browser/run-screen.css | 3 | 3 |

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/view/map-window.test.mjs`, first run of the new case: 11 passed, 1 failed, a React update outside `act` from the case's own `view.dispose()` | 1 |
| the same with `runScreen.leave();` removed from the built `dist/browser/view/run-entry.js`: the new case fails with "expected null, got the map window"; the built file was then restored | 1 |
| the same after `dispose` was wrapped in `inAct`: 12 passed | 0 |
| `eslint tests/view src/browser` | 0 |
| `prettier --check src tests` | 0 |
| `foundation_check.py`: 0 errors; `check_instructions.py`: 0 error, 0 warn | 0 |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"` (shared queue): 4533 passed | 0 |

The probe of the missing call ran before `dispose` was wrapped; the assertion it failed on was not changed afterwards.

Not run: the full gate (`npm test`), by the handoff; `tests/quality` and `tests/browser`, since the fix changes a test case and a CSS comment. They are left to CI.

## Own-work check

Requirement: D-1100, the window closes when the player leaves the screen of the map run, held through the game and not through the screen's method. Check: the probe above, which removes the one call; the new case failed, and passed with the call in place. The other case named "leaving the screen" passes with the call removed, as the finding says.

## Walk

The fix of a review's findings reports no walk.

## Reaches beyond the dispatch

none

## Working copies

`.runs/author/` (the edit script, a copy of the built `run-entry.js`, a test log): removed.

## Other places that state what changed

none

## Defects left uncorrected

Some older `@media (width < 1280px)` blocks of `src/browser/run-screen.css` have comments that do not name D-396, as the review notes under finding 2. They are outside the task.

## Unread material

`reports/review-whole-acts-probe.test.mjs` was not read; the handoff allows it and does not require it. `reports/review-whole-wiring-probe.txt` and the findings file were read whole.

## Searches not found or unclear

none
