# Handoff — Slice 25 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: b9765fdb6b32f9c0abe1742637354f080c495ff8. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-25/`. Report path: `docs/task-cycles/kucharz/reports/slice-25-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 25 — the view tests of the editor and the scene hold the lighting

- **Goal:** The tests of the program editor, of the scene's pictures and of the drawings page hold
  `lanternCampfire`, the thing in the hand and its drawing (Slices 10 and 23). Run each file before editing; a
  passing file stays unchanged; another test of `tests/view/` that fails for a cause of this task is mended
  here and named in the report.
  Slice 5 excluded `held-lantern.png` by name from the list of held pictures of `scene-pictures.test.mjs`, since
  no thing held it then; once Slice 23 made the thing, this slice takes that exclusion and its comment out.
  Slice 10 left `tests/view/rule-pick-view.test.mjs` failing: its list of the cells of „Ogień” lacks the new action.
- **Change:** `tests/view/program-editor.test.mjs` · `tests/view/scene-picture.test.mjs` · `tests/view/scene-pictures.test.mjs` · `tests/view/drawings-list.test.mjs` · `tests/view/rule-pick-view.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:42-42` To do, item 10 · `guidelines/coding.md` · `guidelines/testing.md` · Foundation entries, row 7
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 24

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — row 7 — D-290
