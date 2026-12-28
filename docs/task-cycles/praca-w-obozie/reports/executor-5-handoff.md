Handoff: executor of slice 5 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-5-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-5/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 5 — A character at the camp picks its next action or the reason why its work stops

- **Goal:** New `camp-pick.ts`, pure, changing nothing given; `program.ts` stays untouched, as it stands at the limit of its size. It reads the state types of slice 2 (`CampCharacter`, `CampStop` in `types.ts`), and `CAMP` of `data/camp.ts` from slice 4.
  - `campProgramFor(state, character)`: the character's assigned camp program cut to its repertoire as `programOf` cuts it, except that „Zasil” stays for every character whatever its archetype; null with none assigned.
  - `campPick(...)` over the chest, its pieces, `campfireMinutes`, `leaveAtLeast`, the character, its `CampCharacter` and that program gives `{ action, minutes }` to start, or a `CampStop`, or neither.

  Rules in order, first that holds and can start. Conditions through `joinedConditionHolds` over a view whose backpack is the chest's counts (all pieces, the left ones included), whose one campfire is that of the camp and whose body has the camp's satiety; gone parts never hold. Do not use `judgeProgram` or `chooseActivity`: they build texts and cost too much time here.
  - Taking `count` of an item is possible only while the chest keeps `leaveAtLeast` of it; too few in the chest is `missing`, enough but for the setting is `leave`. A flint counts as a piece: from the last N not even one use is taken.
  - „Zjedz”: one piece. „Zapal — ognisko” and „Skrzesaj — ognisko”: only at an extinguished campfire, sticks by `campfireLightCount` or `flintLightCount`, nature energy by `natureEnergyCost`, for „Skrzesaj” a flint in the chest. While the fire burns the rule is passed over and is no stop. „Zasil”: only at a burning campfire, as on a map; one piece. „Wytwórz”: satiety from 30 up, a burning fire, every ingredient, and room in the chest for the result once the ingredients are taken off.
  - Below 30 satiety only eating, lighting and feeding start; at an extinguished fire only lighting and eating.
  - Minutes by `actionMinutes` with the skills, and the tools as the chest and the character's gear give them.

  Reason, where nothing starts: only where at least one rule held and was refused for something other than the fire already burning; otherwise neither, and that is no stop. Below 30 satiety it is always `hunger`: `noRule` where the program has no „Zjedz” at all, `noFood` where the chest holds nothing that a „Zjedz” of the program names and the setting lets go, otherwise `other`. Else the first of fire, `leave`, `full`, `missing`. Lighting refused for any lack, feeding and making at an extinguished fire all give `fire`, with `noEnergy` where a lighting that held lacks only nature energy. Hunger stands before „zostaw co najmniej”, so berries left in the chest give hunger.

  With no program the character eats by itself below 30 satiety: of the foods the setting lets go, the most numerous in the chest, at a tie the first in the order of the item data; with none, `hunger` with `noFood`; from 30 up neither.

  Also `campPickReads(program, character)`: every number the pick compares satiety, nature energy and the burning time with: those of the conditions in both directions and inside lists, 30, the price of each lighting, 1 minute of fire. Slice 7 uses it to pick again only after a change.

  Foundation entries, row 3 · Foundation entries, rows 6-7 · Foundation entries, row 14: these entries stand in the foundation already, written before slice 1. The cases of `camp-pick.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/camp-pick.ts` · `tests/sim/camp-pick.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:28-40` To do 2 to 6 · `.runs/task-cycles/praca-w-obozie/task.md:53-53` To do 11 · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-report.md:66-90` Recommendation · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:85-232` refusal, picked, started · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:479-505` thresholds · `foundations/decisions.md:7350-7395` D-63 · `foundations/decisions.md:7497-7510` D-69 · `foundations/decisions.md:7616-7631` D-560 · `foundations/decisions.md:9934-9949` D-992 · `src/browser/sim/program.ts:80-460` RunView, prices, conditions · `src/browser/sim/understanding.ts:225-410` repertoire · `src/browser/sim/game.ts:130-158` programOf · `src/browser/sim/skills.ts` · `src/browser/sim/trip.ts:14-42` counts and room · `src/browser/sim/gone-parts.ts` · `src/browser/sim/tools.ts` · `src/browser/sim/types.ts:752-890` Character, Team, GameState · `tests/sim/understanding-fixture.mjs` · `tests/sim/program-fixture.mjs` · Foundation entries, row 3 · Foundation entries, rows 6-7 · Foundation entries, row 14
- **Model:** same — the order of reasons and the reads of the pick decide what every later slice shows and skips
- **Risk:** none
- **Checks:** failing tests first, one case for each line above, the pairs of reasons included; `npm test -- tests/sim/camp-pick.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; mutation test of `camp-pick.ts` in parts of at most 25 mutants.
- **Depends on:** Slice 2 · Slice 4

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — (new) What does a character at the camp do, and what stops its work? — without "and the stores" and "dressing a carcass and cooking" — D-1004
- Foundation entries, row 6 — (new) How long does fuel burn in the campfire of the camp, and when does nature energy come back there? — D-1007
- Foundation entries, row 7 — (new) What may work at the camp take from the chest? — D-1008
- Foundation entries, row 14 — D-560, the flint of the camp from the chest, feeding open to every character — D-560

## Notes from earlier slices

- The load and the reader refuse only lower bounds of the camp numbers (D-386): a number to leave above the chest capacity or a satiety above its cap loads and reads as full. Setting the number to leave to 0 deletes its entry, since the load refuses 0.
- `CAMP` of `data/camp.ts` holds `fuelFactor` 12 and `lightMinutes` 480 (a lighting gives 8 hours; do not multiply the map's 60 by 12). D-1007 was corrected to say so.
- The load takes any well-formed action as the action under way at the camp, also one no camp program may hold, combat actions included; the camp's work must bear it without throwing.
- A satiety or nature energy above its cap reads as full.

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

- Foundation entries, row 3: `foundations/decisions.md:11170-11188` D-1004
- Foundation entries, row 6: `foundations/decisions.md:11189-11205` D-1007
- Foundation entries, row 7: `foundations/decisions.md:11206-11220` D-1008
- Foundation entries, row 14: `foundations/decisions.md:7628-7648` D-560

## Current ranges of the foundation entries your *Read* names (they hold where they differ)

- `foundations/decisions.md:7362-7408` D-63
- `foundations/decisions.md:7509-7523` D-69
- `foundations/decisions.md:7628-7648` D-560
- `foundations/decisions.md:9965-9982` D-992
