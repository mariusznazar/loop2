# Handoff — executor-8

Stage: a slice, or the retry of a slice. Slice 8 of the plan.
Agent directory for working copies: .runs/executor-8/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-8-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 8 — the movement of the cooking

- **Goal:** The data of the scene hold a movement in which the character stands at the campfire and stirs a pot with a ladle, and both `cookDish` and `cookPot` play it. The pot and the ladle are the pictures `held-pot.png` and `held-ladle.png` of Slice 7, new entries among the things a hand holds. The movement and the two plays stand in a new file `src/browser/sim/data/movements-cooking.ts`, taken in by `movements.ts`, since `movements-doings.ts` holds 772 lines. The whole body moves, not the hands alone; the picture that stands under reduced motion shows both things; nothing flashes more than three times a second; and the weapon hand is said for each picture as the skill asks. Eating a dish plays the eating that exists, with the thing that eating holds for food with no picture of its own. The movement is looked at on the page of the drawings (`npm run drawings`), alone and beside the others. The game shows it only once the scene sends the cook to the campfire: Slice 22 does that and takes over the walk, task item 10 (task.md line 56).
- **Change:** `src/browser/sim/data/movements-cooking.ts` · `src/browser/sim/data/movements.ts` · `src/browser/sim/data/things-doings.ts` · `src/browser/sim/data/held-things.ts`
- **Read:** `.claude/skills/loop2-scene-art/SKILL.md` · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:56-56` To do, item 10 · `src/browser/sim/data/movements-branches.ts` · `src/browser/sim/data/movements-doings.ts:740-847` the plays of the campfire and of eating · `foundations/decisions.md:14687-14704` D-711 · `foundations/decisions.md:14706-14733` D-720 · `foundations/decisions.md:14491-14510` D-415 · `foundations/invariants.md:1358-1366` scene-picture-coverage
- **Model:** same — a movement is judged by eye
- **Risk:** none
- **Checks:** `npm run build`; `node --test --test-concurrency=2 tests/view/doing-movements.test.mjs tests/view/action-coverage.test.mjs tests/view/weapon-hand.test.mjs tests/view/held-things.test.mjs tests/view/scene-pictures.test.mjs tests/view/scene-movement.test.mjs`; the look on the page of the drawings
- **Depends on:** Slices 3 and 7

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-711 — `foundations/decisions.md:14801-14818`
- D-720 — `foundations/decisions.md:14820-14847`
- D-415 — `foundations/decisions.md:14605-14624`
- scene-picture-coverage — `foundations/invariants.md:1358-1366`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.

## From the review of slice 7 and the guidelines

- `tests/view/scene-pictures.test.mjs` fails at your base (10 of 14) because the scene expects every `held-*` picture to be held by a movement. Your slice gives the pot and the ladle their plays; the test has to pass when you return.
- List the new file `src/browser/sim/data/movements-cooking.ts` in the table „Files of this kind” of `guidelines/coding-content-data.md`; no slice Change names that file, so this is part of your slice.
- A second variant of both drawings lies in .runs/show/ for the human; use the committed pictures, and keep their canvas size and grip point, so that a swap replaces a PNG alone.
