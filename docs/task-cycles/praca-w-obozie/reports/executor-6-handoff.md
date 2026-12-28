Handoff: executor of slice 6 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-6-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-6/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 6 — An action at the camp ends in effect, or in nothing

- **Goal:** New `camp-landing.ts`: `campLanded(...)` takes the shared things of the camp (chest, chest pieces, `campfireMinutes`, `leaveAtLeast`), the character and its `CampCharacter` with an action at its end, and gives them after it, with what was made, the practice, and the reason where the action ended in nothing. Everything is checked again now and taken only now, by the same functions as the start (`camp-pick.ts` of slice 5; export from there what both use).
  - „Zjedz”: the piece goes, satiety rises by the food and the branches as on a map; no warm meal at the camp.
  - Lighting: sticks go, nature energy or one use of the flint is paid, `campfireMinutes` becomes `CAMP.lightMinutes`. The flint is the first in the chest; the chance to spare its use is drawn from `flintRandom`; a flint at its last use leaves the chest.
  - Lighting a fire that somebody lit meanwhile ends in nothing: no stick, no use of a flint, no draw, no energy, no practice, and no reason, so it is no stop.
  - „Zasil”: `campfireMinutes` grows by `CAMP.fuelFactor` times the fuel's minutes with its branch, with no ceiling, also at a fire that went out during the feeding.
  - „Wytwórz”: ingredients missing now give nothing with `missing` or `leave`; no room gives nothing with `full`, and the ingredients stay. Otherwise the ingredients go, the thing comes, a kind kept piece by piece with numbers drawn from `pieceRandom` as on a map. Hunger or an extinguished fire at the end does not spoil it.
  - An action that ended in effect adds its practice to the character's skills at once, to the skill the character has; the Understanding does not change.
  - The chest object is replaced only where its content changed: slice 7 compares the object.

  Foundation entries, rows 2-3 · Foundation entries, rows 5-9 · Foundation entries, row 14: these entries stand in the foundation already, written before slice 1. The cases of `camp-landing.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/camp-landing.ts` · `src/browser/sim/camp-pick.ts` · `tests/sim/camp-landing.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:29-41` To do 3 to 7 · `.runs/task-cycles/praca-w-obozie/reports/probe-limit-sketch.mjs:233-341` flintWorn, landed · `foundations/decisions.md:7350-7395` D-63 · `foundations/decisions.md:7497-7510` D-69 · `foundations/decisions.md:7616-7631` D-560 · `foundations/decisions.md:8805-8828` D-562 · `foundations/decisions.md:8350-8371` D-193 · `src/browser/sim/landing.ts:60-102` toolUsed, flintUsed · `src/browser/sim/landing.ts:380-402` finishUse · `src/browser/sim/pieces.ts` · `src/browser/sim/body.ts:15-72` nature energy and eating · `src/browser/sim/skills.ts` · `src/browser/sim/trip.ts:14-42` counts and room · `src/browser/sim/random.ts` · `src/browser/sim/types.ts:752-890` Character, Team, GameState · Foundation entries, rows 2-3 · Foundation entries, rows 5-9 · Foundation entries, row 14
- **Model:** same — many small rules of what is taken and when, each visible to the player as a lost thing
- **Risk:** none
- **Checks:** failing tests first, one case for each line above, the losing lighter held by comparing chest, pieces, energy and generator whole; `npm test -- tests/sim/camp-landing.test.mjs`, `npm test -- tests/sim/camp-pick.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`; mutation test of `camp-landing.ts` in parts of at most 25 mutants.
- **Depends on:** Slice 5

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — (new) Does work at the camp pay practice? — D-1003
- Foundation entries, row 3 — (new) What does a character at the camp do, and what stops its work? — without "and the stores" and "dressing a carcass and cooking" — D-1004
- Foundation entries, row 5 — (new) When does the player learn a recipe of a dish? — only "Work at the camp discovers nothing." — D-1006
- Foundation entries, row 6 — (new) How long does fuel burn in the campfire of the camp, and when does nature energy come back there? — D-1007
- Foundation entries, row 7 — (new) What may work at the camp take from the chest? — D-1008
- Foundation entries, row 8 — D-22, a changed first sentence and one sentence on the camp seed — D-22
- Foundation entries, row 9 — simulation-randomness, held by `tests/sim/simulation-randomness.test.mjs` — simulation-randomness
- Foundation entries, row 14 — D-560, the flint of the camp from the chest, feeding open to every character — D-560

## Notes from earlier slices

- The load and the reader refuse only lower bounds of the camp numbers (D-386): a number to leave above the chest capacity or a satiety above its cap loads and reads as full. Setting the number to leave to 0 deletes its entry, since the load refuses 0.
- `CAMP` of `data/camp.ts` holds `fuelFactor` 12 and `lightMinutes` 480 (a lighting gives 8 hours; do not multiply the map's 60 by 12). D-1007 was corrected to say so.
- The load takes any well-formed action as the action under way at the camp, also one no camp program may hold, combat actions included; the camp's work must bear it without throwing.
- A satiety or nature energy above its cap reads as full.
- `camp-pick.ts` of slice 5 stands (commit 8e4bfdea): the result of the pick is a union of `{ action, minutes }`, a `CampStop` and null, and the camp's shared things go in one `CampStore` object.
- Mutation ranges hold at most 25 mutants each, without exception.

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

- Foundation entries, row 2: `foundations/decisions.md:11155-11169` D-1003
- Foundation entries, row 3: `foundations/decisions.md:11170-11188` D-1004
- Foundation entries, row 5: `foundations/decisions.md:9505-9519` D-1006
- Foundation entries, row 6: `foundations/decisions.md:11189-11205` D-1007
- Foundation entries, row 7: `foundations/decisions.md:11206-11220` D-1008
- Foundation entries, row 8: `foundations/decisions.md:6171-6221` D-22
- Foundation entries, row 9: `foundations/invariants.md:176-186` simulation-randomness
- Foundation entries, row 14: `foundations/decisions.md:7628-7648` D-560

## Current ranges of the foundation entries your *Read* names (they hold where they differ)

- `foundations/decisions.md:7362-7408` D-63
- `foundations/decisions.md:7509-7523` D-69
- `foundations/decisions.md:7628-7648` D-560
- `foundations/decisions.md:8821-8845` D-562
- `foundations/decisions.md:8366-8388` D-193
