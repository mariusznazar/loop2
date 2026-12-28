# Handoff — Slice 18 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 57a4695053bdc9c270a02bb7db472247e226dfc4. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-18/`. Report path: `docs/task-cycles/kucharz/reports/slice-18-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 18 — the tests of the data list the lantern and the lighting

- **Goal:** The tests of the game's data, of discovery and of the order of the Understanding hold the item
  `lantern` and the action `lanternCampfire` (Slices 9 and 10): the group and the place right after both
  „Skrzesaj”, the skills they grow, and that the meeting of the cook brings the lantern and the lighting,
  while the first lighting with it brings „Zasil” and not „Energia natury”. Run each file before editing; a
  passing file stays unchanged.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/understanding-order.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:39-40` To do, item 8 · `guidelines/coding.md` · `guidelines/testing.md` · Foundation entries, rows 2-3 · Foundation entries, row 7
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — row 2 — D-479
- Foundation entries, row 3 — row 3 — D-1017
- Foundation entries, row 7 — row 7 — D-290
