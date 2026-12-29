# Handoff — merge of main and slice 10b

Stage: finish the merge of origin/main (459233816, after PR 290) that the orchestrator started in this worktree, then repair what earlier slices left.
Agent directory for working copies: .runs/merge/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; variant „a slice, or the retry of a slice”). This handoff stands for the section of the plan.
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it. Its sentence that you do not merge main is lifted for this one merge.
Guidelines: guidelines/coding.md, guidelines/coding-simulation-module.md, guidelines/coding-saved-game.md, guidelines/coding-content-data.md, guidelines/testing.md, src/browser/AGENTS.md.
Task: .runs/task-cycles/potrawy-kucharza/task.md. Earlier reports: .runs/task-cycles/potrawy-kucharza/reports/executor-10-report.md, .runs/task-cycles/potrawy-kucharza/reports/review-slice-10-report.md, .runs/task-cycles/potrawy-kucharza/reports/executor-9-report.md.
Report path: .runs/task-cycles/potrawy-kucharza/reports/merge-report.md — write it as a file.

## Part 1 — the merge (one merge commit)

`git status` shows the conflicts. Keep what both sides do. The merge commit holds, besides the resolved conflicts, what is needed for the two sides to hold together:

- The version of the saved game: main took 39 (PR 290). Ours is 40, one above main: SAVED_GAME_VERSION, its comment, every test literal of the current version that is ours (39 then joins the older versions that are refused or carried). The documents of version 40 are written by a later slice; main's documents of version 39 are not yours to rewrite, so tests that wait for the documents of version 40 stay failing and you name them.
- foundations/: both sides' entries stay. Main holds D-1019, D-1020 (PR 289), D-1021 and D-956 changes (PR 290); ours are D-1023 to D-1027, renumbered already. Where both sides changed one entry, the merged entry says both. Entries are changed only by the rules of .the-way/task-cycle/skill/foundation_step.md.
- Where main added a list or a place that our kinds, things, skill or condition must appear in (PR 289: the window „Nowa postać” and the list of rules a character will not carry out on the sending card; PR 290: things of the furnace, the breastplate, the balance instrument), name each in your report; change it only where the build or a test needs it for the merge. The text that the cook does not cook yet goes in a later slice: name every place that says it, the new ones of PR 289 included.

## Part 2 — slice 10b (a second commit)

- tests/sim/campfire-embers.test.mjs: the three quotations that foundation_check refuses (they must begin a sentence of D-1024).
- tests/sim/completion.test.mjs and tests/sim/data.test.mjs: expected data without the ember fields of slice 9.
- tests/sim/saved-game-admitted.test.mjs and tests/sim/saved-game-suppression.test.mjs: hand-built campfires without the two fields, which the strict load refuses.
- src/browser/sim/carried-programs.ts (passedOverWords, about lines 73-83): it names „kucharz” where it means „rzemieślnik” since the cook has a skill the mage lacks. Repair it so that the word is right whichever archetypes hold skills of their own; tests/sim/carried-save.test.mjs shows it.
- guidelines/coding-saved-game.md, about line 106: the list of agreements of a document's own fields names the furnace's embers alone; name the campfire's embers, on a map and at the camp, too.

Checks: npm run build; foundation_check.py with 0 errors; the tests of tests/sim and tests/view that read what you touched, in 2 processes through the shared queue; report every test that still fails and why. Run `npm ci` first where package-lock.json changed.
