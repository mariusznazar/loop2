# Fix report: the finding of the review of the return step

**Status:** done

## Findings

**1. The assertion the step adds cannot fail: fixed, in the test.** The map run of the fixture now changes what is drawn.

- The fixture's program is `explore` then `wander`, taken to minute 100 (before: `explore` alone, minute 30, one revealed tile). The comment "far enough for more than one tile to be revealed" is now true and stays.
- First case: two preconditions, that the 200 minutes changed the small line and the small drawing, before the large ones are compared with them.
- Second case: the hovered tile is a revealed one beside the character's, and the line of the window must differ from the one before the hover.

D-1100 *Verification* is unchanged: the parts the finding names are now held by these two cases, so the parts list of the return report stands. The return report's claim for "the drawing and the line in the window follow the map run" was false at `b53c93dee` and holds from this commit.

## Files and commits

`cf620659dfab46a2c081f893b51d4e726506fbdb` test: make the cases of the large map fail for a window that does not follow the map run.

| File | + | - |
|---|---|---|
| `tests/view/map-window.test.mjs` | 35 | 9 |

## Checks

Each run of the test is `npm run build`, then `node --test --test-concurrency=2 tests/view/map-window.test.mjs`. The probes changed `src/browser/view/map-card.tsx`, restored by `git checkout` after each.

| Code | Exit | Result |
|---|---|---|
| head | 0 | 12 pass |
| `review-return-probe-frozen-line.patch` | 1 | 2 fail: the first case ("the line of the window follows it too") and the second ("the line gives the hovered tile") |
| `review-return-probe-frozen-state.patch` | 1 | 1 fail: "the large drawing follows the map run" |
| the window's line ignores the hover (`tileLine(state, null)` in `MapWindow`) | 1 | 1 fail: "the line gives the hovered tile, not the character's" |
| head again, probes restored | 0 | 12 pass |

| Command | Exit |
|---|---|
| `npx --no-install prettier --check src tests` | 0 |
| `npx --no-install eslint tests/view/map-window.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |

Not run: the full `npm test` and `tests/browser` (the computer's rules leave the full gate to CI), `tests/quality` and the rest of `tests/view` (one test file changed).

## Own-work check

The requirement: "To do" 4 of the task, that the drawing and the line in the window change with the map run and the line gives the hovered tile. The check: the three broken builds above, each of which fails.

## Walk

None: the fix of a review's findings reports no walk, and no behaviour changed.

## Reaches beyond the dispatch

none

## Working copies

`.runs/author/` of the worktree (a script that printed the map run of two programs, the edit script, the logs of build and tests): removed by its full path before this return. The probe patches are the reviewer's, left in `reports/`.

## Other places that state what changed

none: the fix changes the fixture and assertions of one test file, which no other file states.

## Defects left uncorrected

none

## Unread material

none

## Searches not found or unclear

none

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| The map run is moved by a program that wanders | patching the character's tile into the state, as the reviewer's moving-run patch does | the preconditions fail if the simulation's wandering changes, and name why |
