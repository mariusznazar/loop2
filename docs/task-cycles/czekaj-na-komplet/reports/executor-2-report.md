# Executor report: slice 2 — The view reads a loop's run through one function that may give none

**Status:** done with concerns

The concern: the branch of a loop with no run (the text „czeka na komplet”) is written but not reachable and not tested in this slice. No loop holds no run until Slice 5 adds the waiting shape. See "Own-work check" below.

## Commit and files

- Commit: `3678c6639` on `task/czekaj-na-komplet` (not pushed; the branch has no upstream).
- Files changed (5 files, 39 insertions, 6 deletions):
  - `src/browser/sim/loop-state.ts`: new file, 19 lines. Exports `runOfLoop(loop)`, typed as `MapRun | null` and returning `loop.run`, and `mapOfLoop(loop)`, typed as `MapId` and returning `loop.run.mapId`.
  - `src/browser/view/team-lines.ts`: `loopLine` reads the loop through `mapOfLoop` and `runOfLoop`. Where no run is given it returns `Pętla: {mapa} · czeka na komplet`; with a run the text is unchanged. Import added.
  - `src/browser/view/send-lines.ts`: `stateOutsideCamp` reads the loop the same way and adds ` · czeka na komplet` where no run is given. Import added.
  - `src/browser/view/trip-plan.tsx`: `type Side = "take" | "bring";` in place of `keyof TripPlan`, with a comment saying why.
  - `guidelines/coding-simulation-module.md`: one row added to the table of files, `src/browser/sim/loop-state.ts | copy | —`, placed before `loop.ts`.

## Checks run

- `npm run build`: exit 0 (run through `.runs/heavy/heavy.py`; log at `.runs/executor-2/build.log`).
- `node --test --test-concurrency=2 tests/view/team-lines.test.mjs tests/view/send-lines.test.mjs tests/view/trip-plan.test.mjs tests/view/trip.test.mjs`: exit 0, 50 tests, 50 pass, 0 fail, 0 skipped (log at `.runs/executor-2/node-tests.log`).
- `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`: exit 0, 2 tests OK (log at `.runs/executor-2/table-test.log`).
- `npm run typecheck` (extra, not in the slice's *Checks*): exit 0 (log at `.runs/executor-2/typecheck.log`).
- Not run: `python -B .the-way/elements/common/foundation_check.py` (not in this slice's *Checks*; `src/browser/sim/loop-state.ts` falls under the part simulation, `src/browser/sim/**` in `foundations/part_map.md`, so it is claimed). Full suite `npm test`: not run, as the handoff forbids it.
- No test was written first. The slice is a refactor with no change of behaviour, so no failing test was expected (test-first does not fit, per the method's section 2).

## Own-work check

- Requirement: no change of what the player sees. Check: the existing tests of `team-lines`, `send-lines`, `trip-plan` and `trip` pass unchanged (50 of 50), and the build and typecheck pass. Result: passed.
- Requirement: where no run is given, `loopLine` and `stateOutsideCamp` say `Pętla: {mapa} · czeka na komplet`. No test runs this branch. Today no `EarningLoop` has `run` null, and `mapOfLoop` reads `loop.run.mapId`, so a null run would throw in `mapOfLoop` before the sentence is built. Mutation check: inverting `=== null` in either function would not be caught by any test. This is a gap that Slice 5 has to close with its waiting-loop shape and tests.

## Choices made

- `mapOfLoop` reads `loop.run.mapId` and does not add a map field to `EarningLoop` now. Rejected: adding a `mapId` field or a `waiting` key here. Cost if wrong: none for the player today. The shape change belongs to Slice 5, which the plan gives it. If a run-less loop is built before Slice 5, `mapOfLoop` throws.
- `Side` is `"take" | "bring"`, with a comment explaining it. Rejected: keeping `keyof TripPlan`, which would admit the `waitForAll` key of Slice 3. Cost if wrong: none.
- The new sim file's status in the table is `copy`. Rejected: `do not copy`, since nothing in the file marks it as an exemplar's odd case. The convention for a new sim module is not written in the guideline, so this is a guess at the convention; the table test passes with it.
- Code comments and identifiers are in English, per the product's language rule.

## Reaches beyond the dispatch

- `.runs/task-cycles/czekaj-na-komplet/plan.md`: searched by `grep` for `mapOfLoop`, `runOfLoop` and `czeka na komplet`, not read whole. The Goal of the plan's Slice 5 (the section with `EarningLoop is a union`) gives the waiting shape `waiting: { mapId, seed, sinceMs }`, so the map of a loop with no run comes with Slice 5. I read the Goal lines of Slices 4 to 6 through `sed`, not the rest of the plan.
- `guidelines/styleguide-browser-view.md`: read whole (1373 lines, in three reads), since the dispatch names it whole.
- I did not read `executor-1-report.md` or any other file of the record directory, as the handoff forbids.

## Other places that state what changed

- Search: `loopLine` and `stateOutsideCamp` names across `src` and `tests` (`rg`); the callers are `character-screen.tsx`, `team-cards.tsx`, and `tests/view/team-lines.test.mjs`. The signatures are unchanged, so no caller changes.
- Search: `git grep -n "czeka na komplet" -- ':!.the-way'` (a literal search, not a whitespace-tolerant `rg -U`). Hits: the two changed product files (`send-lines.ts:97,108`, `team-lines.ts:107`); and in `foundations/decisions.md` lines 10331, 10338, 10810, 12538 and 12544, which state the future sentence of the decisions already recorded by the foundation stage. Changed: none; the decisions describe the intended behaviour and stay as they are.
- Changed in the table of `guidelines/coding-simulation-module.md`: the row for the new file, which the slice names.
- No place states a count, a name, a list or a path that this change alters beyond that row. Result: nothing else to change.

## Defects left uncorrected

- none noticed in the changed files.

## Unread material

- none. Every file the dispatch names was read; `types.ts:733-757` and the two decision passages were read at their ranges, `D-505` at `decisions.md:12515-12526`.

## Searches not found or unclear

- The convention for the status of a new simulation module in `coding-simulation-module.md` is not written down. I chose `copy`; the handoff does not settle it.
- Which map a loop with no run goes to: not found in this slice's text. The plan places it in Slice 5 (`waiting.mapId`).

## Working copies

- No worktree, clone or script copy was made. The only files this run wrote outside the product are the logs under `.runs/executor-2/` (`build.log`, `node-tests.log`, `table-test.log`, `typecheck.log`), which stay there as the run's record. Nothing needed removing.
