# Handoff — executor-22

Stage: a slice, or the retry of a slice. Slice 22 of the plan.
Agent directory for working copies: .runs/executor-22/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-22-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 22 — the cook stands at the campfire and stirs

- **Goal:** On the scene of a map run the cook goes to the campfire for both cooking actions, `cookDish` and `cookPot`, stands at it as for the lighting, and plays the movement of Slice 8: it stirs a pot with a ladle. The pieces it takes out at the end and the portion it puts in fly as those of the other actions that use the backpack. Eating a dish plays the eating that exists. The walk covers here also what Slices 7, 8 and 14 left: the pot, the ladle and the stirring at the campfire (task.md line 56), in motion, under reduced motion and in both layouts, with a cooking that a fight breaks off and one that ends after the fire went out (task.md lines 27-31), and the look by the three checks of the skill in the game itself.
- **From main (PR 290):** the cook may wear the iron breastplate and hold the iron pickaxe; the walk of the stirring covers a cook in the breastplate.
- **Change:** `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `tests/view/drawings-list.test.mjs` · `tests/view/cooking-scene.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:27-31` To do, item 1 · `.runs/task-cycles/potrawy-kucharza/task.md:56-56` To do, item 10 · `.claude/skills/loop2-scene-art/SKILL.md:110-193` The three checks · `.claude/skills/loop2-play/SKILL.md:481-645` Check the look of the scene · `tests/view/lantern-scene.test.mjs` · `foundations/decisions.md:14853-14880` D-720 · `foundations/invariants.md:1358-1366` scene-picture-coverage · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/view/cooking-scene.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/view/cooking-scene.test.mjs tests/view/lantern-scene.test.mjs tests/view/drawings-list.test.mjs tests/view/drawings-motion.test.mjs tests/view/drawings-page.test.mjs tests/view/scene-pictures.test.mjs tests/view/scene-movement.test.mjs tests/view/doing-movements.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slices 8 and 14

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-720 — `foundations/decisions.md:14853-14880`
- scene-picture-coverage — `foundations/invariants.md:1358-1366`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
