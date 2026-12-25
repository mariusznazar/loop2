# Plan — Mapy rzemieślnika — pierwsze mapy zamówień, na których liczy się tylko to, co postać zrobi na miejscu

- Task: .runs/task-cycles/mapy-rzemieslnika/task.md
- Spec: none
- Base: c33cc25a

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-136, the *complies* example of a map whose data name the archetype that measures it | decision, changed | projected entry of the task, the part its code makes true | Slices 4, 7 |
| 2. D-438, the last sentence of the fourth paragraph, the fifth paragraph and the changes of *Verification*, *Rationale*, *Rejected* and *Meaning (pl)* | decision, changed | projected entry of the task, the part its code makes true | Slices 5, 6, 8 |
| 3. D-448, measuring with another archetype, one best program for each archetype, and that any difference is enough | decision, changed | rows 8, 19 and 21 of *Settlements to record* | Slices 1, 6, 18 |
| 4. New decision „From which maps, and by whose runs, does the balance instrument take the stock of a measured map?”, first free number, 982 on the base; it takes the new paragraph written for D-477 and the narrowed sentence about the meeting map | decision, new | rows 9 and 19 of *Settlements to record*; the split of D-477 in *Decisions in play* | Slices 5, 6 |
| 5. D-477, pointing at Foundation entries, row 4, with its *Verification* narrowed to the mage in both sentences, its *Rationale* and, in *Rejected*, that the craftsman turned down there is the one for the mage's maps | decision, changed | rows 9 and 20 of *Settlements to record*; the reconciliation's list B | Slices 5, 6 |
| 6. D-468, its candidates taken by Foundation entries, row 4, and the stone in its *Rationale* | decision, changed | rows 9 and 20 of *Settlements to record* | Slice 6 |
| 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed | decision, changed | the entry in *Decisions in play*, To do, item 10 | Slices 7, 10, 11, 14 |
| 8. D-427, the file names beside each program the archetype it is written for, and a program counts only for that archetype | decision, changed | choice 3 of the day's advisor | Slices 5, 6 |
| 9. D-794, the sentence of *Verification* about the meeting map read for a measurement with the mage | decision, changed | the reconciliation's list B | Slice 6 |

The agent of this step brings to the new words every quotation of a line `decision:` in `tests/` that
cites a sentence it rewords or moves, touching nothing else in the test. At risk are
`tests/balance/progression-character.test.mjs:456` (D-477, the sentence about the meeting map, which
moves to Foundation entries, row 4) and line 619 there (D-794), and
`tests/balance/progression.test.mjs:924` (D-468, the first sentence); the step ends with
`python -B .the-way/elements/common/foundation_check.py`. D-477 stays within 600 words. No entry of
this table is confirmed by the project's author where it comes from a choice of the day's advisor
(Foundation entries, row 8); the description of the request says so.

## Slices

### Slice 1 — Comments say that one map run is enough, and a test tells the opener's practice from the map's own

- **Goal:** Above `forestClearcut2` and `wastelandDen2` in `src/browser/sim/data/maps.ts` the sentence that
  begins „That margin still read „yes”; it was taken as the check overturned” is gone; the fact that the
  further rung would have left Zbocze — grań 1 map run of 500 stays, and at `forestClearcut2` also that the
  margin fell from 168. No number of a map changes. In `tests/balance/progression.test.mjs` the test „a map
  whose opener stands after other maps is compared with the practice and the stock the opener was measured
  with…” runs on laid data on which the opener's practice and the map's own greater practice give different
  results, holds that as a precondition, and fails where the comparison takes the map's own practice; the
  comment „Skraj lasu opens no map” says instead that no map opens Skraj lasu. Nothing a user sees changes.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/balance/progression.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:120-120` To do, item 12 · `.runs/task-cycles/mapy-rzemieslnika/task.md:121-121` To do, item 13 · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:56-64` Craftsman, items, branches · `foundations/decisions.md:6849-6866` D-448 · Foundation entries, row 3 · `foundations/invariants.md:1497-1505` instrument-game-agreement ·
  `foundations/part_map.md:131-141` balance-tools, part map · `foundations/part_map.md:37-53` simulation, part map · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `balance/progression.mjs:530-690` measureMap and withOpenerOf
- **Model:** same — the test needs data on which two practices give different results, and the reading is large
- **Risk:** none
- **Checks:** first the test with the comparison turned by hand to the map's own practice, seen failing, then
  `npm test -- tests/balance/progression.test.mjs`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`;
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'margin\s+still\s+read|lasu\s+opens\s+no\s+map'` prints no match
- **Depends on:** Foundation entries, row 3

### Slice 2 — A data file that only the file of the maps loads stays out of the fingerprint of the code

- **Goal:** `balance/fingerprint.mjs` treats a file that only `dist/browser/sim/data/maps.js` loads, and that
  holds plain data and nothing else, as it treats the file of the maps itself: it is left out of the digest of
  the game's code, since each key already carries the data of the maps its line plays (D-981). Slice 7 puts the
  order maps into such a file, `src/browser/sim/data/map-rows-orders.ts`; without this slice each number tuned
  there would make every saved result useless. A file that another loaded file imports too, that computes
  a value or that itself imports a value, counts as code as today. The keys of today's repository stay
  what they are but for the instrument's own code. The test written first: on a laid copy, a changed number
  in such a file changes exactly the keys of the lines that play that map, and the same file imported by a
  second loaded file counts as code. Nothing a user sees changes.
- **Change:** `balance/fingerprint.mjs` · `tests/balance/fingerprint.test.mjs`
- **Read:** `foundations/decisions.md:15219-15230` D-981 · `foundations/decisions.md:15202-15217` D-980 · `foundations/invariants.md:1517-1525` balance-instrument-repeatability · `foundations/invariants.md:1507-1515` balance-instrument-file-writes ·
  `foundations/part_map.md:131-141` balance-tools, part map · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `src/browser/sim/data/maps.ts:1-206` the composing functions ·
  `.claude/skills/loop2-balance/SKILL.md:408-474` The quick and the full measurement, Saved results, Fingerprints
- **Model:** strongest — a wrong key gives a stale result that no later check shows
- **Risk:** none
- **Checks:** first the failing test in `npm test -- tests/balance/fingerprint.test.mjs`; then the whole file and
  `npm test -- tests/balance/saved-progression.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

### Slice 3 — The refusals of the mode `progression` stand in a file of their own

- **Goal:** With no change of behaviour, `checkLadder`, `checkNamedProgram`, `checkThingProgram`,
  `uncountedMap` and `checkCounting` move from `balance/progression.mjs` (770 lines counted by the rule of
  size, limit 800; Slice 6 adds about 60) to `balance/progression-refusals.mjs`. The definitions both files
  use, `countsOn`, `countingOn`, `programsWithoutThing` and `mapsBefore`, move to
  `balance/counted-programs.mjs`. Neither file re-exports what another defines, the two files do not import
  each other, and `balance/cli.mjs` and every test import each function from its new place. The table of files in
  `guidelines/coding-balance-instrument.md` names both new files. Nothing a user sees changes.
- **Change:** `balance/progression.mjs` · `balance/progression-refusals.mjs` · `balance/counted-programs.mjs` ·
  `balance/cli.mjs` · `guidelines/coding-balance-instrument.md`
- **Read:** `foundations/decisions.md:919-936` D-425 · `foundations/decisions.md:983-996` D-437 · `foundations/invariants.md:1487-1495` function-and-file-size · `foundations/invariants.md:1287-1295` cross-part-imports · `foundations/invariants.md:1507-1515` balance-instrument-file-writes ·
  `foundations/part_map.md:131-141` balance-tools, part map · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; `npm test -- tests/balance/progression.test.mjs`;
  `npm test -- tests/balance/cli.test.mjs`; `npm test -- tests/balance/fingerprint.test.mjs`;
  `npm test -- tests/invariants/test_balance_instrument_file_writes.py`; in the background through the shared
  queue `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** none

### Slice 4 — A map's data may name who measures it, and the single-map modes play that character

