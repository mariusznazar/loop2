# Handoff — Slice 5 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: af3e65159ebdaa17eb187264ab1080d462ec2382. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-5/`. Report path: `docs/task-cycles/kucharz/reports/slice-5-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 5 — the view tests hold the third character

- **Goal:** The tests of the view that list the characters, their layers or the credits hold the cook that
  Slice 4 added (archetype `cook`, before the craftsman, layers `cook-*`): the order of the credits, the
  layers the game loads, the standing figures and the lists of the drawings page. Run each file of the
  Change before editing; a passing file stays unchanged. Another file of `tests/view/` that fails for this
  reason is mended here too and named in the report.
- **Change:** `tests/view/icons.test.mjs` · `tests/view/scene-pictures.test.mjs` · `tests/view/standing-figure.test.mjs` · `tests/view/drawings-list.test.mjs` · `tests/view/drawings-page.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:29-29` To do, item 3 · `docs/task-cycles/kucharz/task.md:30-30` To do, item 4 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/archetypes.ts` · `src/browser/sim/data/worn-things.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017
