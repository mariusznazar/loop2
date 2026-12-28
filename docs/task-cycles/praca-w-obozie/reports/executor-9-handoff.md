Handoff: executor of slice 9 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-9-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-9/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 9 — A character comes back from a map with the satiety and nature energy of its last completed run, and leaves with its action broken off

- **Goal:** In `camp-state.ts`:
  - `returnedToCamp(state, characterId, run)` writes the run's satiety and nature energy into the character's entry of `camp.characters`; `leftCamp(state, characterId)` sets its action and its stop to none and changes nothing else, so only the time of the action is lost, the ingredients having never left the chest.
  - `send` and `startLoop` use `leftCamp`. `end` („Zakończ”) uses `returnedToCamp` only where the run ended was completed; after a death or before an end the values the character left with stand. „Restart” writes nothing, so what counts is the run standing at „Zakończ”.
  - `takeEnd` of `loop.ts` uses `returnedToCamp` at each completed run of a loop, so whoever stops the loop, the player or a death, the character has the values of its last completed run, or those it left with where there was none. A death writes nothing.
  - `reset-scope.ts`: a reset of „Mapy” that closes a completed run waiting for „Zakończ” writes its values the same way.
  - Every map run starts with full satiety, temperature, health and nature energy, whatever the camp says: true today, held by a test here.
  - Work starts in the first minute after „Zakończ” or the end of a loop, in a catch-up too.

  Foundation entries, row 4 · Foundation entries, row 13: these entries stand in the foundation already, written before slice 1. The cases of `camp-return.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word, and the comparison test the line `invariant: catch-up-state`. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/camp-state.ts` · `src/browser/sim/game.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/reset-scope.ts` · `tests/sim/camp-return.test.mjs` · `tests/sim/camp-together.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:42-47` To do 8 · `src/browser/sim/types.ts:480-620` MapRun · `src/browser/sim/types.ts:752-890` Character, Team, GameState · `src/browser/sim/closed-outings.ts` · `tests/sim/understanding-fixture.mjs` · Foundation entries, row 4 · Foundation entries, row 13
- **Model:** same — five places where a character leaves or returns, and a missed one gives a full character
- **Risk:** none
- **Checks:** failing tests first: completed, death, „Zakończ” before the end, „Restart” then „Zakończ”, a loop stopped by the player and by a death, with and without a completed run, the same through a catch-up; `npm test -- ` on `tests/sim/camp-return.test.mjs`, `tests/sim/camp-together.test.mjs`, `tests/sim/catch-up.test.mjs`, `tests/sim/loop.test.mjs`, `tests/sim/reset-scope.test.mjs`, `tests/sim/flow.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`. Then the proofs of the whole simulation, results in the slice's report:
  - Comparison test, in `camp-together.test.mjs`: one long catch-up against the same minutes as passes of one minute each through `passLoops`, on several seeds and mixed teams (working, standing, in loops that stop on the way, two characters after the same thing), over enough minutes for the fire to go out and hunger to come: chest, its pieces, campfire, characters, practice and resurrection identical; and against one-minute parts of `catchUpPart` the report identical too.
  - Time, by a script in the slice's directory under `.runs/`, not in the tree: 12 characters, 30 days, in Node, through the queue with no other job: all at the camp with supplies topped up, all at the camp with a real chest (whole, and in one-minute passes as the plain form), all in loops on Skraj lasu, half and half. Three runs each. Over 5 s in a whole catch-up of any layout: stop with status `blocked` and the numbers; the limit is never raised.
  - Map runs unchanged: `sweep` before on the base and after, as the section "A rebuild of the simulation" of `.claude/skills/loop2-balance/SKILL.md` (lines 710-761) gives, in the background through the queue, the files compared with `cmp`.
- **Depends on:** Slice 3 · Slice 8

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — (new) In what state of body does a character enter a map run? — the first sentence — D-1005
- Foundation entries, row 13 — catch-up-state without "the stores", held by `tests/sim/catch-up.test.mjs`, and by `tests/sim/camp-together.test.mjs` from slice 8 on — catch-up-state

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

- Foundation entries, row 4: `foundations/decisions.md:7343-7357` D-1005
- Foundation entries, row 13: `foundations/invariants.md:1178-1187` catch-up-state
