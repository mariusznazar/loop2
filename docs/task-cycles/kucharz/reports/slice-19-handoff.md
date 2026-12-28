# Handoff — Slice 19 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: b675d1e35a8d622de98bd9182c3a0f573f0ab8e3. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-19/`. Report path: `docs/task-cycles/kucharz/reports/slice-19-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 19 — the tests of the actions and the pieces list the lantern

- **Goal:** The tests of the simulation that list the actions, the skills or the items kept piece by piece
  hold the lantern (one number, its minutes, fixed at 360) and `lanternCampfire` (Slices 9 and 10). Run each
  file before editing; a passing file stays unchanged; another test of `tests/sim/` outside the save that
  fails for this reason is mended here and named in the report.
- **Change:** `tests/sim/action-targets.test.mjs` · `tests/sim/actions.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/pieces.test.mjs` · `tests/sim/gear-state.test.mjs` · `tests/sim/gear-wear.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/sim/repertoire.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `guidelines/coding.md` · `guidelines/testing.md` · Foundation entries, rows 10-12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/throw.test.mjs` · `npm test -- tests/sim/encounters.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 18

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — row 10 — D-469
- Foundation entries, row 11 — row 11 — D-471
- Foundation entries, row 12 — row 12 — D-120
