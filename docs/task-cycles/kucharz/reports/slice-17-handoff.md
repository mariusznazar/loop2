# Handoff — Slice 17 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: aa20af45392f2b908fdb5a3ef1da02eb02709f1e. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-17/`. Report path: `docs/task-cycles/kucharz/reports/slice-17-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 17 — the other tests of the saved game

- **Goal:** The remaining tests that name the version of the save or write a document by hand pass with the
  version Slice 15 raised, the item `lantern` and the action `lanternCampfire`. Run each file before editing;
  a passing file stays unchanged; another test of `tests/sim/` that fails for this reason is mended here and
  named in the report.
- **Change:** `tests/sim/carried-save.test.mjs` · `tests/sim/camp-programs.test.mjs` · `tests/sim/enchanted-piece.test.mjs` · `tests/sim/furnace-walk.test.mjs` · `tests/sim/saved-game-extracted-here.test.mjs` · `tests/sim/saved-game-made-here.test.mjs` · `tests/sim/saved-game-meal.test.mjs` · `tests/sim/saved-game-archetypes.test.mjs` · `tests/sim/completed-understanding.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `docs/task-cycles/kucharz/task.md:43-43` To do, item 11 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-documents.mjs` · Foundation entries, row 6
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 16

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — row 6 — D-992