- **Goal:** `src/browser/sim/data/map-defs.ts` has an optional field `measuredBy` of a map, an identifier of
  an archetype: the archetype whose character the balance instrument measures the map with, the mage where
  it is absent. It stands apart from the solving condition, the game reads it nowhere, a rung takes it
  from its opener and may not give its own. One function of the instrument gives a map's archetype;
  `buildSkills` builds the skills of the archetype given. `sweep`, `trace`, `loop` and `check-map` build on a map
  the character its data name, also where an overlay lays the map, and the mage without the entry, as today.
  `campaign` refuses at once a player whose description names, as its first map, its map of loops or a map of
  attempts, a map with `measuredBy` other than the mage, with a sentence that gives the map's name. No map of
  the data names an archetype yet. The test written first lays a map that names the craftsman and holds each mode
  to its character, that the same map without the entry gets the mage, and the refusal. Nothing a user sees changes.
- **Change:** `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/maps.ts` · `balance/engine.mjs` · `balance/check-map.mjs` ·
  `balance/loop.mjs` · `balance/trace.mjs` · `balance/cli.mjs` · `balance/campaign.mjs` · `tests/balance/measured-archetype.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:95-101` To do, item 6 · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:71-80` Instrument · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:146-155` The instrument's change · `foundations/decisions.md:6629-6676` D-136 · `foundations/decisions.md:15054-15069` D-428 · `foundations/decisions.md:6883-6898` D-464 · `foundations/decisions.md:9260-9313` D-120 · Foundation entries, row 1 ·
  `foundations/invariants.md:1497-1505` instrument-game-agreement · `foundations/invariants.md:1507-1515` balance-instrument-file-writes · `foundations/invariants.md:1487-1495` function-and-file-size · `foundations/invariants.md:214-224` simulation-isolation ·
  `foundations/part_map.md:131-141` balance-tools, part map · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:117-121` archetype, glossary · `foundations/glossary.md:298-302` overlay, glossary · `foundations/glossary.md:346-350` rung, glossary · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code ·
  `tests/balance/campaign-fixture.mjs` · `tests/balance/engine.test.mjs`
- **Model:** same — the change runs through every mode of the instrument
- **Risk:** none
- **Checks:** first the failing `npm test -- tests/balance/measured-archetype.test.mjs`; then `npm run typecheck` and
  `npm test --` with each of `tests/balance/engine.test.mjs`, `tests/balance/check-map.test.mjs`, `tests/balance/loop.test.mjs`,
  `tests/balance/trace.test.mjs`, `tests/balance/campaign.test.mjs`, `tests/balance/cli.test.mjs`, `tests/balance/agreement.test.mjs`;
  in the background through the shared queue `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 3 · Foundation entries, row 1

### Slice 5 — Each reference program names its archetype, and the craftsman gets his own things from the stock

- **Goal:** Beside its map, each program of `tests/sim/reference-programs.mjs` names the archetype it is
  written for, all 47 of today the mage; the header there says that a program counts only for that archetype.
  `balance/program-needs.mjs`, `balance/character.mjs` and `balance/craftwork.mjs` take the archetype of the
  measured character in place of `CREATED_ARCHETYPE`. For the craftsman, the things a craftsman alone
  makes count on every map, the meeting map and those before it included: the instrument makes them from the
  ingredients the stock brought out, as it does for the mage behind the meeting map, and none where an
  ingredient lacks. Where no map before the measured one lays stone at a density above 0, the craftsman enters
  with exactly one stone for its flint, the only thing given to a character; where a map before lays stone, none is given.
  A craftsman holds no practice of a skill it lacks. For the mage every function gives today's result.
  The line of `existsOnMap` that `tests/balance/fingerprint.test.mjs` quotes in `JUDGED_USES` stays as it is, or
  that quotation changes with it. The mode `progression` still measures with the mage alone until Slice 6.
  The test written first: the craftsman's fibre clothing made from the stock's fibre on Zbocze, the one
  stone given and not given, the mage unchanged. Nothing a user sees changes.
  From the foundation step: the comments and headers of `balance/craftwork.mjs` (lines 1-111), `balance/character.mjs` (lines 4, 108-196) and the header of `tests/sim/reference-programs.mjs` still read the things of the craftsman, the candidates and the map a program is written for as for the mage alone; they are brought to D-477, D-982 and D-427 as they stand now.
- **Change:** `tests/sim/reference-programs.mjs` · `balance/program-needs.mjs` · `balance/character.mjs` ·
  `balance/craftwork.mjs` · `tests/balance/craftwork.test.mjs` · `tests/balance/measured-archetype.test.mjs` ·
  `tests/balance/fingerprint.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:95-101` To do, item 6 · `.runs/task-cycles/mapy-rzemieslnika/task.md:362-372` Decisions in play, D-438 · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:56-64` Craftsman, items, branches · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:65-70` Enchanted things · `foundations/decisions.md:15037-15052` D-427 · `foundations/decisions.md:15110-15151` D-477 · `foundations/decisions.md:15183-15200` D-794 · Foundation entries, rows 2, 4, 5 and 8 ·
  `foundations/invariants.md:1497-1505` instrument-game-agreement · `foundations/part_map.md:131-141` balance-tools, part map · `foundations/glossary.md:117-121` archetype, glossary · `foundations/glossary.md:187-191` practice, glossary · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code ·
  `tests/balance/craftsman-start.test.mjs` · `src/browser/sim/data/archetypes.ts`
