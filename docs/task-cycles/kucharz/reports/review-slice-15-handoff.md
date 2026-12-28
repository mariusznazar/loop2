# Handoff — review of Slice 15, a trust boundary (stage `review-slice-15`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. Method: `.the-way/task-cycle/review/SKILL.md` (review of a planned slice, slice number 15). You change nothing.

Range: 02ef4142..e8d34c52. The slice's trust boundary: `src/browser/sim/saved-game.ts` (a crafted or damaged saved game). Executor's report: `docs/task-cycles/kucharz/reports/slice-15-report.md`. Tests announced as left failing belong to Slices 16 and 17; do not report those.

Report path: `docs/task-cycles/kucharz/reports/review-slice-15-report.md`; your directory for working copies `.runs/review-slice-15/`. Below is the section of the plan the executor got, with the same reading.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 15 — the saved game holds the lantern in a new version

- **Goal:** `SAVED_GAME_VERSION` is one higher than on `main`. The strict load reads the lanterns with their
  minutes and wear wherever pieces lie, the counts with the new item and action, the action in a program, and the stop `energy` of a character at the camp (Slice 13). A
  save of the outgoing version is carried by the reader (D-206) and loses nothing: its counts get the new
  keys at 0. The full document of the current version holds a lantern in the chest and in a backpack, the
  action in both kinds of program and the new stop; the outgoing version keeps its full document in a new
  file `tests/sim/carried-document-<outgoing version>.mjs` and its test of fields, as the steps „Co robi autor zmiany kształtu
  zapisu” say. The reader needs no new branch where its defaults give the 0; `carried-save.ts` stands at 795
  of 800 code lines and stays as it is. Left failing, in `tests/sim/`: `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs` and `saved-game-camp.test.mjs` (Slice 16); `carried-save.test.mjs`, `camp-programs.test.mjs`, `enchanted-piece.test.mjs`, `furnace-walk.test.mjs`, `saved-game-extracted-here.test.mjs`, `saved-game-made-here.test.mjs`, `saved-game-meal.test.mjs`, `saved-game-archetypes.test.mjs` and `completed-understanding.test.mjs` (Slice 17).
  Slice 13 added a two-line entry in `saved-game.ts` that refuses the new stop `energy` on load, so that the
  types hold: this slice replaces it with the real reading.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-document-*.mjs` · `tests/sim/carried-fields-*.test.mjs` · `tests/sim/carried-fields-fixture.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:43-43` To do, item 11 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-fixture.mjs:1-160` the head of the document · `foundations/decisions.md:4088-4135` D-206 · `foundations/decisions.md:707-775` D-213 · `foundations/invariants.md:1078-1086` save-version · `foundations/invariants.md:1428-1436` saved-game-reader · `src/browser/sim/carried-save.ts:415-460` the goods an outing gives back · `src/browser/sim/carried-save.ts:880-948` the version and the outcome · `src/browser/sim/types.ts:915-982` CampStop · `tests/sim/carried-fields-36.test.mjs`
- **Model:** same — the save is a trust boundary and a player's game rests on it
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/carried-versions.test.mjs` (the outgoing version's case written first) · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/carried-fields-versions.test.mjs` · the new `npm test -- tests/sim/carried-fields-<outgoing version>.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 13, 14

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:4088-4136 D-206
- foundations/decisions.md:707-776 D-213
- foundations/invariants.md:1078-1087 save-version
- foundations/invariants.md:1428-1437 saved-game-reader

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017
