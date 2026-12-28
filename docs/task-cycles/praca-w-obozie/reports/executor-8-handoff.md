Handoff: executor of slice 8 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-8-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-8/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 8 — The camp and the loops pass their minutes together, in the open game and in the catch-up

- **Goal:** `passTogether` of `loop.ts` goes minute by minute: the campfire's minute first, then the characters in the team's order, each either at the camp (through `camp-minutes.ts` of slice 7) or in a loop, whose map run still goes at once to its end and has only the end taken in its minute. Never step the map run of a loop minute by minute with a new state. A character whose loop stops works at the camp from the next minute. A chest changed by a loop is seen in the same minute by the characters after it. `loop.ts` stays the one place that joins both; `camp-minutes.ts` never imports it.
  - `passLoops`: works with no loop too, for every team that has a character; with an empty team the clock goes to the reading as today. It counts nothing into `camp.report`. The pace of a manual map run does not reach the camp.
  - `catchUp(state, nowMs)`: the same with no loop; it counts into `camp.report`, a further return adding to the same line. A save time of null passes nothing.
  - `catchUpPart(state, fromMs, nowMs, minutes)`: the same catch-up for at most `minutes` whole minutes from `fromMs`, giving the clock it reached; `catchUp` is one such part with no limit, and parts one after another give the state of one whole catch-up, the report included. Slice 11 uses it.
  - `closeAwayReport` closes the report on loops and that of the camp at once; with both empty the very state.
  - A manual map run going on is not passed by the catch-up; the character of a manual map run, going or ended and waiting, does not work at the camp.

  Tests that said that with no loop nothing passes change because the requirement changed. Where another test fails because a character at the camp now grows hungry and eats or because the whole state is compared with its report, mend it here and name the file in the report as a reach. Failing view tests of the clock are left to slice 10 and named. `simulation-randomness.test.mjs` gets a case in which characters work at the camp with a flint and a thing kept piece by piece, under the same watch of every random source as its other cases, and a map run of the same seed draws the same.

  Foundation entries, row 1 · Foundation entries, rows 9-10 · Foundation entries, rows 12-13 · Foundation entries, row 16: these entries stand in the foundation already, written before slice 1. The cases of `camp-together.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word, and the comparison of the catch-up with the open game the line `invariant: catch-up-state`. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/loop.ts` · `src/browser/sim/camp-minutes.ts` · `tests/sim/camp-together.test.mjs` · `tests/sim/catch-up.test.mjs` · `tests/sim/loop.test.mjs` · `tests/sim/simulation-randomness.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:41-46` To do 7, 8 · `.runs/task-cycles/praca-w-obozie/task.md:55-55` To do 13 · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-report.md:66-90` Recommendation · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:342-437` frames, loops, passMinutes · `foundations/decisions.md:10572-10618` D-239, D-240 · `foundations/decisions.md:10665-10710` D-242 · `foundations/decisions.md:10926-10970` D-247 · `foundations/invariants.md:1178-1206` catch-up-state, catch-up-minutes, catch-up-death-moment · `src/browser/sim/types.ts:752-890` Character, Team, GameState · Foundation entries, row 1 · Foundation entries, rows 9-10 · Foundation entries, rows 12-13 · Foundation entries, row 16
- **Model:** strongest — the open game and the catch-up have to stay one computation, with loops, deaths and chest in one order
- **Risk:** none
- **Checks:** failing cases first; `npm test -- ` on `tests/sim/camp-together.test.mjs`, `tests/sim/catch-up.test.mjs`, `tests/sim/loop.test.mjs`, `tests/sim/loop-record.test.mjs`, `tests/sim/gear-transfer.test.mjs`, `tests/sim/pieces-transfer.test.mjs`, `tests/sim/weapon-wear-runs.test.mjs`, `tests/sim/over-limit.test.mjs`, `tests/sim/judging-record.test.mjs`, `tests/sim/fault-marks.test.mjs`, `tests/sim/simulation-inputs.test.mjs`, `tests/sim/simulation-randomness.test.mjs`; `npm test -- tests/view/clock.test.mjs` for its failures; through the queue `tests/balance/campaign.test.mjs`, `tests/balance/loop.test.mjs`, `tests/balance/agreement.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** Slice 7

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — (new) How fast does time pass at the camp? — D-1002
- Foundation entries, row 9 — simulation-randomness, held by `tests/sim/simulation-randomness.test.mjs` — simulation-randomness
- Foundation entries, row 10 — D-240, "and at the campfire of the camp" — D-240
- Foundation entries, row 12 — D-242, the clock runs with no character in an earning loop — D-242
- Foundation entries, row 13 — catch-up-state without "the stores", held by `tests/sim/catch-up.test.mjs`, and by `tests/sim/camp-together.test.mjs` from slice 8 on — catch-up-state
- Foundation entries, row 16 — loop clock, counts the minutes of the camp too — loop clock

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
- Foundation entries, row 9: `foundations/invariants.md:176-186` simulation-randomness
- Foundation entries, row 10: `foundations/decisions.md:10627-10654` D-240
- Foundation entries, row 12: `foundations/decisions.md:10700-10751` D-242
- Foundation entries, row 13: `foundations/invariants.md:1178-1187` catch-up-state
- Foundation entries, row 16: `foundations/glossary.md:254-259` loop clock

## Current ranges of the foundation entries your *Read* names (they hold where they differ)

- `foundations/decisions.md:10603-10626` D-239
- `foundations/decisions.md:10627-10654` D-240
- `foundations/decisions.md:10700-10751` D-242
- `foundations/decisions.md:10966-11011` D-247
- `foundations/invariants.md:1178-1187` catch-up-state
- `foundations/invariants.md:1188-1197` catch-up-minutes
- `foundations/invariants.md:1198-1207` catch-up-death-moment
