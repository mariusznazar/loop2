# Handoff — review-slice-10

Stage: a review of a planned slice. Slice 10, range 4256dab94..7a4ee254e.
Agent directory for working copies: .runs/review-slice-10/
Method: .the-way/task-cycle/review/SKILL.md (read it whole).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it. Read-only: you change no file of the repository.
The executor's report: .runs/task-cycles/potrawy-kucharza/reports/executor-10-report.md.
Report path: .runs/task-cycles/potrawy-kucharza/reports/review-slice-10-report.md — the input of the cycle's scripts, so write it as a file.
This slice is at a trust boundary: check crafted input at it.
A walk or a part of the task that the section leaves to a later slice is no finding here.

Below stands the executor's selection, as its handoff gave it.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 10 — the game remembers a working dish, and the save reads it

- **Goal:** The game state gains, with no effect yet: in a map run `dish`, the thing whose dish works and its minutes left, or none; in the entry of a character at the camp a `dish` of the same shape; at the camp the two values of the embers of its campfire, their minutes and whether they were used, as Slice 9 gave a campfire of a map; and both in a map run and in a character's entry of the camp the state of one more generator, a stream `cooking` of the seed beside those of `random.ts`, from which Slice 14 draws the extra portion. A new map run and a new entry of the camp start with no dish, and a new camp with no embers. The version of the saved game rises by one from this branch's base, 38 to 39, which covers the two things, the two actions, the skill and all these fields; the reader takes each field strictly and refuses a dish that names a thing with no `dish` property, minutes that are no whole number from 1 for a dish or from 0 for embers, and a value of the wrong kind. How long the data would let a dish last is not compared. A game saved under version 38 is carried by the code that carries every older game: map runs do not pass, and the camp keeps what it kept, so there is no dish and no embers there to lose. The meeting of the cook in an older game completes the Understanding with the cooking, the dishes and the tree, by the rule that already completes it for the archetypes held.
  Left failing: until Slice 12, which writes the documents, `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-camp.test.mjs`, `tests/sim/saved-game-meal.test.mjs`, `tests/sim/saved-game-extracted-here.test.mjs`, `tests/sim/saved-game-made-here.test.mjs`, `tests/sim/enchanted-piece.test.mjs`, `tests/sim/furnace-walk.test.mjs`, `tests/sim/carried-versions.test.mjs` and `tests/sim/carried-fields-versions.test.mjs`.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/random.ts` · `src/browser/sim/run.ts` · `src/browser/sim/camp-state.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-dish.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/saved-game.ts:90-150` SAVED_GAME_VERSION · `src/browser/sim/saved-game.ts:960-1010` warmMeal · `src/browser/sim/saved-game.ts:1460-1700` the reader of a map run · `src/browser/sim/saved-game.ts:1940-2055` the reader of the camp · `src/browser/sim/completed-understanding.ts` · `tests/sim/saved-game-meal.test.mjs` · `.runs/task-cycles/potrawy-kucharza/task.md:37-37` To do, item 3 · `.runs/task-cycles/potrawy-kucharza/task.md:48-48` To do, item 6, a dish of the camp · `.runs/task-cycles/potrawy-kucharza/task.md:54-54` To do, item 8 · `.runs/task-cycles/potrawy-kucharza/task.md:58-58` To do, item 12 · `foundations/decisions.md:4088-4135` D-206 · `foundations/decisions.md:6182-6229` D-22 · `foundations/invariants.md:1078-1086` save-version · `foundations/invariants.md:1428-1436` saved-game-reader · `foundations/invariants.md:176-185` simulation-randomness · Foundation entries, row 6
- **Model:** same — the shape of the state and its reader serve every later slice
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, the reader of a saved game
- **Checks:** written first, failing: `tests/sim/saved-game-dish.test.mjs` (each field loads and saves back; each wrong value is refused; a game of version 38 with the cook met holds the cooking, both dishes and the tree after the load). `npm run build`; `node --test --test-concurrency=2 tests/sim/saved-game-dish.test.mjs tests/sim/random.test.mjs tests/sim/simulation-randomness.test.mjs tests/sim/map-run-repeatability.test.mjs tests/sim/camp-return.test.mjs tests/sim/camp-minutes.test.mjs tests/sim/completed-understanding.test.mjs tests/sim/carried-save.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 6 and 9 · Foundation entries, row 6

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-1005: a dish eaten at the camp does not go into a map run — D-1005

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-206 — `foundations/decisions.md:4088-4135`
- D-22 — `foundations/decisions.md:6186-6233`
- save-version — `foundations/invariants.md:1078-1086`
- saved-game-reader — `foundations/invariants.md:1428-1436`
- simulation-randomness — `foundations/invariants.md:176-185`
- D-1005 — `foundations/decisions.md:7313-7326`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.

## From slice 9 (binding)

- Slice 9 changed src/browser/sim/saved-game.ts outside its plan: the reader got the two new campfire fields as defaults, so that the build passes, while it still checks exact keys and the writer saves the whole state. A save that holds a campfire is therefore refused at this moment. Your slice reads both fields strictly from the document, and a test of yours loads a saved game with a campfire, a burning one and one with embers.
- Slice 9 changed it without reading guidelines/coding-saved-game.md: check that change against the guideline.

The executor names failures and places it did not repair (its report, sections on tests still failing and on the defect outside its scope); the orchestrator has given them to a later slice, 10b, so they are no finding against this range unless this range causes them.
