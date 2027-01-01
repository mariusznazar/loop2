# Report — slice 3 (executor)

**Status:** done with concerns

The concern: while `saved-game.ts` has the two type errors the slice's Goal announces, `node scripts/build.mjs` stops, so `npm test -- <file>` runs no test at all, not only the tests that save or load. Every `npm test` check of this and of later slices on this branch fails until the saved game knows the new fields (Slices 6-8).

## Commits and files

Commit `801a7c7efe3bf318d7de4d1439533dd39ac8fc6d` on `task/pierwsza-podroz-s3`, base `5772af3a2`.

| File | + | - |
|---|---|---|
| `src/browser/sim/data/balance.ts` | 2 | 0 |
| `src/browser/sim/fault-marks.ts` | 36 | 22 |
| `src/browser/sim/game.ts` | 26 | 18 |
| `src/browser/sim/journey.ts` | 32 | 4 |
| `src/browser/sim/outing.ts` | 20 | 10 |
| `src/browser/sim/rule-faults.ts` | 20 | 13 |
| `src/browser/sim/types.ts` | 21 | 3 |
| `tests/sim/journey-faults.test.mjs` | 155 | 0 |
| `tests/sim/journey-pace.test.mjs` | 109 | 0 |
| `tests/sim/journey-run.test.mjs` (outside *Change*) | 3 | 3 |
| `tests/sim/outing.test.mjs` (outside *Change*) | 3 | 3 |

New names for later slices: `GameState.journeyPace` (`JourneyPace`), `BALANCE.journeyPaces`, `setJourneyPace(state, pace)` in `journey.ts`, `GameJourney.farthest`, `GameJourney.ruleFaults` (type `RuleFaults`, `outing` always null), `Span.farthest`, `FaultInputs.mapId: MapId | null`.

## For the saved game (Slices 6-8)

- `tsc -p tsconfig.browser.json` gives two errors, both in `src/browser/sim/saved-game.ts`: line 2285 (`farthest`, `ruleFaults` of the journey) and line 2820 (`journeyPace`). None in `carried-save.ts`.
- The strict load refuses a saved state that holds a journey with `farthest` and `ruleFaults`: probed, the same paused journey loaded once the two fields were deleted from the document (with `journeyPace` already tolerated by the probe patch below).

## Checks

Red runs, before the implementation (`setJourneyPace` an empty stub, build clean):

