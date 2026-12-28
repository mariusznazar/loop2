# Handoff — review of Slice 9, a trust boundary (stage `review-slice-9`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. Method: `.the-way/task-cycle/review/SKILL.md` (review of a planned slice, slice number 9). You change nothing.

Range: e6dfff2b..c05445ac. The slice's trust boundary: a new file under `assets/icons/**` (lantern-flame.svg). Executor's report: `docs/task-cycles/kucharz/reports/slice-9-report.md`. The camp's check of nature energy at the start of the making is Slice 13's; tests listed as left failing in the Goal belong to later slices; two comments about the price are added to Slice 10's Goal. Do not report those.

Report path: `docs/task-cycles/kucharz/reports/review-slice-9-report.md`; your directory for working copies `.runs/review-slice-9/`. Below is the section of the plan the executor got, with the same reading.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 9 — the mage makes a lantern

- **Goal:** The item `lantern`, „Latarenka”, stands in the data after the flint, with the icon
  `lorc/lantern-flame` of game-icons.net (a copy lies in
  `.runs/project-refinement/kucharz/ic/`), prepared as the other icons are and with
  its author in the credits, and is revealed by the meeting of the cook. Its recipe is 6 sticks, 2 fibres,
  10 minutes and 40 nature energy: a recipe may name nature energy. „Wytwórz” with it starts only with the
  whole price, the energy included; the pieces and the energy leave together at the end, and where any of
  them is lacking then, nothing is made and nothing is taken. The lack of energy reads as at a spell. No
  branch changes the time or the price. Making it grows the skill of the spell „Płomyk”, so only the mage
  makes it, and the craftsman and the cook read „robi to mag”. It is kept piece by piece through a property
  of its own, not as a tool: one number, its minutes, fixed at 360, with no random step, no bonus of a level
  and no mending; it wears towards that limit. The price of an action that the views read holds the 40.
  No random step is taken for it, so a map run keeps its random sequence. The new
  identifier joins the register of `tests/sim/former-names.test.mjs`. The words of its minutes
  come with Slice 20, and the walk of To do, item 5, is left to Slice 23. Left failing where they list the
  items, each to be made pass by the slice named: in `tests/sim/`: `content-identifiers.test.mjs`, `program-closed-lists.test.mjs` and `rule-pick-data.test.mjs` (Slice 14); `carried-versions.test.mjs`
  and `carried-fields.test.mjs` (Slice 15); `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs` and `saved-game-camp.test.mjs` (Slice 16); `carried-save.test.mjs`, `camp-programs.test.mjs`, `enchanted-piece.test.mjs`, `furnace-walk.test.mjs`, `saved-game-extracted-here.test.mjs`, `saved-game-made-here.test.mjs`, `saved-game-meal.test.mjs`, `saved-game-archetypes.test.mjs` and `completed-understanding.test.mjs` (Slice 17); `data.test.mjs`, `discovery.test.mjs` and `understanding-order.test.mjs` (Slice 18); `action-targets.test.mjs`, `actions.test.mjs`, `skills.test.mjs`, `pieces.test.mjs`, `gear-state.test.mjs`, `gear-wear.test.mjs`, `spells-data.test.mjs` and `repertoire.test.mjs` (Slice 19); in `tests/view/`: `icons.test.mjs`, `judging-cache.test.mjs`, `action-suggestion.test.mjs`, `gear-editor.test.mjs`, `gear-rule-panel.test.mjs`, `repair-pick.test.mjs` and `rule-picks.test.mjs` (Slice 24); `program-editor.test.mjs`, `scene-picture.test.mjs`, `scene-pictures.test.mjs` and `drawings-list.test.mjs` (Slice 25); `craftwork.test.mjs` and `extraction-stock.test.mjs` of `tests/balance/` (Slice 26).
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` · `src/browser/sim/data/icon-credits.ts` · `assets/icons/lantern-flame.svg` · `tests/sim/former-names.test.mjs` · `tests/view/icon-credits.test.mjs` · `tests/sim/lantern.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:30-30` To do, item 4 · `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:5291-5355` D-27 · `foundations/decisions.md:15599-15614` D-474 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-341` icon-credits · `foundations/invariants.md:176-185` simulation-randomness · Foundation entries, rows 2-4 · Foundation entries, rows 10-11 · Foundation entries, rows 16-17 · `src/browser/sim/landing.ts:320-380` the end of „Wytwórz” · `src/browser/sim/landing.ts:455-489` finishUse · `src/browser/sim/tools.ts`
- **Model:** same — a recipe that costs energy and a new kind of piece reach the price, the refusal and the drawing at once
- **Risk:** trust boundary — a new file under `assets/icons/**`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/lantern.test.mjs` (written first) · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 1, 2, 4 · Foundation entries, rows 2-4, Foundation entries, rows 10-11 and Foundation entries, rows 16-17

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:5291-5356 D-27
- foundations/decisions.md:15634-15650 D-474
- foundations/invariants.md:318-329 icon-file-content
- foundations/invariants.md:330-342 icon-credits
- foundations/invariants.md:176-186 simulation-randomness

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — row 2 — D-479
- Foundation entries, row 3 — row 3 — D-1017
- Foundation entries, row 4 — row 4 — D-1016
- Foundation entries, row 10 — row 10 — D-469
- Foundation entries, row 11 — row 11 — D-471
- Foundation entries, row 16 — row 16 — game-icons-chef-toque-title, game-icons-lantern-flame-title
- Foundation entries, row 17 — row 17 — icon-credits
