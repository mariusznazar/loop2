# Handoff — review of Slice 10, a trust boundary (stage `review-slice-10`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. Method: `.the-way/task-cycle/review/SKILL.md` (review of a planned slice, slice number 10). You change nothing.

Range: c05445ac..84967d83. The slice's trust boundary: `src/browser/sim/program-check.ts` (crafted programs). Executor's report: `docs/task-cycles/kucharz/reports/slice-10-report.md`. The walk, the movement in the scene (`action-coverage.test.mjs`, Slice 23), the minutes of the lantern (Slice 11), the camp (Slice 12), the save (Slice 15) and tests listed as left failing belong to later slices; do not report those.

Report path: `docs/task-cycles/kucharz/reports/review-slice-10-report.md`; your directory for working copies `.runs/review-slice-10/`. Below is the section of the plan the executor got, with the same reading.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 10 — „Rozpal latarenką — ognisko” on a map

- **Goal:** The action `lanternCampfire`, „Rozpal latarenką — ognisko”, stands in the group „Ogień” right
  after both „Skrzesaj”, with the icon of the lantern, the status of the other lightings of a campfire and
  the mark of Slice 8, by which only an archetype without nature energy does it. It is revealed by the
  meeting of the cook. It is done outside combat, only on a campfire on the character's tile, in 5 minutes;
  its 2 sticks leave at the end. It needs a lantern (item `lantern`, Slice 9) in the backpack only when it
  starts: a lantern gone meanwhile does not break it off, and it takes no minute of the lantern. An attack
  breaks it off with no loss of sticks. It grows making a campfire, and no branch changes its time or its
  sticks. Its refusals stand in the order of „Skrzesaj — ognisko”: no campfire here, already burning, the
  sticks, then the lantern, in the words of a lacking tool. Its end lights the campfire as „Skrzesaj” does,
  and reveals „Zasil” and not the condition „Energia natury”. It does not go through the code that takes a use of a
  tool. The program check knows it as an action that names nothing. The noun of the action in the words of a
  rule's fault is „Zapalenie ogniska”. The walk of To do, item 6, is left to Slice 23. Left
  failing where they list the actions, each to be made pass by the slice named: in `tests/sim/`: `content-identifiers.test.mjs`, `program-closed-lists.test.mjs` and `rule-pick-data.test.mjs` (Slice 14); `carried-versions.test.mjs`
  and `carried-fields.test.mjs` (Slice 15); `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs` and `saved-game-camp.test.mjs` (Slice 16); `carried-save.test.mjs`, `camp-programs.test.mjs`, `enchanted-piece.test.mjs`, `furnace-walk.test.mjs`, `saved-game-extracted-here.test.mjs`, `saved-game-made-here.test.mjs`, `saved-game-meal.test.mjs`, `saved-game-archetypes.test.mjs` and `completed-understanding.test.mjs` (Slice 17); `data.test.mjs`, `discovery.test.mjs` and `understanding-order.test.mjs` (Slice 18); `action-targets.test.mjs`, `actions.test.mjs`, `skills.test.mjs`, `pieces.test.mjs`, `gear-state.test.mjs`, `gear-wear.test.mjs`, `spells-data.test.mjs` and `repertoire.test.mjs` (Slice 19); `doing-movements.test.mjs` of `tests/view/` (Slice 23); in `tests/view/`: `icons.test.mjs`, `judging-cache.test.mjs`, `action-suggestion.test.mjs`, `gear-editor.test.mjs`, `gear-rule-panel.test.mjs`, `repair-pick.test.mjs` and `rule-picks.test.mjs` (Slice 24); `program-editor.test.mjs`, `scene-picture.test.mjs`, `scene-pictures.test.mjs` and `drawings-list.test.mjs` (Slice 25).
  Slice 9 made a recipe name nature energy; two comments still tell the energy as a price of a spell alone, one in
  `data/actions.ts` near line 150 and the doc of `finishUse` in `landing.ts`: this slice makes both true.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/program.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/run.ts` · `src/browser/sim/revealing-events.ts` · `src/browser/view/rule-fault-words.ts` · `tests/sim/lantern-fire.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:39-40` To do, item 8 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/invariants.md:364-373` program-closed-lists · Foundation entries, row 1 · Foundation entries, row 3 · Foundation entries, rows 7-8 · Foundation entries, rows 12-13
- **Model:** same — one action crosses ten files, one of them a trust boundary
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/lantern-fire.test.mjs` (written first) · `npm test -- tests/sim/flint.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` · `npm test -- tests/sim/archetype-condition.test.mjs` · `npm test -- tests/sim/craftsman-first-maps.test.mjs` · `npm test -- tests/view/rule-fault-words.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 2, 8, 9 · Foundation entries, row 1, Foundation entries, row 3, Foundation entries, rows 7-8 and Foundation entries, rows 12-13

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/invariants.md:364-374 program-closed-lists

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — row 1 — D-560
- Foundation entries, row 3 — row 3 — D-1017
- Foundation entries, row 7 — row 7 — D-290
- Foundation entries, row 8 — row 8 — D-451
- Foundation entries, row 12 — row 12 — D-120
- Foundation entries, row 13 — row 13 — D-380
