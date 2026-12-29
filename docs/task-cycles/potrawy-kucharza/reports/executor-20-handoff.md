# Handoff — executor-20

Stage: a slice, or the retry of a slice. Slice 20 of the plan.
Agent directory for working copies: .runs/executor-20/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-20-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 20 — the tests of the pick hold the condition and the dishes

- **Goal:** The tests of the pick of a rule, whose lists stand written out by hand, hold what the data gained in Slices 2, 3 and 11: the condition „Działanie potrawy” (`dishBelow`) in the group „Ciało” in its place, the two dishes among the targets of „Zjedz”, both cooking actions in „Żywność”, and what the condition and „Zapas” of a dish suggest: „Działanie potrawy” below N and „Zapas” of a dish below N open „Żywność”, at least N suggests nothing. No code changes; where one of them shows a fault of the code, the slice reports it. The code of the pick is the same for every condition and thing, so the walk was made by Slice 11.
- **Change:** `tests/view/program-editor.test.mjs` · `tests/view/rule-picks.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/action-suggestion.test.mjs` · `tests/view/thing-pick.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/potrawy-kucharza/task.md:39-40` To do, item 5 · `tests/view/program-editor.test.mjs:777-900` every program the editor builds · `tests/view/program-editor.test.mjs:1249-1330` the groups of the pick · `tests/view/program-editor.test.mjs:1410-1682` greyed and priced cells · `foundations/decisions.md:12208-12223` D-988 · Foundation entries, rows 4, 11 and 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; `node --test --test-concurrency=2 tests/view/program-editor.test.mjs tests/view/rule-picks.test.mjs tests/view/rule-pick-view.test.mjs tests/view/action-suggestion.test.mjs tests/view/thing-pick.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 6 and 11 · Foundation entries, rows 4, 11 and 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Warunek „Działanie potrawy” ma każda postać. — D-376

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-376: every character has the condition „Działanie potrawy” — D-376
- Foundation entries, row 11 — D-289 and D-290: the two actions, the condition, their groups and places — D-289 — D-289, D-290
- Foundation entries, row 12 — D-988: what „Działanie potrawy” and „Zapas” of a dish suggest — D-988

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- D-988 — `foundations/decisions.md:12208-12223`
- D-376 — `foundations/decisions.md:9935-9962`
- D-289 — `foundations/decisions.md:11778-11828`
- D-290 — `foundations/decisions.md:11830-11860`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
