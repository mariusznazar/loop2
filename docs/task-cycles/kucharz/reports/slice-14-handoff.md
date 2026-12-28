# Handoff — Slice 14 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 0745779bac818cb5dfce1a4d59c5394587a2bc58. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-14/`. Report path: `docs/task-cycles/kucharz/reports/slice-14-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 14 — the closed lists of the program hold the action

- **Goal:** The test of the closed lists of conditions and actions, and the tests of the groups and of the
  identifiers, hold the action `lanternCampfire` (Slice 10) and the item `lantern` (Slice 9): an unknown kind is
  refused at every place as before, and the new action is accepted. Run each file before editing; a passing
  file stays unchanged.
- **Change:** `tests/sim/program-closed-lists.test.mjs` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/content-identifiers.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `guidelines/coding.md` · `guidelines/testing.md` · `foundations/invariants.md:364-373` program-closed-lists · `foundations/invariants.md:236-245` content-identifiers · Foundation entries, rows 6-7 · `src/browser/sim/data/camp-programs.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/invariants.md:364-374 program-closed-lists
- foundations/invariants.md:236-246 content-identifiers

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — row 6 — D-992
- Foundation entries, row 7 — row 7 — D-290
