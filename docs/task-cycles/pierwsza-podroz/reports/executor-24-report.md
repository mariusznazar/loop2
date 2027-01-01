# Slice 24 — executor report

**Status:** done with concerns

The concern: the slice changed files outside its *Change* (listed below), because the new type and the new refusal broke them.

## Commit and files

Commit `c98f0d1a5b2a4c3808f0b12f5691b4c5b900b99c` on `task/pierwsza-podroz-s24`, base `d576b64dd`. Not pushed.

Added/removed lines:

- `src/browser/sim/`: function-acts.ts 5/4, function-uses.ts 3/3, game.ts 18/17, hints.ts 2/1, journey.ts 67/17, made-here.ts 3/1, outing.ts 2/6, program-check.ts 2/2, programs.ts 9/9, tutorial.ts 3/2, types.ts 5/2
- `src/browser/view/`: end-window-lines.ts 3/24, run-header.tsx 2/2, run-screen.tsx 2/2, send-lines.ts 1/1, tutorial-tracker.ts 1/2
- `tests/sim/`: closed-outings 1/1, journey-fixture.mjs 4/1, journey-opening 14/1, outing 4/1, reset-scope 6/2, simulation-inputs 8/1
- `tests/view/`: camp-picture 2/1, game-saver 1/1, journey-address 2/1, journey-program 1/1, journey-strip 1/1, page-reset-scope 4/2

Outside the slice's *Change*:

- Product: `outing.ts`, `function-uses.ts`, `made-here.ts`, `program-check.ts`, `run-header.tsx`, `run-screen.tsx`, `send-lines.ts`, `tutorial-tracker.ts`. The type check (or, for `run-screen.tsx`, ESLint on a cast that became unnecessary) failed without them; `outing.ts` also held a comment and a cast that the new type made false.
- Tests: all test files above except `journey-fixture.mjs` and `journey-opening.test.mjs`.

## Checks

All on the final code unless said otherwise.

- `node --test --test-concurrency=2` on the changed test files and the slice's Node *Checks* (headquarters-screen, journey-opening, journey-run, journey-beside, outing, tutorial, journey-page, journey-clock), plus simulation-inputs and import-cycles: exit 0, 294 of 294. Run after `npm run build`, and not through `npm test -- <file>`. This was before the `run-screen.tsx` edit.
- `tests/view/journey-screen.test.mjs`, `tests/view/journey-end-window.test.mjs` after the `run-screen.tsx` edit: exit 0, 24 of 24.
- `npm test -- tests/invariants/test_simulation_type_check.py`: exit 0 (before the `run-screen.tsx` edit).
- `npx tsc -p tsconfig.browser.json --noEmit`: exit 0.
- `npm test -- tests/quality/test_quality_invariants.py` (ESLint, formatters): exit 1 first (`run-screen.tsx:585` unnecessary type assertion), exit 0 after the fix.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- New test seen failing: `npm test -- tests/sim/journey-opening.test.mjs` with the guard of `startJourney` disabled: exit 1, only "no journey starts while the journeys are not open" failed. Guard restored: exit 0, 9 of 9. Writing the test first was not possible, because the build already failed on the changed type.
- Not run: the whole suite and any directory of tests (handoff); mutation testing (the reviewer's, D-94); no browser walk.

Failures on the way, all caused by this slice and repaired:

- The first run of the test files that start a journey: 403 passed, 22 failed. 19 failed with "startJourney: the journeys are not open". The other three came from the same change: `journey-address` and `journey-strip` took the shared fixture as the state before the journeys open, and `outing` used `end` to drop a journey.
- After the fixtures were changed, `reset-scope` failed 2 cases: with `forestDeep` solved a reset of „Odkrycia” keeps „Idź — obóz” (D-118). It now solves the map only for the start of the journey.
- `simulation-inputs` failed on the same refusal. My first search for affected files had left it out.
- Some `tests/quality` and `npm test` runs went through the queue in the foreground, not in the background as the handoff says.

## Own-work check

Requirement: code written later that reads a map of a journey does not compile. Probe `src/browser/sim/zz-probe.ts` reading `state.run?.mapId`: `tsc` exit 1, "Property 'mapId' does not exist on type 'ShownRun'". The probe was removed.

## Behaviour a user sees

None altered. The slice changes types, and the new refusal of `startJourney` is reached only while the journeys are closed, when the page of a journey does not open (D-281). No walk; the walks are Slice 25's.

## Choices, with the way rejected and the cost if wrong

- Acts on the run and its copy (`requireRun` of `function-acts.ts` and `programs.ts`, `setProgram`, `checkProgram`, `checkFunctionContent`) accept `ShownRun`: the screen of a journey uses them. Rejected: `mapRun` there, which would refuse the edits in a journey.
- `programs.ts`: `requireMapRun` is renamed to `requireRun`, since it takes a journey too.
- `restart`, `end`, `settleDeath`, `settleCompletion`, `passRealTime`, `advanceMinutes`, `writeFirstRule`, the start of the tutorial and the mark `pausedForTutorial` read `mapRun`. On a shown journey `end` and `restart` now throw "there is no map run", and `settleDeath`, `settleCompletion`, `advanceMinutes` do nothing. `clock.ts` settles a journey by `settleJourneyDeath`. Cost if wrong: a caller that settled a shown journey by the map run's function would settle nothing.
- The merged function is `journeyRestartShortage(state, journey)` in `journey.ts`, returning what is missing. It and `departed` share `measuredAtCamp`; it and `restartJourney` share `restartOf`. The view keeps only the sentence. The old view code answered null for a character that the team does not list; the merged code asserts that it is listed, as `restartJourney` did.
- `shownRun` stays, though it now only returns `state.run`: removing it would touch its callers in the view.
- `tests/sim/outing.test.mjs`: "left no journey" is now provoked by an act that drops the run, and a new assertion says `end` refuses a journey. Cause: the *Goal* (what needs a map run takes it by `mapRun`).

## Plan against code

The stand-in list of screen kinds in `tests/view/headquarters-screen.test.mjs` already held `journeyPage` and `journey` on the base, and the file passes (71 of 71) unchanged.

## Other places that state what changed

Searched with `git grep` over `src`, `tests`, `foundations`, `guidelines` and `.claude`: "typed as", "requireMapRun", "journeyRestartMissing", "the journeys are not open", "null = no map run", "as a map run alone", "shownRun". Changed: the comment of `shownRun` and the cast with its comment in `journeyShown` (`outing.ts`), the comment of `GameState.run` (`types.ts`), the comment of `startJourney` (`journey.ts`). The casts in `carried-closing.ts` build partial objects and stay. Nothing else found.

Code taken over: the holder rule and the height at the camp, merged as the *Goal* asks. No other repeat met.

## Reaches beyond the dispatch

- The code of the files listed as outside *Change*, and the failing tests, to repair the breakage.
- `~/` rule files on scripts and git, which a hook requires before such a command.

## Working copies

`.runs/slice-24/.runs/executor-24/` held edit scripts and test logs; removed. No worktree or clone made. The probe file stood in `src/browser/sim/` and was removed.

## Unread material

`task.md`: lines 1-60 read, the passage the slice names whole. `walkthrough.md` and `ui_check.md` not read, since no screen or behaviour changes. `plan.md`: not opened; the handoff carries the section.

## Searches not found or unclear

none