- **Model:** same — two characters share one set of functions, and the mage's results may not move
- **Risk:** none
- **Checks:** first the failing `npm test -- tests/balance/craftwork.test.mjs`; then
  `npm test --` with each of `tests/balance/measured-archetype.test.mjs`, `tests/balance/progression-character.test.mjs`,
  `tests/balance/gear.test.mjs`, `tests/balance/pieces.test.mjs`, `tests/balance/craftsman-start.test.mjs`,
  `tests/balance/fingerprint.test.mjs`, `tests/balance/progression.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, rows 2, 4, 5 and 8

### Slice 6 — The mode `progression` measures each map with the characters it needs

- **Goal:** `progression` measures a map with the archetype its data name (Slice 4 brought the field
  `measuredBy` and the function that reads it), else with the mage, and beside that with the craftsman where the map
  opens a map the craftsman measures, or where the file of the reference programs holds a craftsman's program
  written for that map. Each measuring character of a map has its own best program among the programs of its archetype
  (Slice 5 named it beside each program), its own practice, only from maps before it measured with that archetype, and its own stock.
  The conditions of D-438 and D-448 for a map are checked by the archetype of its data; the comparison with the opener puts the craftsman,
  with the character the opener was measured with, on both maps. The craftsman's stock comes from every map before the measured one:
  a candidate or supplier measured with the craftsman runs with him and his best program, any other with the mage, the mage's practice
  and the mage's best program. For the mage a map measured only with another archetype is no candidate, no supplier and gives no practice.
  Each candidate carries its archetype and practice, and the archetype stands among the arguments of every counted chunk, so a saved
  result of one is never taken for the other's (D-981); the fingerprint of the game holds the archetype of each program. Refusals and
  the comparison of a wall count programs by archetype. The output prints today's tables unchanged for the mage's maps and one line more, naming the maps
  the craftsman measured, only where there is one. The test written first lays a ladder with an order map behind a map both measure and holds each sentence above, quick
  and full counting agreeing. Then the comparison: a quick measurement of every map on this slice equals, but for the two lines of
  fingerprints, the quick measurement of the base `c33cc25a` made in a worktree in the executor's own directory, to the digit; a
  difference is a fault of this change, and no number is tuned for it. The report keeps the command, both file names and the empty difference.
  Nothing a user sees changes.
  From the foundation step: the header and comments of `balance/progression.mjs` (lines 2-48, 77-78, 128, 357-360, 612), of `balance/stock.mjs` (lines 1-5) and the help text of `balance/cli.mjs` (lines 137-155) follow the entries as they stand now; the lines `decision:` of `tests/balance/progression.test.mjs` that quote D-468 and D-477 on the candidates hold words no test checks yet (the maps D-982 leaves out), which this slice makes true and tests.
  From Slice 4: `runOnce`, `trace` and the start of the loop take the archetype from the map's data alone, so measuring Zbocze with the craftsman needs the archetype passed through; `balance/progression.mjs`, `balance/character.mjs` and `balance/stock.mjs` still build the mage on a map that names the craftsman. `balance/cli.mjs` stands near the limit of the rule of size.
  From Slice 5: `seedRunsOf` passes the measured map (not the map of the list) and the archetype to `wornFromStock`; `programStocksInput`, `feedOf` and `candidatesOf` pass the archetype to `rawNamedList` and `standingThings`; `balance/stock.mjs` calls `skillsFor` with no archetype and `stockState` builds the mage, so a craftsman candidate on Zbocze, fed or from an empty chest, gets no stone there, which this slice settles by D-438 and D-982; `gameMaterial` of `balance/fingerprint.mjs` digests program, map and needs but not the archetype, which it must once counting reads `REFERENCE_PROGRAM_ARCHETYPES`.
- **Change:** `balance/progression.mjs` · `balance/stock.mjs` · `balance/counted-programs.mjs` · `balance/progression-refusals.mjs` ·
  `balance/lines.mjs` · `balance/threads.mjs` · `balance/progression-text.mjs` · `balance/fingerprint.mjs` · `balance/cli.mjs` · `tests/balance/progression-archetype.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:95-101` To do, item 6 · `.runs/task-cycles/mapy-rzemieslnika/task.md:396-412` Decisions in play, the wording of the changes · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:71-80` Instrument · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:146-155` The instrument's change · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:157-169` Commands · `foundations/decisions.md:6828-6847` D-438 · `foundations/decisions.md:6849-6866` D-448 · `foundations/decisions.md:15086-15108` D-468 · `foundations/decisions.md:15110-15151` D-477 · `foundations/decisions.md:15183-15200` D-794 · `foundations/decisions.md:15202-15217` D-980 · `foundations/decisions.md:15219-15230` D-981 · `foundations/decisions.md:15166-15181` D-488 ·
  Foundation entries, rows 2 to 6, 8 and 9 · `foundations/invariants.md:1497-1505` instrument-game-agreement · `foundations/invariants.md:1517-1525` balance-instrument-repeatability · `foundations/invariants.md:1527-1535` balance-instrument-threads · `foundations/invariants.md:1487-1495` function-and-file-size ·
  `foundations/part_map.md:131-141` balance-tools, part map · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `balance/character.mjs` · `balance/best-share.mjs` ·
  `tests/balance/progression.test.mjs:1-76` head of the file, its fixtures · `.claude/skills/loop2-balance/SKILL.md:408-568` The quick and the full measurement to Changes that need a measurement before the merge
- **Model:** strongest — one measured result a map becomes one for each archetype through stock, practice, choice and saved results
- **Risk:** none
- **Checks:** first the failing `npm test -- tests/balance/progression-archetype.test.mjs`; then `npm test --` with each of
  `tests/balance/progression.test.mjs`, `tests/balance/progression-character.test.mjs`, `tests/balance/progression-feed.test.mjs`,
  `tests/balance/quick-progression.test.mjs`, `tests/balance/saved-progression.test.mjs`, `tests/balance/threads.test.mjs`, `tests/balance/lines.test.mjs`,
  `tests/balance/fingerprint.test.mjs`, `tests/balance/cli.test.mjs`, at most two at a time;
  `npm test -- tests/invariants/test_balance_instrument_repeatability.py`; `python -B .the-way/elements/common/foundation_check.py`; in the background through the shared queue
  `npm test -- tests/quality/test_function_and_file_size.py`, and on the slice and on the base
  `npm run --silent balance -- progression --saved .runs/pomiary/saved --out <file in the executor's directory>`, the two files compared with `diff`
- **Depends on:** Slice 5 · Foundation entries, rows 2, 3, 4, 5, 6, 8 and 9

### Slice 7 — The four base order maps stand in the game with pictures of their own

- **Goal:** After `slope3` and before `forestLair` the game holds „Las — polana” (`forestGlade`), „Zbocze — rumowisko” (`slopeScree`), „Zbocze — przełęcz”
  (`slopePass`) and „Las — wilczy trop” (`forestWolfTrail`), in this order, all opened by Zbocze, with the numbers, resources and texts of To do, item 2, as
  the start of tuning, each with `measuredBy` the craftsman and the list of what the character does not bring (`keepsOut`), „Zbocze — przełęcz” with its `kit`. No
  rung stands yet. Their data stand in a new file, `src/browser/sim/data/map-rows-orders.ts`, plain data that only `maps.ts` loads: with them `maps.ts`
  (715 lines counted by the rule of size) would pass 800, and Slice 2 keeps such a file out of the fingerprint of the code. `maps.ts` spreads them in and keeps every function that
  composes a map or a name. The comment above `wasteland` no longer says that stone lies on Zbocze alone. Each map has a layout of its own, made only from pictures its kind of place already
  has, with no new drawing: polana of the kind `forest`, rumowisko `slope`, przełęcz `ridge`, wilczy trop `packGround`; and a time of day and a weather
  that no map of its kind has together (taken: forest noon/clear; slope morning/lightSnow, afternoon/overcast, noon/heavySnow; ridge dawn/clear, noon/blizzard,
  night/blizzard; packGround dusk/clear, sunset/fog, night/clear) and, in the forest, one that leaves another free for its rung. Snow falls only at 7 °C or less. The table of
  `guidelines/coding-content-data.md` names the new file. The slice walks its change in the built game: the four maps on the screen Mapy and on
  their pages, with their texts, and the scene of each, on the computer and on the phone. The walk of the orders in play, To do, item 4, and the acceptance criteria is left to
  Slice 13, which sees them with the final numbers of Slice 9. The slice leaves failing: `tests/sim/data.test.mjs`, `tests/sim/content-identifiers.test.mjs`,
  `tests/sim/former-names.test.mjs` and `tests/sim/map-run-tiles.test.mjs`, which Slice 10 makes pass; `tests/view/catalog-lines.test.mjs`,
  `tests/view/map-catalog.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/region-strips.test.mjs`,
  `tests/view/strip-lines.test.mjs` and `tests/view/end-window-lines.test.mjs`, which Slice 11 makes pass; `tests/view/scene-frost-contrast.test.mjs`,
  `tests/view/scene-look.test.mjs` and `tests/view/drawings-list.test.mjs`, which Slice 12 makes pass.
  From Slice 2: `map-rows-orders.ts` stays out of the fingerprint only while it holds written literals alone: a `+`, a template literal, a spread, a shared constant, `undefined` or an import other than `import type` turns it back into code, with no message.
- **Change:** `src/browser/sim/data/map-rows-orders.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/landscape-words.ts` ·
  `src/browser/sim/data/scene-landscape.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/landscape-ridge.ts` ·
  `src/browser/sim/data/landscape-pack.ts` · `guidelines/coding-content-data.md`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:28-34` To do, item 1 · `.runs/task-cycles/mapy-rzemieslnika/task.md:35-69` To do, item 2, to its texts · `.runs/task-cycles/mapy-rzemieslnika/task.md:78-78` To do, item 3 · `.runs/task-cycles/mapy-rzemieslnika/task.md:109-110` To do, item 9 · `.runs/task-cycles/mapy-rzemieslnika/task.md:473-493` Settlements to record · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:47-55` Map data and tests · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:131-137` A new map row · `foundations/decisions.md:6273-6317` D-24 · `foundations/decisions.md:10748-10773` D-187 · `foundations/decisions.md:14181-14194` D-314 · `foundations/decisions.md:6883-6898` D-464 · `foundations/decisions.md:6900-6913` D-465 · `foundations/decisions.md:6915-6928` D-466 · `foundations/decisions.md:14799-14810` D-621 · `foundations/decisions.md:14812-14829` D-622 · Foundation entries, rows 1 and 7 ·
  `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:396-405` map-run-layout · `foundations/invariants.md:214-224` simulation-isolation · `foundations/invariants.md:1357-1365` scene-picture-coverage · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:418-423` order map, glossary ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `.claude/skills/loop2-scene-art/SKILL.md:6-38` loop2-scene-art · `.claude/skills/loop2-scene-art/SKILL.md:502-604` Landscapes, light and weather, and The still pictures of the kinds of place · `.claude/skills/loop2-play/SKILL.md:6-115` loop2-play to Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:481-645` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:756-782` End the check, and What this start cannot check · `guidelines/styleguide-browser-view.md:1797-1841` The screen Mapy · `src/browser/sim/data/map-defs.ts` · `tests/view/layout-rules.mjs` · `tests/view/scene-landscape.test.mjs:196-310` the rules the layouts of the data keep
