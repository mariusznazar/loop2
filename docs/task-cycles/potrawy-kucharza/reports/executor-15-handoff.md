# Handoff — executor-15

Stage: a slice, or the retry of a slice. Slice 15 of the plan.
Agent directory for working copies: .runs/executor-15/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-15-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 15 — a camp program holds the cooking and the condition

- **Goal:** A camp program may hold `cookDish` „Ugotuj” and `cookPot` „Ugotuj garnek”, last on its closed list, after „Wytwórz”, each with a description that names the chest and the campfire of the camp, and the condition `dishBelow` „Działanie potrawy” in the group „Ciało”. The pick of the camp judges the two actions: the campfire of the camp has to burn, asked before the pieces; hunger is no reason to refuse, unlike in a making; the pieces come from the chest above what the player asked to leave; and the chest needs room for the portions, counted after the pieces left, as for „Wytwórz”. A character that is no cook, or a cook without „Duży garnek” at „Ugotuj garnek”, passes the rule over and goes to the next; the rule stays in the program, also after „Zacznij od nowa” takes the branches. The pick looks again when the fire, the satiety or the minutes of the dish cross a number the program reads. What an ended cooking and a dish eaten at the camp do comes with Slice 16, so until then the slice's own tests ask for the pick alone. The greying of „Ugotuj garnek” in the pick by the branches of the team comes with Slice 21; the slice walks the closed lists of a camp program itself.
- **Change:** `src/browser/sim/data/camp-programs.ts` · `src/browser/sim/camp-programs.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-minutes.ts` · `tests/sim/camp-programs.test.mjs` · `tests/sim/program-closed-lists.test.mjs` · `tests/sim/camp-cooking-pick.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/potrawy-kucharza/task.md:41-48` To do, item 6 · `tests/sim/camp-fixture.mjs` · `foundations/decisions.md:9867-9893` D-126 · `foundations/decisions.md:11254-11275` D-1004 · `foundations/decisions.md:10057-10076` D-992 · `foundations/decisions.md:7598-7621` D-560 · `foundations/decisions.md:11292-11303` D-1008 · `foundations/invariants.md:364-373` program-closed-lists · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, rows 4, 7 and 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/camp-cooking-pick.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/sim/camp-cooking-pick.test.mjs tests/sim/camp-programs.test.mjs tests/sim/program-closed-lists.test.mjs tests/sim/camp-data.test.mjs tests/sim/camp-pick.test.mjs tests/sim/camp-minutes.test.mjs tests/sim/camp-energy.test.mjs tests/sim/camp-lantern.test.mjs tests/sim/reset-scope.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slices 11 and 14 · Foundation entries, rows 4, 7 and 13

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Warunek „Działanie potrawy” ma każda postać. — D-376

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-376: every character has the condition „Działanie potrawy” — D-376
- Foundation entries, row 7 — D-1004: neither hunger nor a fire that went out stops a cooking as work; a character with no camp program eats a dish last — D-1004
- Foundation entries, row 13 — D-992: the closed lists of a camp program with the two actions and the condition; D-196: „Ugotuj garnek” by any character that bought the branch — D-992 — D-992, D-196

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-126 — `foundations/decisions.md:9867-9893`
- D-1004 — `foundations/decisions.md:11254-11275`
- D-992 — `foundations/decisions.md:10057-10077`
- D-560 — `foundations/decisions.md:7598-7621`
- D-1008 — `foundations/decisions.md:11292-11303`
- program-closed-lists — `foundations/invariants.md:364-373`
- D-376 — `foundations/decisions.md:9935-9962`
- D-196 — `foundations/decisions.md:8427-8444`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.

## From slice 12 (binding)

The whole document of the current save version (tests/sim/saved-game-fixture.mjs) holds no `cookDish`, `cookPot` or `dishBelow` in a camp program, since the closed lists did not take them yet. Now they do: add them to a camp program of the document, as the invariant save-version asks, and run the tests of the saved game. This is part of your slice.
