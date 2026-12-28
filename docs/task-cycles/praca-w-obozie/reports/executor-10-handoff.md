Handoff: executor of slice 10 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-10-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-10/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 10 — The open game saves the work of the camp every 5 minutes

- **Goal:** Since slice 8 each reading of the clock passes the camp's minutes too, with no loop as well. `state-store.ts` makes a moment of saving (`saver.moment()`) at a reading at which `state.camp` is no longer the one of its last such save, or of the start, and at least 5 real minutes of the clock's readings have passed since that save or the start; a moment for a map run ended in the same result is one save, not two. An empty team saves nothing by this. `game-saver.ts` is not touched: its one function stands at the limit of its size, and its rhythm of 30 seconds stays the manual run's. A card lost before a save loses nothing: the next return passes the missing minutes to the same state. `clock.ts` changes in its comments, which speak of earning loops alone. Tests of the clock red since slice 8, because time now passes at the camp with no loop, are mended to the new rule; so are other view tests that fail for that reason alone, named in the report as a reach. Nothing on the screen changes, so there is no walk.

  Foundation entries, row 12 · Foundation entries, row 20: these entries stand in the foundation already, written before slice 1. The cases of `camp-saving.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/view/state-store.ts` · `src/browser/view/clock.ts` · `tests/view/camp-saving.test.mjs` · `tests/view/clock.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/praca-w-obozie/task.md:56-56` To do 14 · `foundations/decisions.md:4137-4160` D-207 · `src/browser/view/game-saver.ts:85-150` GameSaver · `tests/view/state-store.test.mjs:1-90` how the store is built in a test · Foundation entries, row 12 · Foundation entries, row 20
- **Model:** same — a saving that comes too often or stamps a wrong moment loses minutes of the game
- **Risk:** none
- **Checks:** failing tests first; `npm test -- ` on `tests/view/camp-saving.test.mjs`, `tests/view/clock.test.mjs`, `tests/view/state-store.test.mjs`, `tests/view/game-saver.test.mjs`, `tests/view/standing-still.test.mjs`, `tests/view/page-earning-loops.test.mjs`, `tests/view/page-saved-game.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** Slice 9

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — D-242, the clock runs with no character in an earning loop — D-242
- Foundation entries, row 20 — D-207, a save every 5 minutes of the work at the camp — D-207

## Notes from earlier slices

- The load and the reader refuse only lower bounds of the camp numbers (D-386): a number to leave above the chest capacity or a satiety above its cap loads and reads as full. Setting the number to leave to 0 deletes its entry, since the load refuses 0.
- `CAMP` of `data/camp.ts` holds `fuelFactor` 12 and `lightMinutes` 480 (a lighting gives 8 hours; do not multiply the map's 60 by 12). D-1007 was corrected to say so.
- The load takes any well-formed action as the action under way at the camp, also one no camp program may hold, combat actions included; the camp's work must bear it without throwing.
- A satiety or nature energy above its cap reads as full.
- `camp-pick.ts` of slice 5 stands (commit 8e4bfdea): the result of the pick is a union of `{ action, minutes }`, a `CampStop` and null, and the camp's shared things go in one `CampStore` object.
- Mutation ranges hold at most 25 mutants each, without exception.
- `camp-landing.ts` of slice 6 stands (commits 0006cb6e, e6db9e88): `campLanded` ends an action; an action no camp program holds ends in nothing with no reason and does not throw.
- `camp-minutes.ts` of slice 7 stands (commit 3835a648): its functions return the next frame and change none given (invariant `simulation-inputs`, `foundations/invariants.md`, which binds your code too): write `frame = campCharacterMinute(frame, index, counted)`; a forgotten assignment loses the minute with no error.
- Where you run Stryker, count the mutants of a range before you run it, so that no run holds more than 25.
- Slice 8 stands (commit b40b1456): `loop.ts` passes the camp and the loops together; `campFrameOver` carries the frame over a loop's end; every whole minute gives a new state where the team has a character, so the identity of `state.camp` does not tell that the camp changed. A character stopped or sent out keeps its camp entry and action under way until something clears it.
- Time: the slice-8 measurement of 12 characters in loops on Las gave 4.2 s and 5.9 s on a computer another session used (the base alone 5.2 s then); the camp working for 30 days was not measured. Measure on a quiet computer (no other job in the queue, note the processor load); where a layout is over 5 s, repeat it when the computer is quiet before you call it over.
- Slice 9 stands (b4dc3e54, a357f94b). The identity of `state.camp` changes every whole minute (slice 8), also where nothing changed, so the *Goal*'s "no longer the one" cannot be read as identity alone: D-207 asks for a save where the work at the camp changed the game state. Compare what the camp holds.
- Two cases of `tests/view/clock.test.mjs` fail since slice 8 (lines 741 and 820), as the plan expects.

## Running on this computer (the human's limits; they bind every agent)

- Before any test run or build, check that at least 5 GB of memory is free. Tests run in 6 processes only when at least 10 GB is free (`heavy.py --free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the request runs it.
- Stryker runs on small fragments, at most 25 mutants at once.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another session builds and tests on this computer at the same time.

Return to me the short form your method gives and the report path.

## Entries of the rows named above, written before slice 1, with their ranges now

- Foundation entries, row 12: `foundations/decisions.md:10700-10751` D-242
- Foundation entries, row 20: `foundations/decisions.md:4137-4211` D-207

## Current ranges of the foundation entries your *Read* names (they hold where they differ)

- `foundations/decisions.md:4137-4211` D-207
