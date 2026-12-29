# Handoff — second merge of main (aa9dd939, after PR 291 „Czekaj na komplet”)

Stage: the last reconciliation with the target branch before the request. You make the whole of it: the renumbering, the merge and what the two sides need to hold together.
Agent directory for working copies: .runs/merge2/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; variant „a slice, or the retry of a slice”). This handoff stands for the section of the plan. For the numbers: .the-way/task-cycle/skill/SKILL.md, the section „The renumbering of the task's decisions”.
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it. Its sentence that you do not merge main is lifted for this one merge.
Guidelines: guidelines/coding.md, guidelines/coding-simulation-module.md, guidelines/coding-saved-game.md, guidelines/testing.md, src/browser/AGENTS.md.
Task: .runs/task-cycles/potrawy-kucharza/task.md. The report of the first merge, as a model: .runs/task-cycles/potrawy-kucharza/reports/merge-report.md.
Report path: .runs/task-cycles/potrawy-kucharza/reports/merge2-report.md — write it as a file.

## 1. Renumber first, as its own commit
Main holds decisions up to D-1022. Ours D-1022 to D-1026 become D-1023 to D-1027, in that order, in one pass over the branch's files that refer to them (highest number first, or all in one substitution, so that none is moved twice). Count the references before and after. Do not touch .runs/task-cycles/potrawy-kucharza/reports: the orchestrator renumbers its record itself.

## 2. The merge (`git fetch origin`, `git merge origin/main`)
- The version of the saved game: main holds 40. Ours is 41: SAVED_GAME_VERSION, its comment, every test literal of the current version that is ours.
- The documents of the save versions: main's carried documents and field tests of its own change stay as main wrote them (where both sides added a file of one name, main's stands). The whole document of the current version is then 41 and holds what both sides added; main's whole document of version 40 becomes an older document with its field test, as the invariant save-version and guidelines/coding-saved-game.md say and as the earlier slice 12 did (its report: .runs/task-cycles/potrawy-kucharza/reports/executor-12-report.md).
- foundations/: both sides' entries stay; where both changed one entry, the merged entry says both, by the rules of .the-way/task-cycle/skill/foundation_step.md.
- Main added waiting for the whole set and its hint „obóz też tego używa” (D-244 and its code, the camp's use of a thing). The camp's cooking takes its ingredients from the chest, so the hint has to cover them: the hint counts the ingredients of „Ugotuj” and „Ugotuj garnek” of a camp rule among what the camp uses. Write the test first. Look for every other place of main's change that lists actions or things that the camp takes (the cooking among them), and for places where a dish as a thing has to appear; name each in your report and repair what the task needs.

## Checks
npm run build; `npm ci` first where package-lock.json changed; foundation_check.py with 0 errors after your commits; all of tests/sim and tests/view in 2 processes through the shared queue, in the background; prettier and eslint on the files you changed. Report every test that still fails and why; a failure the merge or the task brings is yours to repair. Where something fails on main alone too, show it.
