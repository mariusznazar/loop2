Handoff: executor of slice 3 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-3-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-3/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 3 — What stays of a save of version 35, what a reset does to the camp, and the act „zostaw co najmniej N”

- **Goal:** (a) `carried-versions.test.mjs` carries `DOCUMENT_OF_35` (made by slice 1): the strict load refuses it as of another version, the camp programs of its characters stay, the campfire of the camp is extinguished, every character reads full satiety and nature energy. The tests that name version 35 as current name 36, `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs`, red since slice 2; `saved-game.test.mjs` gets 34 and 35 in its lists of other versions. (b) Reset: a reset of „Skrzynka” empties `camp.leaveAtLeast`; a reset of „Postacie” empties `camp.characters` and `camp.report`; a reset of „Mapy”, which empties the report on loops, empties `camp.report` too; the campfire burns on through every reset of a part. A reset changes a character's satiety in no other way here. (c) New `chest-leave.ts`: `setLeaveAtLeast(state, item, count)`, the player's act: a whole number from 0 to the chest's capacity, for every kind of item, one number for the kind, pieces kept one by one included; 0 takes the entry away; another number, an unknown item or the number that stands gives back the very state. Expeditions do not read it.

  Foundation entries, row 7: these entries stand in the foundation already, written before slice 1. The cases of `chest-leave.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/reset-scope.ts` · `src/browser/sim/chest-leave.ts` · `tests/sim/chest-leave.test.mjs` · `tests/sim/reset-scope.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:53-53` To do 11 · `.runs/task-cycles/praca-w-obozie/task.md:56-56` To do 14 · `src/browser/sim/types.ts:752-890` Character, Team, GameState · `src/browser/sim/chest-discard.ts` · `tests/sim/saved-game.test.mjs:280-320` the current version · `tests/sim/saved-game.test.mjs:764-930` other versions · Foundation entries, row 7
- **Model:** same — three concerns over eight files, the carrying of an untrusted document among them, and a reset that misses a field passes with no error
- **Risk:** none
- **Checks:** failing cases of the reset and of the act first; `npm test -- ` on each of the seven test files above; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** Slice 2

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — (new) What may work at the camp take from the chest? — D-1008

## Notes from earlier slices

- The load and the reader refuse only lower bounds of the camp numbers (D-386): a number to leave above the chest capacity or a satiety above its cap loads and reads as full. Setting the number to leave to 0 deletes its entry, since the load refuses 0.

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

- Foundation entries, row 7: `foundations/decisions.md:11206-11220` D-1008
