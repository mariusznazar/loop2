# Handoff — review of Slice 4, a trust boundary (stage `review-slice-4`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. Method: `.the-way/task-cycle/review/SKILL.md` (review of a planned slice, slice number 4). You change nothing.

Range: 198624f2..f307f03d. The slice's trust boundary: a new file under `assets/icons/**`. Executor's report: `docs/task-cycles/kucharz/reports/slice-4-report.md` (read it; its concerns name changes outside the slice's *Change*). The human has seen the sheet of the drawings and accepted the cook's figure and clothes as they are (2026-12-28). Its scarf on tilted heads and the lantern are being redrawn on another branch: do not judge them. The test failures of `tests/view/scene-pictures.test.mjs` that the report says stand on the base are to be judged by you only if you doubt that (CI of main on e3bcef95 is green).

Report path: `docs/task-cycles/kucharz/reports/review-slice-4-report.md`; your directory for working copies `.runs/review-slice-4/`. Below is the section of the plan the executor got, with the same reading.

Your section of the plan, word for word from `docs/task-cycles/kucharz/plan.md` (of that file, read besides it only the head and the rows of *Foundation entries* its *Read* names; the entries themselves stand written in `foundations/decisions.md`, commit 8d90dd40):

### Slice 4 — the cook is an archetype with a figure

- **Goal:** The data hold the archetype `cook`, „Kucharz”, in sentences „kucharz”, standing before the
  craftsman: no nature energy, the icon `chef-toque` with its title, and as predispositions exactly
  exploration, gathering of small things, making a campfire, eating, tending small wounds, one-handed
  combat, kicking and dodging; no spell and no striking of a fire. The meeting of the cook reveals it, as
  the craftsman's reveals the craftsman. A new character of it starts with nothing, as any other. Its
  sheets, layers of every worn thing, figure (cells, points and boxes) and ready hands of the weapon stand in the
  same data as those of the craftsman, with the numbers of the materials `assets/sprite-sources/cook/`
  that Slice 3 brought. A cap put on takes the place of its head scarf. The icon is the file
  `delapouite/chef-toque` of game-icons.net (a copy lies in
  `.runs/project-refinement/kucharz/ic/`), prepared as `anvil.svg` is, with its
  author in the credits. No map places the figure yet, so the player sees nothing of it; Slice 7 walks it.
  Left failing: `icons.test.mjs`, `scene-pictures.test.mjs`, `standing-figure.test.mjs`,
  `drawings-list.test.mjs` and `drawings-page.test.mjs` of `tests/view/`, which Slice 5 makes pass, and
  `craftwork.test.mjs`, `extraction-stock.test.mjs` and `craftsman-start.test.mjs` of `tests/balance/`, which
  Slice 26 makes pass.
- **Change:** `src/browser/sim/data/archetypes.ts` · `src/browser/sim/data/scene.ts` · `src/browser/sim/data/figures.ts` · `src/browser/sim/data/worn-things.ts` · `src/browser/sim/data/ready-hands.ts` · `src/browser/sim/data/icon-credits.ts` · `assets/icons/chef-toque.svg` · `tests/sim/archetypes.test.mjs` · `tests/ready-hands.test.mjs` · `tests/view/icon-credits.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:27-27` To do, item 1 · `docs/task-cycles/kucharz/task.md:29-29` To do, item 3 · `docs/task-cycles/kucharz/task.md:30-30` To do, item 4 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md:340-410` Every value with its source · `foundations/decisions.md:5291-5355` D-27 · `foundations/decisions.md:5210-5229` D-446 · `foundations/decisions.md:14402-14421` D-540 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-341` icon-credits · `foundations/invariants.md:343-352` loop2-container-icons · Foundation entries, rows 16-17 · `assets/icons/anvil.svg` · `.claude/skills/loop2-scene-art/SKILL.md:331-383` The weapon hand of a movement and What a new figure needs · `tests/view/scene-figure.test.mjs`
- **Model:** same — the numbers of the figure are read from the drawn materials and must agree in five data files
- **Risk:** trust boundary — a new file under `assets/icons/**`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/archetypes.test.mjs` (written first) · `npm test -- tests/ready-hands.test.mjs` · `npm test -- tests/view/scene-figure.test.mjs` · `npm test -- tests/view/worn-coverage.test.mjs` · `npm test -- tests/view/weapon-hand.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 16-17

Current ranges of the foundation entries of *Read* (they hold over those in the section):

- foundations/decisions.md:5291-5356 D-27
- foundations/decisions.md:5210-5230 D-446
- foundations/decisions.md:14454-14474 D-540
- foundations/invariants.md:318-329 icon-file-content
- foundations/invariants.md:330-342 icon-credits
- foundations/invariants.md:343-353 loop2-container-icons

Of the foundation entries the step wrote: rows 1, 2, 5-15 changed D-560, D-479, D-1004, D-992, D-290, D-451, D-467, D-469, D-471, D-120, D-380, D-344, D-539 in this order; row 3 is D-1017 (D-121 points to it); row 4 is D-1016.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. — D-560
- Settlements to record, row 2 — Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. — D-479
- Settlements to record, row 3 — Spotkanie kucharza odsłania latarenkę i rozpalanie nią. — D-1017

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 16 — row 16 — game-icons-chef-toque-title, game-icons-lantern-flame-title
- Foundation entries, row 17 — row 17 — icon-credits

## Ready data from the drawings agent

`docs/task-cycles/kucharz/reports/drawing-figure-data.ts.txt` holds the cook's figure, the ready hands with the weapon poses, the motions and the lantern's row, made against the materials now in the branch (they passed 57 tests of figure, hands and clothes in a temporary copy). Take from it what your Goal asks; the lantern's row belongs to Slice 23. Its glow boxes are a first guess nobody looked at. See `reports/drawing-report.md` for the rest.