- `npm test -- tests/sim/journey-pace.test.mjs`: exit 1, 6 of 7 failed on assertions (the one passing case says the journey's pace does not reach a map run, true of the stub).
- `npm test -- tests/sim/journey-faults.test.mjs`: exit 1, 7 of 7 failed.

After the implementation, the `npm test` form: exit 1 for each of `journey-pace`, `journey-faults`, `fault-marks`, `fault-marks-kept`, `journey-run`, `player-map-run-pace`, every one at the build on the two type errors, no test reached.

So I compiled with `node node_modules/typescript-compiler/bin/tsc -p tsconfig.browser.json --noEmitOnError false` (exit 2, the two errors) and ran each file with `node --test <file>`:

| File | Built simulation as compiled | With the probe patch |
|---|---|---|
| `journey-pace` | exit 0, 7 pass | — |
| `journey-run` | exit 0, 21 pass | — |
| `player-map-run-pace` | exit 0, 12 pass | — |
| `journey-faults` | exit 1, 6 pass, 1 fail (my test's wrong minute, corrected) | exit 0, 7 pass |
| `fault-marks` | exit 1, 10 fail | exit 0, 18 pass |
| `fault-marks-kept` | exit 1, 15 fail | exit 0, 18 pass |
| `outing` (changed) | exit 1, 2 fail | exit 1, 1 fail |

- The probe patch edited only the built `dist/browser/sim/saved-game.js`, so that `savedGame` leaves out `journeyPace` and the load adds `journeyPace: 1`. No source was patched; `dist` is removed.
- The corrected case of `journey-faults` („Wędruj” covers): the camp is revealed, so „Eksploruj” can start only after the first step of 5 minutes, and the mark stands at minute 20, not 16. It loads no save, so the patch does not bear on it.
- `outing`: one of the two failures was the old assertion that a journey has no marks (rewritten, see below). The one left, "the game after the acts of a journey is saved and loads back with them", is the saved game.
- On the base (copy of `5772af3a2`, tsc exit 0): `fault-marks` exit 0 (18), `fault-marks-kept` exit 0 (18), `outing` exit 0 (21). So their failures come from this slice, through the saved game not knowing the new fields, as the Goal announces for `saved-game*` and `carried-*`. The Goal does not name `fault-marks*` or `outing`, although they save and load too; `fault-marks*` are in this slice's *Checks*.

Other checks, all on the final sources (a comment was re-wrapped after the test runs):

- `npx eslint` on the changed files: exit 0. `npx prettier --check` on them: exit 0.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over a threshold.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. It prints one `listed:` line on `design-token-contrast` (`foundations/invariants.md:508`), about a file this slice does not touch.
- Not run: `npm test` as a whole and any directory of tests (handoff); `journey-beside.test.mjs` and other tests that read the changed code but are neither changed nor in *Checks*. Among them, those that save or load are expected to fail until Slices 6-8.

No long measurement left to the orchestrator.

## Own-work check

- Requirement most likely missed: "the marks are judged anew in the very minute in which the character steps on a tile of a land that suppresses other skills". Check: I replaced `search.reach.suppressed !== suppressedHere(run)` with `false` in the built `fault-marks.js` and ran `journey-faults`: that one case failed (6 pass, 1 fail); the file was restored.
- Second: the 15 seconds at the journey's pace and not the maps'. The case at pace 2 (not standing at minute 29, standing at 30, with the maps' pace at 1) would fail on `state.pace` of the game.

## Walk

The slice's plan leaves the walks to Slice 25, so I walked nothing. What a player would see once the page knows the fields: rule marks in a journey and its own pace. Until a later slice, the screen of a journey reads `pace` of the shown state (now the journey's), and a switch there that calls `setPace` would change the maps' pace instead; the page has to call `setJourneyPace` for a journey.

## Choices

- The journey holds `RuleFaults`, the shape of the game state, with `outing` null. Rejected: the entries alone (`RuleFaults["rules"]`), which needs wrapping on the way into and out of the shown state. Cost if wrong: a field that is always null reaches the saved game; Slices 6-8 change it there.
- `journeyShown` puts `journeyPace` into `pace`, and `besideJourney` restores the maps' pace. Rejected: each reader of the pace asking whether a journey is shown. Cost: an act through `inJourney` that calls `setPace` has no effect.
- `farthest` is tracked per minute in `passMinutes` and handed back in `Span`. Rejected: reading it after the span (skips tiles), or a field on `JourneyRun` or `RunRecord` (touches map runs and their save). Cost: one field of `Span` that is 0 for map runs.
- `FaultInputs.mapId` null marks a journey, and `judgeRuleFault` then gives the condition faults alone. This also leaves out the fault of a carcass no list brings (D-1315), as "two reasons only" says. Rejected: filtering the kinds in `fault-marks.ts`, which would leave `standingMarks` and `faultInSight` to repeat the filter.
- `setJourneyPace` is in `journey.ts`, not beside `setPace` in `game.ts`.

## Changed tests

No invariant test changed.

- `journey-run.test.mjs`, "real time passes to a journey in parts as in one": it set the maps' `pace: 2`; the task gives the journey its own pace, so it sets `journeyPace: 2` and its title says "by the pace of journeys".
- `outing.test.mjs`, formerly "a journey shows no mark at a rule...": the task (To do 9) puts marks into a journey, so it now asserts that the shown marks are the journey's and that the map run's stay as they were.

## Other places that state what changed

Searched the tracked files for "journey has/does no", "no marks", "pace of the game", `.pace`, and in `foundations`, `.claude`, `guidelines` for "tempo gry", "journey ... mark", "farthest". Changed, all inside *Change* or the code it changed: the comments of `journeyShown`, `passJourneyTime`, `fault-marks.ts`, `rule-faults.ts`, `GameState.pace` and `GameState.ruleFaults`, and the removed comment of `faultSearchOf`. Only named, outside *Change*: `foundations/decisions.md` near line 15177 (D-317, "shortens with the pace of the game"), where a journey's scene takes the journey's pace through the shown state; I did not judge that it needs a change. The view readers of `state.pace` (`run-header.tsx`, `clock.ts`, `scene-*.ts`, `world-area.tsx`) belong to the page slices.

No code was taken over; no repeat.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, as section 1 of the method gives.
- `foundations/decisions.md` D-425 (thresholds of size, before growing `game.ts`).
- `rule-conditions.ts`, `dressing.ts`, `data/lands.ts`, `reset-scope.ts` (by search), `programs.ts` (the calls of `rejudgedFaults`), `outing.test.mjs`, `journey-run.test.mjs`, `journey-beside.test.mjs` (passages): to see what the marks of a journey meet. A reset other than „Wszystko” spreads the state, so it keeps `journeyPace` with no change.
- `scripts/build.mjs`, `scripts/test-node-file.mjs`: to find why `npm test` ran no test.

## Working copies

One, `.runs/slice-3/.runs/executor-3/` (logs, an edit script, two probes, a copy of the base in `base/`): removed by its full path.

## Notes on the process

- One command of mine started with a `cat` that waited for input, so it hung about 14 minutes until I stopped it; it had changed nothing and started no test.
- I staged with `git add -A` in the slice's worktree; the commit holds only the eleven files above.

## Unread material

`task.md` and `foundations/decisions.md` were read in the passages the handoff names only; `guidelines/coding-content-data.md`, `coding.md`, `coding-simulation-module.md`, `testing.md` and `src/browser/AGENTS.md` whole. `types.ts` was read in the passages I changed and those around them, not whole; so were the two tests outside *Change*. `game.ts` and the other changed source files were read whole, `game.ts` through its saved output.

## Searches not found or unclear

- The slice's *Checks* are `npm test -- <file>`, which cannot run while the Goal's allowed type errors stand.
