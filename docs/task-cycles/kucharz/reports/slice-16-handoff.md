# Handoff — Slice 16 (stage `executor`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Base of this slice: e8d34c52ac495fbfa1ae406c6965e1c6834996ba. Commit on task/kucharz in the task worktree. Your directory for working copies: `.runs/executor-16/`. Report path: `docs/task-cycles/kucharz/reports/slice-16-report.md`.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 16 — the tests of the strict load hold the new version

- **Goal:** The tests of the load of the current version pass with the version Slice 15 raised and the
  document that holds the lantern, the action `lanternCampfire` and the stop `energy`. They also show that a
  lantern whose wear reaches its minutes, one without its number and an unknown kind of stop are refused as
  shape, and that the outgoing version is refused as version by the strict load.
- **Change:** `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-camp.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:43-43` To do, item 11 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game.test.mjs:300-420` the version and the others · `tests/sim/saved-game.test.mjs:780-930` a document of another version · `tests/sim/saved-game.test.mjs:1850-1900` the minutes by action · `foundations/decisions.md:4088-4135` D-206 · `tests/sim/saved-game-documents.mjs`
- **Model:** same — a test of the trust boundary must refuse what it is there to refuse
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:4088-4136 D-206

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017
