# Handoff — executor-11

Stage: a slice, or the retry of a slice. Slice 11 of the plan.
Agent directory for working copies: .runs/executor-11/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-11-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 11 — the condition „Działanie potrawy”

- **Goal:** The game holds a new condition `dishBelow` „Działanie potrawy” in the group „Ciało”, in both directions as „Sytość” has them, „poniżej” and „co najmniej” N minutes, N from 0 to 240 by 1, at first 1. It reads the minutes left to the working dish, the field `dish` that Slice 10 put into the map run, and 0 where none works. Every character has it; the meeting of the cook reveals it. In a new rule „poniżej” opens the group „Żywność” at the pick of the action and „co najmniej” suggests nothing. „Zapas” below N of a thing that has the property `dish` opens „Żywność” too, where the cooking stands, before the groups it opens for other things; today the data would open „Walka”. The check of a program takes the condition within its numbers. The view of the camp that conditions read passes the dish of the character there; that a camp program may hold the condition comes with Slice 15.
  Left failing: until Slice 12 `tests/sim/former-names.test.mjs`, whose register gains the condition there; until Slice 20, which adds the condition to the tests of the pick, `tests/view/program-editor.test.mjs`, `tests/view/rule-picks.test.mjs`, `tests/view/rule-pick-view.test.mjs` and `tests/view/action-suggestion.test.mjs`. The slice walks the condition and what it suggests in the pick itself.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/program.ts` · `src/browser/sim/rule-conditions.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/camp-pick.ts` · `tests/sim/data.test.mjs` · `tests/sim/program-closed-lists.test.mjs` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/dish-condition.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `src/browser/sim/types.ts:40-82` Condition · `src/browser/sim/camp-pick.ts:98-143` campView · `tests/sim/data.test.mjs:1106-1350` conditions · `tests/sim/data.test.mjs:2864-2959` revealing events · `.runs/task-cycles/potrawy-kucharza/task.md:39-40` To do, item 5 · `foundations/invariants.md:364-373` program-closed-lists · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · Foundation entries, rows 4, 5, 11 and 12
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`, the check of a program from outside
- **Checks:** written first, failing: `tests/sim/dish-condition.test.mjs`. `npm run build`; `node --test --test-concurrency=2 tests/sim/dish-condition.test.mjs tests/sim/data.test.mjs tests/sim/program-closed-lists.test.mjs tests/sim/rule-pick-data.test.mjs tests/sim/conditions.test.mjs tests/sim/condition-directions.test.mjs tests/sim/condition-direction-check.test.mjs tests/sim/condition-contradictions.test.mjs tests/sim/condition-discovery.test.mjs tests/sim/rule-conditions.test.mjs tests/sim/rule-signs.test.mjs tests/sim/camp-pick.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game
- **Depends on:** Slices 4 and 10 · Foundation entries, rows 4, 5, 11 and 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Warunek „Działanie potrawy” ma każda postać. — D-376
- Settlements to record, row 5 — Spotkanie kucharza odsłania gotowanie i obie pierwsze potrawy. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-376: every character has the condition „Działanie potrawy” — D-376
- Foundation entries, row 5 — D-121 and D-1017: the meeting of the cook reveals the cooking, both dishes and the condition — D-121 — D-1017
- Foundation entries, row 11 — D-289 and D-290: the two actions, the condition, their groups and places — D-289 — D-289, D-290
- Foundation entries, row 12 — D-988: what „Działanie potrawy” and „Zapas” of a dish suggest — D-988

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- program-closed-lists — `foundations/invariants.md:364-373`
- D-376 — `foundations/decisions.md:9935-9962`
- D-1017 — `foundations/decisions.md:9594-9609`
- D-289 — `foundations/decisions.md:11778-11828`
- D-290 — `foundations/decisions.md:11830-11860`
- D-988 — `foundations/decisions.md:12208-12223`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.

## From the foundation step (binding)

„Działanie potrawy” stands right after „Miejsce wyposażenia”, last of the conditions of „Ciało” named in D-290, in the order of the data.
