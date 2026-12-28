# Handoff — Slice 24 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 42aa3e2036fb8e36da16dce52b95b778dc30dfdb. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-24/`. Report path: `docs/task-cycles/kucharz/reports/slice-24-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 24 — the view tests that list items and icons hold the lantern

- **Goal:** The tests of the view that list the icons, the gear or the judged programs hold the item
  `lantern`, its icon `lantern-flame` and the action `lanternCampfire` (Slices 9 and 10). Run each file
  before editing; a passing file stays unchanged.
- **Change:** `tests/view/icons.test.mjs` · `tests/view/judging-cache.test.mjs` · `tests/view/action-suggestion.test.mjs` · `tests/view/gear-editor.test.mjs` · `tests/view/gear-rule-panel.test.mjs` · `tests/view/repair-pick.test.mjs` · `tests/view/rule-picks.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:30-30` To do, item 4 · `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/icon-credits.ts` · Foundation entries, row 7
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 23

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — row 7 — D-290
