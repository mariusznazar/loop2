Handoff: executor of slice 7 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-7-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-7/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 7 — One game minute of the camp, and the counts of its report

- **Goal:** New `camp-minutes.ts`, not yet called by the game (slice 8 joins it with the loops). It works on a working copy private to one pass, whose values are still replaced whole, so no state given is ever changed. `campFrame(state)` opens it, `campFrameState(frame)` closes it, `campMinuteStarts(frame)` burns one minute of the campfire, not below 0, and `campCharacterMinute(frame, index, counted)` passes one minute of one character, in this order: satiety falls by the map's rate, not below 0; nature energy rises at the map's rate from 60 satiety up, only for an archetype that has it; an action under way loses a minute and at 0 lands through `campLanded` (slice 6); a character with none picks through `campPick` (slice 5). So an action started in one minute lands its whole length later, and one under way goes on whatever hunger or fire.
  - A character that stands picks again only where something its last pick read changed: the chest object or the list of its pieces, or the side of a number of `campPickReads` on which its satiety, its energy or the fire lies. The first minute of a pass always picks, so passes of one minute each are the plain minute-by-minute form.
  - Only `counted` minutes, those of a catch-up, of a character with an assigned camp program enter its line of `camp.report`: the minute itself, what was made, the practice of every action, and the minute of a stop under its reason. Equal reasons add up. An action that ended in nothing with a reason adds its own length to that reason, at most the minutes of the line not counted as a stop yet. Standing with neither action nor reason is no stop.
  - `body.ts` gets the fall of satiety and its rounding as one exported function that `bodyMinute` uses as well; a map run must not change. Satiety and energy are stepped each minute, never multiplied over a span.

  Foundation entries, row 1 · Foundation entries, row 3 · Foundation entries, row 6: these entries stand in the foundation already, written before slice 1. The cases of `camp-minutes.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/camp-minutes.ts` · `src/browser/sim/body.ts` · `tests/sim/camp-minutes.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:29-41` To do 3 to 7 · `.runs/task-cycles/praca-w-obozie/task.md:49-52` To do 10 · `.runs/task-cycles/praca-w-obozie/task.md:55-55` To do 13 · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-report.md:52-90` What costs, Recommendation · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:60-84` livedFor · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:342-437` frames, passMinutes · `foundations/decisions.md:8350-8371` D-193 · `foundations/invariants.md:176-185` simulation-randomness · `src/browser/sim/types.ts:752-890` Character, Team, GameState · `src/browser/sim/skills.ts` · `src/browser/sim/data/balance.ts` · Foundation entries, row 1 · Foundation entries, row 3 · Foundation entries, row 6
- **Model:** strongest — a read left out of the comparison gives another game than the open one, with no error
- **Risk:** none
- **Checks:** failing tests first; `npm test -- tests/sim/camp-minutes.test.mjs`, `npm test -- tests/sim/body.test.mjs` where it stands, `npm test -- tests/sim/map-run-repeatability.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; mutation test of `camp-minutes.ts` in parts of at most 25 mutants.
- **Depends on:** Slice 6

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — (new) How fast does time pass at the camp? — D-1002
- Foundation entries, row 3 — (new) What does a character at the camp do, and what stops its work? — without "and the stores" and "dressing a carcass and cooking" — D-1004
- Foundation entries, row 6 — (new) How long does fuel burn in the campfire of the camp, and when does nature energy come back there? — D-1007

## Notes from earlier slices

- The load and the reader refuse only lower bounds of the camp numbers (D-386): a number to leave above the chest capacity or a satiety above its cap loads and reads as full. Setting the number to leave to 0 deletes its entry, since the load refuses 0.
- `CAMP` of `data/camp.ts` holds `fuelFactor` 12 and `lightMinutes` 480 (a lighting gives 8 hours; do not multiply the map's 60 by 12). D-1007 was corrected to say so.
- The load takes any well-formed action as the action under way at the camp, also one no camp program may hold, combat actions included; the camp's work must bear it without throwing.
- A satiety or nature energy above its cap reads as full.
- `camp-pick.ts` of slice 5 stands (commit 8e4bfdea): the result of the pick is a union of `{ action, minutes }`, a `CampStop` and null, and the camp's shared things go in one `CampStore` object.
- Mutation ranges hold at most 25 mutants each, without exception.
- `camp-landing.ts` of slice 6 stands (commits 0006cb6e, e6db9e88): `campLanded` ends an action; an action no camp program holds ends in nothing with no reason and does not throw.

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

- Foundation entries, row 1: `foundations/decisions.md:11140-11154` D-1002
- Foundation entries, row 3: `foundations/decisions.md:11170-11188` D-1004
- Foundation entries, row 6: `foundations/decisions.md:11189-11205` D-1007

## Current ranges of the foundation entries your *Read* names (they hold where they differ)

- `foundations/decisions.md:8366-8388` D-193
- `foundations/invariants.md:176-186` simulation-randomness
