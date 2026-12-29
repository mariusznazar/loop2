# Handoff — executor-18

Stage: a slice, or the retry of a slice. Slice 18 of the plan.
Agent directory for working copies: .runs/executor-18/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-18-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 18 — the body's values name the working dish

- **Goal:** On the screen of a map run a second line stands under the note that the cell of a value has today: „zupa {n} min” under satiety while the soup works and „wywar {n} min” under temperature while the brew works, the word from the property `dish` of the thing and n from the field `dish` of the map run. „bez jedzenia {n} min” and „bez ognia {n} min” stay above it and count the slowed fall, which the simulation already gives since Slice 13. The shared cell takes the second line as a part of its own, which keeps the colour of a note also where the first line stands in `danger`, and a cell with none looks as before. The explanations a click on satiety and on temperature opens name the working dish, its minutes left and by how much it slows hunger or cooling; for the brew the words say nothing where the cap of 70 % is reached without it, as those of the warm meal do. At the pictures of both layouts nothing crosses its frame or scrolls to the side. The slice walks both dishes in the computer layout and in the phone layout.
- **Change:** `src/browser/view/body-row.ts` · `src/browser/view/body-row-cells.tsx` · `src/browser/view/controls/react-button.tsx` · `src/browser/styles.css` · `tests/view/body-row-dish.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/potrawy-kucharza/task.md:38-38` To do, item 4 · `src/browser/styles.css:780-870` the cell of a value · `src/browser/sim/worn.ts:1-84` coolingTakenAway · `foundations/decisions.md:13259-13369` D-337 · `foundations/decisions.md:13593-13655` D-450 · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · Foundation entries, row 14
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/view/body-row-dish.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/view/body-row-dish.test.mjs tests/view/body-row.test.mjs tests/view/body-row-cells.test.mjs tests/view/body-row-explanation.test.mjs tests/view/body-row-warm-clothing.test.mjs tests/view/body-row-otulina.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slices 13 and 14 · Foundation entries, row 14

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 14 — D-337 and D-450: the second line under satiety and temperature, and the sentences of the explanations — D-337 — D-1027, D-450

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-337 — `foundations/decisions.md:13259-13369`
- D-450 — `foundations/decisions.md:13593-13655`
- D-1027 — `foundations/decisions.md:13747-13760`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.

## From slice 13 (binding)

`src/browser/view/body-row.ts` (about lines 319 and 367) calls `coolingTakenAway` without the working dish, so the note of the worn clothing may disagree with the need notes while the brew works. Make the two agree and hold it by a test; this is part of your slice.
