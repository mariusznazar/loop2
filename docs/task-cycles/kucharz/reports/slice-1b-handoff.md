# Handoff — Slice 1b (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 2665bc3e90acc3e756b2c4495ccd6966c5fa925a. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-1b/`. Report path: `docs/task-cycles/kucharz/reports/slice-1b-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 1b — the tests of the joined sprites and of the saved pieces quote the new words

- **Goal:** The same for the sentences of D-539, D-469 and D-471 quoted in these three files: after this slice every
  line `decision:` of the tests quotes a sentence that stands. Only the quoted words in the comments change;
  a file the foundation check does not name stays unchanged.
- **Change:** `tests/craftsman-sprites.test.mjs` · `tests/mage-sprites.test.mjs` · `tests/sim/saved-game-pieces.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · Foundation entries, rows 10-11 · Foundation entries, row 15
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — row 10 — D-469
- Foundation entries, row 11 — row 11 — D-471
- Foundation entries, row 15 — row 15 — D-539
