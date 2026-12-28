# Handoff — Slice 1 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: 8d90dd4016ff056b340a8c9cceae13eb9bb03105. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-1/`. Report path: `docs/task-cycles/kucharz/reports/slice-1-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 1 — the tests quote the new words of the changed decisions

- **Goal:** Every line `decision:` in the tests quotes a sentence that stands in the foundation after the
  entries of this task were written, which changed sentences of D-560, D-992, D-451, D-469 and D-471. Only
  the quoted words in those comments change, and no assertion does. Start from what the foundation check
  prints; a file of the Change it does not name stays unchanged. The check may still name the files
  of Slice 1b, which mends them.
- **Change:** `tests/sim/camp-programs.test.mjs` · `tests/view/camp-programs.test.mjs` · `tests/sim/camp-pick.test.mjs` · `tests/sim/camp-landing.test.mjs` · `tests/sim/saved-game-camp.test.mjs` · `tests/sim/flint.test.mjs` · `tests/sim/hatchet.test.mjs` · `tests/sim/catalog-wearables.test.mjs` · `tests/sim/pieces.test.mjs` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `tests/sim/data.test.mjs:960-1110` the tests of the groups and of the kept items · Foundation entries, row 1 · Foundation entries, row 6 · Foundation entries, row 8 · Foundation entries, rows 10-11
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 1-17

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — row 1 — D-560
- Foundation entries, row 2 — row 2 — D-479
- Foundation entries, row 3 — row 3 — D-1017
- Foundation entries, row 4 — row 4 — D-1016
- Foundation entries, row 5 — row 5 — D-1004
- Foundation entries, row 6 — row 6 — D-992
- Foundation entries, row 7 — row 7 — D-290
- Foundation entries, row 8 — row 8 — D-451
- Foundation entries, row 9 — row 9 — D-467
- Foundation entries, row 10 — row 10 — D-469
- Foundation entries, row 11 — row 11 — D-471
- Foundation entries, row 12 — row 12 — D-120
- Foundation entries, row 13 — row 13 — D-380
- Foundation entries, row 14 — row 14 — D-344
- Foundation entries, row 15 — row 15 — D-539
- Foundation entries, row 16 — row 16 — game-icons-chef-toque-title, game-icons-lantern-flame-title
- Foundation entries, row 17 — row 17 — icon-credits