- **Model:** strongest — four new layouts are designed by eye within the rules of a layout
- **Risk:** none
- **Checks:** `npm run typecheck`, `npm run build`,
  `npm test --` with each of `tests/sim/order-data.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/sim/catalog-maps.test.mjs`, `tests/view/scene-landscape.test.mjs`,
  `tests/view/maps-record.test.mjs`, `tests/balance/fingerprint.test.mjs`; the walk in the built game
- **Depends on:** Slice 2 · Slice 4 · Foundation entries, rows 1 and 7

### Slice 8 — The craftsman has a program for Zbocze, and his measured start is known

- **Goal:** `tests/sim/reference-programs.mjs` holds, appended at the end so that the labels of the mage's programs stay, a craftsman's program written for Zbocze (its data's identifier `slope`)
  that lives without „Otul” by a flint and a campfire and names no clothing in the first measurement. Zbocze is measured with the craftsman because it opens the
  four order maps of Slice 7; Slice 6 made the mode `progression` do so, and his share on Zbocze stands in the column „Opener's best share” at an order map. Where he solves it
  fewer than 20 times of 100, the slice goes on in this order without a question: (1) the program names clothes he makes from the stock of the maps before; (2) programs of the craftsman for Skraj lasu, Las
  and Las — głębiej, at most three new ones, which by the rule of Slice 6 bring those maps into his measurement and give him their practice; (3) it stops and returns the question with the figures of every step. The report gives
  the share after each step done and the clothes he entered with. The number 20 is a starting value of this cycle and no requirement of the game. No data of a map change. Every program names its archetype and its map; a program that uses the
  condition of the branch „Czujność” names that branch among its needs. Nothing a user sees changes.
  From Slice 7: `tests/balance/progression-archetype.test.mjs:541` fails since the order maps stand, because Zbocze is measured with the craftsman and he has no program yet, so `progression` over the whole game refuses to run; this slice's program makes it pass, and the slice runs that file as one of its checks.
- **Change:** `tests/sim/reference-programs.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:95-101` To do, item 6 · `.runs/task-cycles/mapy-rzemieslnika/task.md:288-308` Context, the trial · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:56-64` Craftsman, items, branches · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:71-80` Instrument · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:157-169` Commands · `foundations/decisions.md:6828-6847` D-438 · `foundations/decisions.md:15166-15181` D-488 · `foundations/decisions.md:15037-15052` D-427 · Foundation entries, rows 2, 4 and 8 · `foundations/invariants.md:1587-1595` craftsman-first-maps · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:117-121` archetype, glossary · `foundations/glossary.md:187-191` practice, glossary ·
  `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `.claude/skills/loop2-balance/SKILL.md:6-104` loop2-balance to Flags · `.claude/skills/loop2-balance/SKILL.md:181-360` Measuring whether each map can be solved with what the maps before it gave · `.claude/skills/loop2-balance/SKILL.md:408-568` The quick and the full measurement to Changes that need a measurement before the merge · `tests/sim/craftsman-first-maps.test.mjs` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/balance.ts` · `src/browser/sim/data/map-defs.ts`
- **Model:** strongest — a program is designed against the simulation, by measures
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression.test.mjs`; `npm test -- tests/sim/rule-faults-reference.test.mjs`; through the shared queue, in the background,
  `npm run --silent balance -- progression --maps forestGlade --saved .runs/pomiary/saved --out <file in the executor's directory>`; the shares of Zbocze and of every map before it for the mage equal those of the base
- **Depends on:** Slice 6 · Slice 7

### Slice 9 — The four orders have programs of their own, and their numbers pass the measurement

- **Goal:** Each of `forestGlade`, `slopeScree`, `slopePass` and `forestWolfTrail` has a craftsman's reference program, appended at the end of the file, that brings no ready piece of the item ordered; together the
  programs use „i”, „lub” and the condition „Mam co najmniej”. No program names an enchanted thing, and one uses a branch of the new trees only where the craftsman built for that map has the practice for it. The numbers of the four maps are tuned, in the order of
  the data, by the rules of To do, item 2, until one quick `progression` of every map passes: too easy is a share not below that of Zbocze by the same craftsman, too hard is fewer than 25 of the seeds 1-500; the condition's sentence, the short sentence and the texts follow the numbers, and a time and
  weather with snow stay on a map of 7 °C or less. While tuning, single maps are measured with `--maps`. The report numbers every quick measurement of every map from the first that holds an order map. When the sixth fails, not counting one that only „Las — wyręb II”, „Las — wataha II” or „Las — wataha III” failed, all rungs are left out: the orchestrator does not dispatch
  Slices 14 to 17, and tuning goes on with the base maps alone. A base map that cannot be set stops the slice with a question. No map already in the game changes, and the mage's maps give the base's results to the digit; where one differs, or where „Las — wyręb II” or „Las — wataha II” fails its condition, the slice tunes nothing for it and returns
  the figures, since the fault then stands in the instrument. The changed texts and numbers are seen in the built game in Slice 13, whose walk covers To do, item 4; the failing tests named in Slice 7 stay for Slices 10, 11 and 12.
  From Slice 8: the craftsman solves Zbocze 22 times of 100 with no gear; Las — polana, measured with the Zbocze program that was not written for it, is solved 0 times of 500.
- **Change:** `tests/sim/reference-programs.mjs` · `src/browser/sim/data/map-rows-orders.ts`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:35-77` To do, item 2 · `.runs/task-cycles/mapy-rzemieslnika/task.md:85-94` To do, item 5 · `.runs/task-cycles/mapy-rzemieslnika/task.md:102-103` To do, item 7 · `.runs/task-cycles/mapy-rzemieslnika/task.md:104-108` To do, item 8 · `.runs/task-cycles/mapy-rzemieslnika/task.md:288-308` Context, the trial · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:56-64` Craftsman, items, branches · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:65-70` Enchanted things · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:157-169` Commands · `foundations/decisions.md:6273-6317` D-24 · `foundations/decisions.md:6629-6676` D-136 · `foundations/decisions.md:10114-10143` D-376 · `foundations/decisions.md:6828-6847` D-438 · `foundations/decisions.md:6849-6866` D-448 · `foundations/decisions.md:6868-6881` D-449 · `foundations/decisions.md:6915-6928` D-466 · `foundations/decisions.md:15166-15181` D-488 · Foundation entries, rows 1, 2, 3 and 7 · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:418-422` order map, glossary ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `.claude/skills/loop2-balance/SKILL.md:6-104` loop2-balance to Flags · `.claude/skills/loop2-balance/SKILL.md:181-360` Measuring whether each map can be solved with what the maps before it gave · `.claude/skills/loop2-balance/SKILL.md:408-568` The quick and the full measurement to Changes that need a measurement before the merge · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/map-defs.ts`
- **Model:** strongest — four programs and the numbers of four maps are designed against each other by measures
- **Risk:** none
- **Checks:** `npm run typecheck`; `npm test --` with each of `tests/sim/order-data.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/sim/rule-faults-reference.test.mjs`, `tests/balance/progression.test.mjs`; through the shared queue, in the background,
  `npm run --silent balance -- progression --saved .runs/pomiary/saved --out <file in the executor's directory>` passes every condition of every map, and its lines of the 29 older maps equal the base's
- **Depends on:** Slice 8

### Slice 10 — The tests of the simulation hold the four orders

- **Goal:** The lists of the simulation's tests hold the four base maps with the numbers and texts that stand in the data after Slice 9: regions, the order of D-466, what Zbocze opens, names and completion texts, the identifiers, the register of names, the resources of each map. The test
  „each map's solving condition holds a requirement…” in `tests/sim/data.test.mjs` knows `madeHere`, each count a whole number above zero. New tests in `tests/sim/order-data.test.mjs`: the recipes of the things ordered, opened down to raw materials, stand whole in `keepsOut`, on the order maps the test names one by one, since maps
  of later tasks may leave a part out on purpose; every thing ordered is one no skill of the mage makes, and a mage that enters with as many ready pieces as each order asks has a count of zero and does not solve the map. `tests/sim/made-here.test.mjs` holds that a fang knife made on the spot and thrown with „Rzuć” leaves the
  count, beside the club it holds today. The header of `tests/sim/order-data.test.mjs` no longer says that no map of the data holds an order. Each new test is seen failing once. Nothing a user sees changes. After the slice `tests/sim/data.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs` and `tests/sim/map-run-tiles.test.mjs` pass.
  From Slice 7: the header of `tests/sim/order-data.test.mjs` at line 3 and of `tests/sim/made-here.test.mjs` at line 3 no longer hold.
  From Slices 8 and 9, the reference programs grew and these files that read them have not run since: `tests/balance/` `agreement`, `craftwork`, `engine`, `gear`, `overlay`, `pieces`, `progression-character`, `progression-feed`, `quick-progression`, `trace`; `tests/sim/` `acceptance`, `dead-zone-program`, `first-map-balance`, `judging`, `new-account-first-pass`, `weapon-wear-runs`; `tests/view/judging-cache-gear`. The slice runs them through the shared queue and reports each that fails; it repairs one only where the fix is a list or a count that the new maps or programs change, and else returns it as a finding.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/order-data.test.mjs` · `tests/sim/made-here.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/map-run-tiles.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:28-34` To do, item 1 · `.runs/task-cycles/mapy-rzemieslnika/task.md:78-78` To do, item 3 · `.runs/task-cycles/mapy-rzemieslnika/task.md:123-130` Acceptance criteria · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:47-55` Map data and tests · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:139-144` Tests a new map meets · `foundations/decisions.md:6629-6676` D-136 · `foundations/decisions.md:10748-10773` D-187 · `foundations/decisions.md:6915-6928` D-466 · `foundations/decisions.md:4669-4683` D-549 · `foundations/decisions.md:8310-8325` D-774 · Foundation entries, rows 1 and 7 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:1437-1445` former-identifiers · `foundations/invariants.md:296-306` map-run-tiles · `foundations/part_map.md:37-53` simulation, part map · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code ·
  the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base · `tests/sim/data.test.mjs:100-240` regions, order and openers · `tests/sim/data.test.mjs:415-600` names, rungs and sentences · `tests/sim/data.test.mjs:2520-2553` the solving conditions
- **Model:** same — the reading is large, and one test decides that the mage cannot solve an order
- **Risk:** none
- **Checks:** `npm test --` with each of the six files of *Change*; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9

### Slice 11 — The tests of the screens hold the four orders

- **Goal:** The lists and counts of the seven files below hold the four base maps of Slice 7 in their regions and in the order of D-466, with the final numbers of Slice 9: „Las — polana” and „Las — wilczy trop” among Las, „Zbocze — rumowisko” and „Zbocze — przełęcz” among Zbocze, an order written as „4 h · 4 × Toporek do zrobienia” and
  „4 h · komplet do zrobienia”, and six maps opened by Zbocze in the window of the end. No code of the screens changes; a screen that is wrong with a real order goes into the report with its fault. Nothing a user sees changes. After the slice all seven files pass.
  From Slice 7: `tests/view/map-lines.test.mjs:81` and `tests/view/map-catalog.test.mjs:202` and `:765` give the number 29 of the maps.
  From Slice 10: the data now hold 33 maps; `tests/view/order-header.test.mjs:5-6` still says no map of the data holds an order (the header is Slice 13's where it changes the file).
- **Change:** `tests/view/catalog-lines.test.mjs` · `tests/view/map-catalog.test.mjs` · `tests/view/map-lines.test.mjs` · `tests/view/maps-screen.test.mjs` · `tests/view/region-strips.test.mjs` · `tests/view/strip-lines.test.mjs` · `tests/view/end-window-lines.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:139-144` Tests a new map meets · `foundations/decisions.md:12366-12384` D-325 · `foundations/decisions.md:6915-6928` D-466 · Foundation entries, row 7 · `foundations/part_map.md:3-35` browser-view, part map · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `guidelines/styleguide-browser-view.md:1797-1841` The screen Mapy · `tests/view/map-page-setup.mjs` · the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base
- **Model:** same — the reading is too large for the class below
- **Risk:** none
- **Checks:** `npm test --` with each of the seven files of *Change*, and with `tests/view/maps-record.test.mjs`, `tests/view/order-page.test.mjs` and `tests/view/order-header.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9

### Slice 12 — The tests of the scene hold the look of the four orders

- **Goal:** `tests/view/scene-frost-contrast.test.mjs` holds for each of the four base maps of Slice 7 the worst ground of the frost in its four states, measured on screenshots of the built game the way the comment of that file gives, never estimated; `tests/view/scene-look.test.mjs` holds the light each new
  pair of a time and a weather joins into; `tests/view/drawings-list.test.mjs` holds the landscapes the new maps add. Where the frost stands out by less than 3:1 on a map, its layout, time or weather in `src/browser/sim/data/map-rows-orders.ts` or the file of its kind changes, no token does, and the slice says so. After the slice the three files pass.
- **Change:** `tests/view/scene-frost-contrast.test.mjs` · `tests/view/scene-look.test.mjs` · `tests/view/drawings-list.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:131-137` A new map row · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:139-144` Tests a new map meets · `foundations/decisions.md:14181-14194` D-314 · `foundations/decisions.md:14799-14810` D-621 · `foundations/decisions.md:14812-14829` D-622 · `foundations/invariants.md:1357-1365` scene-picture-coverage · `foundations/part_map.md:3-35` browser-view, part map · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `guidelines/styleguide-browser-view.md:1797-1841` The screen Mapy · `guidelines/styleguide-browser-view.md:1881-1950` The screen of a map run · `.claude/skills/loop2-scene-art/SKILL.md:6-38` loop2-scene-art · `.claude/skills/loop2-scene-art/SKILL.md:502-604` Landscapes, light and weather, and The still pictures of the kinds of place · `.claude/skills/loop2-play/SKILL.md:6-115` loop2-play to Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:481-645` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:756-782` End the check, and What this start cannot check · the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base
- **Model:** same — colours are measured in a running browser and the reading is large
- **Risk:** none
- **Checks:** `npm test --` with each of the three files of *Change* and with `tests/view/scene-landscape.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9

### Slice 13 — The orders are played in the built game on the computer and on the phone

- **Goal:** In the built game, in a real headless browser, the four orders of Slice 7, with the numbers Slice 9 settled, show and do what To do, item 4, and the *Acceptance criteria* say; the walk covers also what Slices 7 and 9 left to it. It compares the header of a map run, the page of a map with its card of sending, the lists „Co daje” and „Postęp” and the panel
  of a rule on a map without an order at 7a970dd2 and at 7abc3c23, the states before and after the counter came in, each built in a worktree in the executor's own directory. At 360 and 390 px it looks at the two labels of the header on „Zbocze — przełęcz”: a broken label that reads whole stays, a cut one or one over another text is mended in `src/browser/run-screen.css` with a test
  in `tests/view/order-header.test.mjs`, and only then do those two files change. It looks at the window of the end of Zbocze with its six opened maps on both layouts. For the description of the request it pushes, by the skill, a screenshot of each of the four maps and of the header of an order on the computer, and gives the links. A fault outside the files named here goes into the report.
  From Slice 7: the header of `tests/view/order-header.test.mjs` at line 4 says that no map of the data holds an order; it is brought to the data where the slice changes the file, and else named in the report.
  From Slice 10: `tests/view/order-header.test.mjs:5-6` says no map of the data holds an order.
- **Change:** `src/browser/run-screen.css` · `tests/view/order-header.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:28-34` To do, item 1 · `.runs/task-cycles/mapy-rzemieslnika/task.md:79-84` To do, item 4 · `.runs/task-cycles/mapy-rzemieslnika/task.md:109-110` To do, item 9 · `.runs/task-cycles/mapy-rzemieslnika/task.md:123-130` Acceptance criteria · `foundations/decisions.md:6444-6484` D-131 · `foundations/decisions.md:6486-6546` D-132 · `foundations/decisions.md:6548-6593` D-133 · `foundations/decisions.md:10578-10598` D-179 · `foundations/decisions.md:10775-10796` D-188 · `foundations/decisions.md:12033-12048` D-302 · `foundations/decisions.md:12405-12451` D-327 · `foundations/decisions.md:12473-12496` D-329 · `foundations/decisions.md:15236-15273` D-439 · `foundations/decisions.md:15735-15752` D-469 · `foundations/decisions.md:7695-7710` D-484 · `foundations/invariants.md:1007-1015` trip-transfer · `foundations/invariants.md:1027-1035` trip-plan-progress · `foundations/part_map.md:3-35` browser-view, part map · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md:1-104` When to read to Every background with its text · `guidelines/styleguide-browser-view.md:969-1044` Two layouts and one threshold between them · `guidelines/styleguide-browser-view.md:1134-1166` A change is checked in both layouts · `guidelines/styleguide-browser-view.md:1881-1950` The screen of a map run · `.claude/skills/loop2-play/SKILL.md:6-115` loop2-play to Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:646-698` Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:756-782` End the check, and What this start cannot check · the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base
- **Model:** same — a walk of many screens on two layouts
- **Risk:** none
- **Checks:** the walk; `npm test -- tests/view/order-header.test.mjs`; `npm test -- tests/view/order-page.test.mjs`; `python -B .the-way/elements/common/foundation_check.py` where a test changed
- **Depends on:** Slice 10 · Slice 11 · Slice 12

### Slice 14 — The rungs that pass the measurement stand in the data

- **Goal:** Each of the four orders gets one rung right after it in `src/browser/sim/data/map-rows-orders.ts`, where it passes: „Las — polana II” (`forestGlade2`), „Zbocze — rumowisko II” (`slopeScree2`), „Zbocze — przełęcz II” (`slopePass2`), „Las — wilczy trop II” (`forestWolfTrail2`), from the numbers and texts of To do, item 2, shifted by as much as Slice 9 shifted the map it grows from, with
  a time and a weather free in its kind. Until its own layout comes in Slice 15 a rung names the layout of its opener; a layout changes no map run. Programs for the rungs are appended to the reference programs. A rung that cannot be set, stays under 25 of 500 or overturns the measurement of another map is taken out without a question, the rung of the ropes first where the change is too large, and the maps
  behind it are measured again. The count of the quick measurements of every map goes on from Slice 9, and at the sixth failed one all rungs go out. No base map and no older map changes its numbers. With the project skill for decisions the slice writes into D-466, into the list of the maps of Las and the order in *Verification*, the rungs that stayed. The slice commits only rungs that passed, so a
  dropped one leaves nothing behind; with none left it commits nothing, and Slices 15 to 17 are not dispatched. The rungs are seen in the built game in Slice 15, whose walk covers their texts of To do, item 2, and their look. The slice leaves failing, for the rungs that stayed: `tests/view/scene-landscape.test.mjs`, `tests/view/scene-frost-contrast.test.mjs`, `tests/view/scene-look.test.mjs` and `tests/view/drawings-list.test.mjs`, which
  Slice 15 makes pass; `tests/sim/data.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs` and `tests/sim/map-run-tiles.test.mjs`, which Slice 16 makes pass; and `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/region-strips.test.mjs`, `tests/view/strip-lines.test.mjs` and
  `tests/view/end-window-lines.test.mjs`, which Slice 17 makes pass.
  From the foundation step: D-466 no longer lists the maps in its *Verification*, and its binding list holds the maps of Las alone, so the slice writes there only a passed rung of a map of Las („Las — polana II”, „Las — wilczy trop II”); a rung of Zbocze changes nothing in D-466.
  From Slice 6: the *Verification* of D-427, D-438, D-448, D-468 and D-982 says that no test checks sentences that `tests/balance/progression-archetype.test.mjs` now holds; with the project skill for decisions the slice brings them to the code, also where no rung stays.
  From Slice 9: the wolf of „Las — wilczy trop” now attacks at 0.05 a minute with a pause of 40, so the planned wolf of its rung (0.02, 60) would make the rung easier than its map; the rung starts from 0.05 and 40.
- **Change:** `src/browser/sim/data/map-rows-orders.ts` · `tests/sim/reference-programs.mjs` · `foundations/decisions.md`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:35-77` To do, item 2 · `.runs/task-cycles/mapy-rzemieslnika/task.md:104-108` To do, item 8 · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:131-137` A new map row · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:157-169` Commands · `foundations/decisions.md:6828-6847` D-438 · `foundations/decisions.md:6849-6866` D-448 · `foundations/decisions.md:6868-6881` D-449 · `foundations/decisions.md:6883-6898` D-464 · `foundations/decisions.md:6900-6913` D-465 · `foundations/decisions.md:6915-6928` D-466 · `foundations/decisions.md:6930-6943` D-485 · `foundations/decisions.md:15166-15181` D-488 · `foundations/decisions.md:14799-14810` D-621 · Foundation entries, rows 2, 3 and 7 · `foundations/part_map.md:37-53` simulation, part map · `foundations/glossary.md:346-350` rung, glossary · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `.claude/skills/loop2-balance/SKILL.md:6-104` loop2-balance to Flags · `.claude/skills/loop2-balance/SKILL.md:181-360` Measuring whether each map can be solved with what the maps before it gave · `.claude/skills/loop2-balance/SKILL.md:408-568` The quick and the full measurement to Changes that need a measurement before the merge · `src/browser/sim/data/map-defs.ts`
- **Model:** strongest — numbers and programs are tuned by measures, and rungs are dropped by rule
- **Risk:** none
- **Checks:** `npm run typecheck`; `npm test -- tests/sim/map-landscapes.test.mjs`; `npm test -- tests/sim/rule-faults-reference.test.mjs`; `npm test -- tests/balance/progression.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; through the shared queue, in the background,
  `npm run --silent balance -- progression --saved .runs/pomiary/saved --out <file in the executor's directory>` passes every condition of every map, and its lines of the 29 older maps equal the base's
- **Depends on:** Slice 13 · Foundation entries, row 7

### Slice 15 — Each rung that stayed has a layout of its own

- **Goal:** Each rung that Slice 14 left in the data has a layout of its own in place of its opener's, made only from pictures its kind of place already has, with no new drawing, and other elements or places than every map of that kind. `tests/view/scene-frost-contrast.test.mjs` holds its worst ground in the four states, measured on screenshots of the built game as the comment there gives, `tests/view/scene-look.test.mjs` and
  `tests/view/drawings-list.test.mjs` its light and landscape. The slice walks each rung in the built game, on the computer and on the phone: its circle and page on the screen Mapy with its texts, and its scene; it covers what Slice 14 left to it. For the description of the request it pushes, by the skill, a screenshot of each rung and gives the links. After the slice `tests/view/scene-landscape.test.mjs` and the three files above pass; a file of a kind whose rung
  was dropped does not change.
- **Change:** `src/browser/sim/data/map-rows-orders.ts` · `src/browser/sim/data/landscape-words.ts` · `src/browser/sim/data/scene-landscape.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/landscape-ridge.ts` · `src/browser/sim/data/landscape-pack.ts` ·
  `tests/view/scene-frost-contrast.test.mjs` · `tests/view/scene-look.test.mjs` · `tests/view/drawings-list.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:60-72` To do, item 2, texts of the rungs and dropping of a rung · `foundations/decisions.md:14181-14194` D-314 · `foundations/decisions.md:6883-6898` D-464 · `foundations/decisions.md:14799-14810` D-621 · `foundations/decisions.md:14812-14829` D-622 · `foundations/invariants.md:396-405` map-run-layout · `foundations/invariants.md:1357-1365` scene-picture-coverage · `foundations/part_map.md:37-53` simulation, part map · `foundations/part_map.md:3-35` browser-view, part map · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `guidelines/styleguide-browser-view.md:1797-1841` The screen Mapy · `guidelines/styleguide-browser-view.md:1881-1950` The screen of a map run · `.claude/skills/loop2-scene-art/SKILL.md:6-38` loop2-scene-art · `.claude/skills/loop2-scene-art/SKILL.md:502-604` Landscapes, light and weather, and The still pictures of the kinds of place · `.claude/skills/loop2-play/SKILL.md:6-115` loop2-play to Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:481-645` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:646-698` Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:756-782` End the check, and What this start cannot check · `tests/view/layout-rules.mjs` · `tests/view/scene-landscape.test.mjs:196-310` the rules the layouts of the data keep
- **Model:** strongest — layouts are designed by eye within the rules of a layout
- **Risk:** none
- **Checks:** `npm run typecheck`; `npm run build`; `npm test --` with each of `tests/view/scene-landscape.test.mjs`, `tests/view/scene-frost-contrast.test.mjs`, `tests/view/scene-look.test.mjs`, `tests/view/drawings-list.test.mjs`, `tests/sim/map-landscapes.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk
- **Depends on:** Slice 14

### Slice 16 — The tests of the simulation hold the rungs

- **Goal:** The lists that Slice 10 brought to the four base maps hold also the rungs that Slice 14 left in the data, with their numbers, texts, openers and resources, the list of rungs in `tests/sim/data.test.mjs` included, which holds that no sentence of a rung repeats its opener's; the test of the ingredients in `tests/sim/order-data.test.mjs` names each rung too, and so does the one that the mage does not solve an order. Nothing a user sees changes. After the slice the five files pass.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/order-data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/map-run-tiles.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:60-72` To do, item 2, texts of the rungs and dropping of a rung · `foundations/decisions.md:6883-6898` D-464 · `foundations/decisions.md:6900-6913` D-465 · `foundations/decisions.md:6915-6928` D-466 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:1437-1445` former-identifiers · `foundations/invariants.md:296-306` map-run-tiles · `foundations/part_map.md:37-53` simulation, part map · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base ·
  `tests/sim/data.test.mjs:100-240` regions, order and openers · `tests/sim/data.test.mjs:415-600` names, rungs and sentences
- **Model:** same — the reading is too large for the class below
- **Risk:** none
- **Checks:** `npm test --` with each of the five files of *Change*; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14

### Slice 17 — The tests of the screens hold the rungs

- **Goal:** The lists and counts that Slice 11 brought to the four base maps hold also the rungs that Slice 14 left in the data, each right after the map it grows from. No code of the screens changes, and nothing a user sees does. After the slice the seven files pass.
  From Slice 16: `tests/view/catalog-lines.test.mjs:126`, `map-catalog.test.mjs:362` and `:379`, `maps-screen.test.mjs:87` and `region-strips.test.mjs:209` and `:1296` say Las holds seventeen maps; with the rungs it holds 19.
- **Change:** `tests/view/catalog-lines.test.mjs` · `tests/view/map-catalog.test.mjs` · `tests/view/map-lines.test.mjs` · `tests/view/maps-screen.test.mjs` · `tests/view/region-strips.test.mjs` · `tests/view/strip-lines.test.mjs` · `tests/view/end-window-lines.test.mjs`
- **Read:** `foundations/decisions.md:12366-12384` D-325 · `foundations/decisions.md:6915-6928` D-466 · `foundations/part_map.md:3-35` browser-view, part map · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `guidelines/styleguide-browser-view.md:1797-1841` The screen Mapy · `tests/view/map-page-setup.mjs` · the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base
- **Model:** same — the reading is too large for the class below
- **Risk:** none
- **Checks:** `npm test --` with each of the seven files of *Change*, and with `tests/view/maps-record.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14

### Slice 18 — The final measurement stands, and the skill tells the next author how to measure

- **Goal:** One quick `progression` of every map passes every condition on exactly the data and programs that go in; where the last one of Slice 9 or 14 was made on them, it runs again from the saved results and equals it. The „before” is the full measurement of `c33cc25a`, `.runs/pomiary/full/progression-c33cc25a.txt`; the lines of the 29 older maps are compared with it. `--full` is never run here: the day's advisor makes it after the merge. Every pair of a map and
  its opener with a margin under 20 of 500, older maps included, is measured again on the seeds 501-1000 with `progression --maps <id> --tuning-seeds 501-1000`; that second measure blocks nothing and enters no count. The report gives the figures the description of the request needs by To do, item 11: the craftsman's share on Zbocze after each step of Slice 8 and his clothes, the share of each order, the rungs left out and why, both margins of
  each pair measured twice and whether the limit of 20 fits the craftsman's maps, each older map whose margin fell by half or more with both figures, the comparison of the mage's maps, and that the author has not confirmed the choices of the day's advisor; no content of a program stands in its tables. Both copies of the balance skill, kept the same byte for byte, say: the archetype of a map's data measures it, and beside the mage the craftsman measures a map that opens
  such a map or that has a program of his; where he has his practice, stock and one stone from; that each program names its archetype and counts for it alone; that orders are measured without enchanted things; what `sweep`, `trace`, `loop`, `check-map` and `campaign` do; the new maps wherever the skill lists or counts maps and programs, the timings marked as taken on the older set; that one map run is enough, a pair under 20 is measured again and both figures are told;
  that a margin of an older map fallen by half is told, with the word that it may be chance under 20; where the „before” comes from; and that 20 was reckoned on the maps before the orders. Nothing a user sees changes.
  From Slice 2: both copies of the balance skill at lines 429-430 say that a change of comments alone in a loaded file counts as a change of code; they also name the two exceptions, the file of the maps and a plain data file that it alone loads.
  From Slice 4: both copies of the balance skill, at line 31 on `campaign` and line 68 on `--practice` and `--ranks`, say that the single-map modes build the character the map's data name and that `campaign` refuses a map measured by another archetype than the mage.
  From Slice 5: both copies of the balance skill at lines 221-229 also say that a program names its archetype, and at lines 267-296 what a craftsman gets from the stock and his stone.
  From Slice 6: both copies of the balance skill at lines 191-210, 267-293, 326-329 and 396-399 name the archetype with best program, practice, stock, opener and a wall's candidates, and at line 319 the line of the craftsman's maps in the output; with `--programs` holding no program of the second character on a map it needs, that character is left out with no word.
  From Slice 7: both copies of the balance skill give 29 maps at lines 346, 641 and 676.
  The task changed on 2026-12-25: To do, item 11, as the frozen copy gives it, no longer holds on the judgement after playing. The description asks for no judgement that anything depends on; it names in one sentence what is worth seeing while playing, the orders with enchanted things among it.
  From Slice 9: the reference programs are 52, where both copies of the balance skill say 47 at lines 136 and 641.
  The figures of the earlier steps stand in `.runs/task-cycles/mapy-rzemieslnika/reports/`, in the reports of Slices 8, 9, 13, 14, 15 and 19 (executor-N-report.md), which this slice may read. So far three quick measurements of every map were made with an order map in them (one in Slice 9, two in Slice 14), and none failed. The game now holds 37 maps and 55 reference programs, and both copies of the skill list the maps at line 42 without the orders and their rungs.
- **Change:** `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:104-108` To do, item 8 · `.runs/task-cycles/mapy-rzemieslnika/task.md:112-119` To do, item 11 · `.runs/task-cycles/mapy-rzemieslnika/task.md:473-493` Settlements to record · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:111-128` Margins of the maps · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:157-169` Commands · `foundations/decisions.md:15054-15069` D-428 · `foundations/decisions.md:15071-15084` D-429 · `foundations/decisions.md:6828-6847` D-438 · `foundations/decisions.md:6849-6866` D-448 · `foundations/decisions.md:6868-6881` D-449 · `foundations/decisions.md:15202-15217` D-980 · Foundation entries, rows 2, 3, 4 and 8 · `foundations/part_map.md:143-160` agent-workflow, part map · `guidelines/coding-balance-instrument.md` · `tests/agent_workflow/test_loop2_balance_skill.py` · the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base
- **Model:** same — figures of several measurements are compared and judged
- **Risk:** none
- **Checks:** through the shared queue, in the background, `npm run --silent balance -- progression --saved .runs/pomiary/saved --out <file in the executor's directory>` passes every condition of every map; `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`; `python -B .the-way/instruction-files/check_instructions.py`;
  `git diff --no-index .claude/skills/loop2-balance .agents/skills/loop2-balance` prints nothing
- **Depends on:** Slice 9 · Slice 14 · Slice 17

### Slice 19 — The window of the end stays readable on the phone when a map opens many maps

- **Goal:** Since Zbocze opens six maps, the window of its end holds eight buttons, and at 360 × 740 the scrolling part of the report between the title and the buttons is 29 px high (24 px at 360 × 640). After the slice the report is readable on the phone at 360 × 740 and 360 × 640 with these eight buttons: the buttons stay fixed at the bottom, as D-368 gives, and scroll in an area of their own, at most about 30 % of the screen's height, each still reachable and at least 48 px for touch (D-396). The computer layout and a window with few buttons do not change. A test that fails first holds it, as `guidelines/testing.md` gives for a fault only a browser shows. The walk looks at the window with eight buttons at both heights, with the warnings of „Restart” where the window can hold them, and on the computer, and pushes a screenshot of the phone for the request. Where the styleguide or a decision forbids a scrolling area of the buttons, the slice returns the question.
  Settled by the day's advisor in independent mode, not yet confirmed by the project's author: (1) „Restart” and „Zakończ” stand outside the scrolling area, always visible; only the „Otwarte: …” buttons scroll; (2) it shows that there is more to scroll: the last visible button is cut about half, or the area says how many maps opened — where the second needs more than a small change, keep the cut button and build nothing more; (3) with few buttons and on the computer the window looks as today, and every button is reachable by keyboard. Walk it at 360 × 740 after completing Zbocze and on a map that opens one map, and push both screenshots for the request. Where (1) to (3) replace „the buttons stay fixed at the bottom” above, they hold.
- **Change:** `src/browser/run-screen.css` · `tests/browser/` · `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/reports/executor-13-report.md` · `foundations/decisions.md` D-368 and D-396 · `foundations/part_map.md` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` the screen of a map run, two layouts, a change is checked in both layouts · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — a fix of one screen, seen in a browser
- **Risk:** none
- **Checks:** the failing test first, then passing; `npm test -- tests/view/end-window-lines.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk
- **Depends on:** Slice 13

## Coverage

| What the task requires | Slices or entries |
|---|---|
| *Need*, orders that count only what the character makes there | Slices 7, 9, 13, 14 |
| To do, item 1: streak, list of things not brought, test of ingredients, knife thrown | Slices 7, 9, 10, 16 |
| To do, item 2: eight maps, order, texts | Slices 7, 14, 15 |
| To do, item 2: tuning, base first, rungs last and droppable, limits | Slices 9, 14 |
| To do, item 3 | Slices 7, 10 |
| To do, item 4 | Slices 7, 13, 15 |
| To do, item 5 | Slices 6, 9, 18 |
| To do, item 6 | Slices 4, 5, 6, 8; Foundation entries, rows 1 to 6 |
| To do, item 7 | Slice 9 |
| To do, item 8, one passing measurement, second measurements, margins, the skill | Slices 9, 14, 18 |
| To do, item 9, the saved game does not change; the description tells of the maps open at once | Slices 7, 13; the description of the request, by the orchestrator |
| To do, item 10 | Foundation entries, rows 1 to 9; Slice 14 for the rungs in D-466 |
| To do, item 11 | Slices 8, 9, 13, 14, 15 and 18 give the figures and links; the orchestrator writes the description |
| To do, item 12 | Slice 1 |
| To do, item 13 | Slice 1 |
| *Acceptance criteria* 1 and 2 | Slices 10, 13 |
| *Acceptance criteria* 3, what is not brought in | Slices 7, 13 |
| *Acceptance criteria* 4, playable without tasks 12 and 13 | Slices 7, 9, 10 |
| *Acceptance criteria* 5, wyręb II and wataha II keep their numbers | Slices 9, 18 |
| *Acceptance criteria* 6, no content of programs in the tables | Slice 18 |
| *Settlements to record*, row 2 | Slices 7, 10, 14 |
| *Settlements to record*, row 8 | Foundation entries, row 3; Slice 6 |
| *Settlements to record*, row 9 | Foundation entries, rows 4, 5 and 6; Slice 6 |
| *Settlements to record*, row 10 | Slices 7, 14 |
| *Settlements to record*, row 14 | Slices 7, 10 |
| *Settlements to record*, row 15 | Slices 10, 16 |
| *Settlements to record*, row 18 | Slice 18 |
| *Settlements to record*, row 19 | Foundation entries, rows 3 and 4; Slice 6 |
| *Settlements to record*, row 20 | Foundation entries, rows 5 and 6; Slice 5 |
| *Settlements to record*, row 21 | Foundation entries, row 3; Slice 1 |
| *Settlements to record*, rows 22 and 23 | Slice 18 |
| *Settlements to record*, row 25 | Slice 1 |
| Choice 1 of the day's advisor, the quick measurement | Slices 9, 14, 18 |
| Choice 2 of the day's advisor, layouts from existing pictures, screenshots | Slices 7, 13, 15 |
| Choice 3 of the day's advisor, the archetype of a program, the mage's results the same, a test for the mage | Foundation entries, row 8; Slices 5, 6, 10, 16 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The data of the order maps stand in `src/browser/sim/data/map-rows-orders.ts`, spread into `maps.ts` | all in `maps.ts`: 715 counted lines and about 38 for each base map and 16 for a rung give about 930, over 800 | one file merged back |
| The fingerprint leaves out a plain data file that only the file of the maps loads (Slice 2) | counting it as code: every tuned number would make the next quick measurement count everything anew, about 13 minutes instead of a part | a stale saved result, which the test of Slice 2 and the full measurement after the merge guard |
| The refusals leave `balance/progression.mjs` before anything is added (Slice 3): 770 counted lines and about 60 added pass 800 | an exception of the rule of size | a file more |
| The field is named `measuredBy`, optional, the mage where absent, inherited by a rung | an entry on every map, a change of 29 maps for nothing | a rename in one type and the instrument |
| The craftsman measures beside the mage a map that opens his map or for which he has a program | a list of such maps in the instrument, to be edited by hand at step 2 of To do, item 6 | one condition in the instrument |
| New programs stand at the end of the file of the reference programs | beside their map: the labels P1, P2… of the mage's programs would move and the comparison with the base would show it | order in a file |
| The tests' lists change after the base maps are tuned (Slices 10 to 12), so tests stay failing through Slices 7 to 9 | with the maps in Slice 7, and again after tuning | a fault these tests would show is seen two slices later |
| Slice 7 walks the look and the texts, and Slice 13 walks the orders in play once the numbers are final | the whole walk in Slice 7, repeated after tuning; departs from the letter of the rule that a shown change is walked at once | a fault of a screen with an order is seen after tuning |
| A rung stands with its opener's layout until it passed, then gets its own (Slices 14, 15) | a layout for each rung before the measurement: work lost with a dropped rung | tests of the scene fail between two slices |
| A slice reads `guidelines/testing.md` without most of *Trust boundaries* and the styleguide by the sections of its screens | both whole: about 187 000 tokens with the coding guidelines, over the limit of a slice; earlier cycles read them so | a rule of an unread section is missed and found by the review |
