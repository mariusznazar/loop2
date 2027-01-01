# Plan — Pierwsza podróż

- Task: `docs/task-cycles/pierwsza-podroz/task.md`
- Spec: none
- Base: cfd1bea365aacb6d822787e4643f59c9f342be5d

The ranges of the foundation's files are those of the base; after Slice 1 find an entry by its number. "Foundation entries, row n" is the entry written by Slice 1 for row n of the task's *Settlements to record*. Every slice runs focused tests only: no slice runs the whole `npm test`, `tests/sim` or `tests/view` on this computer. The module `outing.ts` of Slice 2 (`src/browser/sim/`) and the other modules a slice makes do not stand on the base, so *Read* names none of them: a slice reads those its *Goal* names when it starts. *Can run beside* names the slices that share no file of *Change* with this one and that neither needs the other. A whole run is ordered in CI with `gh workflow run tests.yml -R mariusznazar/loop2 --ref <branch>`.

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-1470, strip, page and card of the journey, with D-272, D-325 and D-329 | decision, new and changed | row 1 of *Settlements to record* | Slice 20 |
| D-1473, with D-311 | decision, new | row 2 of *Settlements to record* | Slice 22 |
| D-368 | decision, changed | row 3 of *Settlements to record* | Slices 3, 18 |
| D-1472, D-505, with D-280 and D-447 | decision, new and changed | row 4 of *Settlements to record* | Slices 10, 19 |
| D-368, D-53 | decision, changed | row 5 of *Settlements to record* | Slice 18 |
| D-1474, with D-96 | decision, new | row 6 of *Settlements to record* | Slices 9, 22 |
| D-1475, with D-305 | decision, new | row 7 of *Settlements to record* | Slice 3 |
| D-130 | decision, changed | row 8 of *Settlements to record* | Slices 3, 6, 21, 22 |
| D-171, with D-164 and the terms „copy”, „trip plan” and „camp program”, which name the journey | decision and glossary, changed | row 9 of *Settlements to record* | Slices 2, 16, 22 |
| D-310, D-172, D-287 | decision, changed | row 10 of *Settlements to record* | Slices 4, 15, 16, 19 |
| D-118, D-402, D-548 | decision, changed | row 11 of *Settlements to record* | Slices 4, 7 |
| D-41, D-42, invariant design-token-contrast | decision and invariant, changed | row 12 of *Settlements to record* | Slices 5, 11 |
| D-207 | decision, changed | row 13 of *Settlements to record* | Slice 21 |
| D-281, invariant page-address-fragment | decision and invariant, changed | row 14 of *Settlements to record* | Slices 9, 20 |
| D-283 | decision, changed | row 15 of *Settlements to record* | Slices 21, 22 |
| D-338, D-339, term „chronicle” | decision and glossary, changed | row 16 of *Settlements to record* | Slice 17 |
| D-344 | decision, changed | row 17 of *Settlements to record* | Slice 17 |
| D-1471, "When can a character go on a journey, and which lands stand in it?" | decision, new | the project's decision, whole | Slices 4, 20, 24 |

## Slices

### Slice 1 — The foundation says what a journey looks like to the player

- **Goal:** Write the entries of the table *Foundation entries*, each through the method file of its element under `.the-way/elements/`, before the code that follows them. D-1470 and D-1471 are new and stand in the section "Journeys" of the log; every other row adds a sentence to a standing entry or narrows one. A test quotes many of the standing sentences in its `decision:` line, so a row **adds** a sentence and leaves each quoted sentence word for word as it stands; search `tests/` for `decision: D-<number>` before changing one. Rows 12 and 14 also bring the invariants `design-token-contrast` and `page-address-fragment` in line. An entry names where it is checked only by a test that stands; the tests that cite the new sentences come with the slices of the code.
- **Change:** `foundations/decisions.md` ·
  `foundations/glossary.md` ·
  `foundations/invariants.md`
- **Read:** `docs/task-cycles/pierwsza-podroz/task.md` ·
  `.the-way/guidelines/prose.md` ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/template.md` ·
  `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `.the-way/elements/invariants/skill/SKILL.md` ·
  `.the-way/elements/invariants/template.md` ·
  `.the-way/elements/glossary/skill/SKILL.md` ·
  `.the-way/elements/glossary/template.md` ·
  `foundations/decisions.md:5775-5867` D-272 ·
  `foundations/decisions.md:13134-13156` D-325 ·
  `foundations/decisions.md:13221-13243` D-329 ·
  `foundations/decisions.md:13794-13910` D-311 ·
  `foundations/decisions.md:14291-14312` D-368 ·
  `foundations/decisions.md:4860-4956` D-280 ·
  `foundations/decisions.md:5270-5292` D-447 ·
  `foundations/decisions.md:13461-13472` D-505 ·
  `foundations/decisions.md:13110-13132` D-53 ·
  `foundations/decisions.md:3287-3311` D-96 ·
  `foundations/decisions.md:12389-12459` D-305 ·
  `foundations/decisions.md:6462-6480` D-130 ·
  `foundations/decisions.md:10571-10595` D-171 ·
  `foundations/decisions.md:12902-12943` D-310 ·
  `foundations/decisions.md:10597-10613` D-172 ·
  `foundations/decisions.md:13729-13792` D-287 ·
  `foundations/decisions.md:9328-9361` D-118 ·
  `foundations/decisions.md:4567-4586` D-402 ·
  `foundations/decisions.md:4657-4679` D-548 ·
  `foundations/decisions.md:5484-5497` D-41 ·
  `foundations/decisions.md:5499-5520` D-42 ·
  `foundations/decisions.md:4180-4250` D-207 ·
  `foundations/decisions.md:4958-4996` D-281 ·
  `foundations/decisions.md:13687-13703` D-283 ·
  `foundations/decisions.md:14632-14657` D-338 ·
  `foundations/decisions.md:14659-14705` D-339 ·
  `foundations/decisions.md:14888-14923` D-344 ·
  `foundations/decisions.md:10446-10463` D-164 ·
  `foundations/decisions.md:17406-17623` section Journeys ·
  `foundations/glossary.md:32-37` camp program ·
  `foundations/glossary.md:205-210` copy ·
  `foundations/glossary.md:230-235` trip plan ·
  `foundations/glossary.md:292-297` chronicle ·
  `foundations/glossary.md:461-470` journey ·
  `foundations/invariants.md:508-517` design-token-contrast ·
  `foundations/invariants.md:1478-1487` page-address-fragment
- **Model:** same — some thirty entries are brought in line with each other and with the sentences the tests quote
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` and then the same command without the flag: no quotation of a test is reported as standing in no entry
- **Depends on:** none
- **Can run beside:** Slice 2

### Slice 2 — The simulation shows a journey as the run of a game state

- **Goal:** Give the new module `outing.ts` what the screens of a journey read and act through. The type `ShownRun` is a map run or a journey. `shownRun(state)` gives the run a shown state holds, typed `ShownRun | null`, and `mapRun(state)` gives it only where it is a map run. `journeyShown(state)` gives a game state with the journey in the place of the map run, with the journey's own counts of its rules, pause and discovery, no program of counts and no marks at its rules, or null where no journey stands; the same state gives the same object (a WeakMap by state), so that the caches keyed by the state go on working. `inJourney(state, act)` carries out an act of the simulation on that shown state and gives the whole game back with the map run of the other character untouched and the journey changed: with it „Zapisz w programie”, „Zapisz jako nowy program”, „Porzuć zmiany”, an edit of the copy, an edit of a function in the copy and the switch to another program work on the journey's copy. A change of the program in a journey tells of no lost streak. What a save changes in the saved programs the map run's screen sees as it sees a change from Programy today. `deleteRefusal` and `deleteFunction` refuse a function that only the copy of a journey uses, as they do for a map run. „Teraz” of a journey that came back says „Postać wróciła do obozu”, and the reading of „Teraz / Potem”, of the turns of a fight and of the signs at the rules works for a journey. The tests cite only sentences that stand already, since this slice may run beside Slice 1.
- **Change:** `src/browser/sim/outing.ts` ·
  `src/browser/sim/types.ts` ·
  `src/browser/sim/journey.ts` ·
  `src/browser/sim/run-readouts.ts` ·
  `src/browser/sim/now-next.ts` ·
  `src/browser/sim/function-acts.ts` ·
  `src/browser/sim/programs.ts` ·
  `tests/sim/outing.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:63-63` To do 8 ·
  `docs/task-cycles/pierwsza-podroz/task.md:175-175` Context, PR 331 ·
  `docs/task-cycles/pierwsza-podroz/task.md:250-266` Settlements to record, rows 9 and 17 ·
  `foundations/decisions.md:17410-17424` D-1160 ·
  `foundations/decisions.md:17426-17442` D-1161 ·
  `tests/sim/journey-fixture.mjs` ·
  `src/browser/sim/game.ts:60-400` setProgram, newGame ·
  `src/browser/sim/game.ts:780-900` passMinutes ·
  `foundations/invariants.md:908-917` copy-save ·
  `foundations/invariants.md:898-907` saved-program-edit
- **Model:** strongest — the one way a journey is read and changed is designed here, and every later slice rests on it
- **Risk:** none
- **Checks:** `npm test -- tests/sim/outing.test.mjs` ·
  `npm test -- tests/sim/journey-beside.test.mjs` ·
  `npm test -- tests/sim/function-acts.test.mjs` ·
  `npm test -- tests/sim/rule-signs.test.mjs` ·
  `npm test -- tests/invariants/test_simulation_type_check.py`
- **Depends on:** none
- **Can run beside:** Slices 1, 5

### Slice 3 — A journey has its pace, its farthest tile and the marks at its rules

- **Goal:** Add three things to the simulation. (1) `journeyPace` of the game state, `1` in a new game, with the paces `1` and `2` in the balance data and `setJourneyPace`; a journey passes at it and never at the pace of the maps. (2) `farthest` of a journey: the largest distance from the camp, in tiles of the hex grid, of a tile the character stood on in it, `0` at the start, counted after every step. (3) The marks of D-305 at the rules of a journey, kept with the journey and apart from those of the map run, for two reasons only, conditions that contradict each other and a „Wędruj” above that covers the rule; never for a number of things to gather. The 15 seconds, the sentences and the going of a mark are those of a map, counted at the journey's pace. `journeyShown` and `inJourney` carry the pace and the marks. A test shows that the marks are judged anew in the very minute in which the character steps on a tile of a land that suppresses other skills (the last acceptance criterion). Nothing changes on a map. The saved game does not know the new fields yet, so `tests/sim/saved-game*.test.mjs`, `tests/sim/carried-*.test.mjs` and the type check may fail on `saved-game.ts` and `carried-save.ts` only, and so may the tests of the page that save or load a game; Slices 6, 7 and 8 bring them back.
- **Change:** `src/browser/sim/types.ts` ·
  `src/browser/sim/journey.ts` ·
  `src/browser/sim/outing.ts` ·
  `src/browser/sim/game.ts` ·
  `src/browser/sim/fault-marks.ts` ·
  `src/browser/sim/rule-faults.ts` ·
  `src/browser/sim/data/balance.ts` ·
  `tests/sim/journey-pace.test.mjs` ·
  `tests/sim/journey-faults.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-content-data.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:64-64` To do 9 ·
  `docs/task-cycles/pierwsza-podroz/task.md:65-71` To do 10 ·
  `docs/task-cycles/pierwsza-podroz/task.md:81-86` Acceptance criteria ·
  `foundations/decisions.md:12389-12459` D-305 ·
  `foundations/decisions.md:6462-6480` D-130 ·
  Foundation entries, rows 3, 7 and 8 ·
  `tests/sim/journey-fixture.mjs` ·
  `tests/sim/fault-marks-fixture.mjs` ·
  `src/browser/sim/surroundings.ts`
- **Model:** same — the judging of the marks meets two kinds of run in several places
- **Risk:** none
- **Checks:** `npm test -- tests/sim/journey-pace.test.mjs` ·
  `npm test -- tests/sim/journey-faults.test.mjs` ·
  `npm test -- tests/sim/fault-marks.test.mjs` ·
  `npm test -- tests/sim/fault-marks-kept.test.mjs` ·
  `npm test -- tests/sim/journey-run.test.mjs` ·
  `npm test -- tests/sim/player-map-run-pace.test.mjs`
- **Depends on:** Slice 2 · rows 3, 7, 8 (Slice 1)
- **Can run beside:** Slices 4, 5, 11–15, 17

### Slice 4 — The solving of „Las — głębiej” opens the journeys

- **Goal:** The data of the lands name the map whose solving opens the journeys, and the new module `journey-opening.ts` says from the solved maps whether they are open; no file of the view names that map. The minute that solves it reveals „Idź — obóz” together with what else the minute reveals, as a map's recipe is (`withRecipe`, `isRecipe`), and no earning loop or camp does. A reset of „Odkrycia” alone keeps the action known while the map is solved; a reset of „Mapy” closes the journeys and leaves the action known. The data of the lands also give each land the name the player reads, „Las”, „Pustkowie” and „Martwa strefa”, and its temperatures as the page of the journey writes them. The reason of a suppressed skill is „wygaszone w tej krainie” where the run is a journey and stays „wygaszone na tej mapie” on a map.
- **Change:** `src/browser/sim/data/lands.ts` ·
  `src/browser/sim/journey-opening.ts` ·
  `src/browser/sim/map-recipe.ts` ·
  `src/browser/sim/reset-scope.ts` ·
  `src/browser/sim/understanding.ts` ·
  `tests/sim/journey-opening.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-content-data.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:25-29` To do 1 ·
  `docs/task-cycles/pierwsza-podroz/task.md:36-43` To do 3 ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  `docs/task-cycles/pierwsza-podroz/task.md:165-165` Context, the pattern of the recipe ·
  `foundations/decisions.md:9328-9361` D-118 ·
  `foundations/decisions.md:9850-9865` D-1006 ·
  `foundations/decisions.md:4567-4586` D-402 ·
  `foundations/decisions.md:4657-4679` D-548 ·
  Foundation entries, rows 10, 11 and the row of D-1471 ·
  `src/browser/sim/surroundings.ts` ·
  `src/browser/sim/game.ts:780-900` passMinutes
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/sim/journey-opening.test.mjs` ·
  `npm test -- tests/sim/map-recipe.test.mjs` ·
  `npm test -- tests/sim/reset-scope.test.mjs` ·
  `npm test -- tests/sim/suppression-reasons.test.mjs` ·
  `npm test -- tests/sim/completed-understanding.test.mjs` ·
  `npm test -- tests/sim/content-identifiers.test.mjs`
- **Depends on:** Slice 2 · rows 10, 11, D-1471 (Slice 1)
- **Can run beside:** Slices 3, 5, 16

### Slice 5 — The colours of the three lands

- **Goal:** Three roles of colour for a revealed tile of a journey: Las `#3f6e54`, Pustkowie `#8a5a40`, Martwa strefa `#676379`, each with its `Source:`, its row in the Roles table of the styleguide and its sample on the kitchen-sink page. The contrast test holds each at 3:1 or more against `tile-hidden` and against `character`, without rounding, since Las stands at the threshold itself. The slice also creates and links from the page four stylesheets that hold only their opening comment, `journey-map.css`, `journey-strip.css`, `journey-page.css` and `journey-run.css`, so that the slices that fill them change no common file.
- **Change:** `src/browser/tokens.css` ·
  `src/browser/index.html` ·
  `src/browser/journey-map.css` ·
  `src/browser/journey-strip.css` ·
  `src/browser/journey-page.css` ·
  `src/browser/journey-run.css` ·
  `src/browser/kitchen-sink/role-samples.tsx` ·
  `guidelines/styleguide-browser-view.md` ·
  `tests/invariants/test_design_token_contrast.py`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/tokens.css:40-60` tile-hidden, tile-revealed ·
  `docs/task-cycles/pierwsza-podroz/task.md:50-53` To do 5 ·
  `docs/task-cycles/pierwsza-podroz/task.md:155-155` Context, the colours of the lands ·
  `foundations/decisions.md:5484-5497` D-41 ·
  `foundations/decisions.md:5499-5520` D-42 ·
  Foundation entries, row 12
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_design_token_contrast.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py`
- **Depends on:** Slice 1 · row 12
- **Can run beside:** Slices 2–4, 6–10, 12–19, 21, 23

### Slice 6 — The saved game keeps the pace, the farthest tile and the marks

- **Goal:** Raise the version of the saved game by one and let the writer and the strict reader take `journeyPace` of the game and `farthest` and the marks of a journey. The reader refuses a pace that is no pace of a journey, a `farthest` that is no whole number from 0 or lies below the distance of the tile the character stands on, and a mark whose reason no journey can give or whose rule its copy does not hold. The number written here is the next after that of the branch; it becomes 52 when main, which brings 51 of another task, is joined (Choices). `saved-game.test.mjs` and the tests of the reader of older versions may fail until Slice 7, `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` until Slice 8. Until this slice the build stops on two type errors of `saved-game.ts` that Slice 3 leaves (the journey’s `farthest` and `ruleFaults`, the game’s `journeyPace`), so no test runs on its base; `fault-marks.test.mjs`, `fault-marks-kept.test.mjs` and the case of `outing.test.mjs` that saves and loads a journey fail with it too and pass again with this slice.
- **Change:** `src/browser/sim/saved-game.ts` ·
  `tests/sim/saved-game-fixture.mjs` ·
  `tests/sim/saved-game-documents.mjs` ·
  `tests/sim/saved-game-journey.test.mjs` ·
  `tests/sim/saved-game-dish.test.mjs` ·
  `tests/sim/saved-game-fight.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/sim/saved-game.ts:140-160` SAVED_GAME_VERSION ·
  `src/browser/sim/saved-game.ts:410-425` PACES ·
  `src/browser/sim/saved-game.ts:590-680` ruleFaults ·
  `src/browser/sim/saved-game.ts:1860-1900` JOURNEY_KEYS ·
  `src/browser/sim/saved-game.ts:2260-2360` journeyOf ·
  `src/browser/sim/saved-game.ts:2660-2860` the reader of the game state ·
  `docs/task-cycles/pierwsza-podroz/task.md:78-78` To do 14 ·
  Foundation entries, row 8 ·
  `src/browser/sim/types.ts:1080-1285` GameJourney, GameState ·
  `foundations/invariants.md:1088-1097` save-version ·
  `foundations/invariants.md:1438-1447` saved-game-reader
- **Model:** same — the strict reader must hold for any document
- **Risk:** trust boundary — the saved game
- **Checks:** `npm test -- tests/sim/saved-game-journey.test.mjs` ·
  `npm test -- tests/sim/saved-game-dish.test.mjs` ·
  `npm test -- tests/sim/saved-game-fight.test.mjs` ·
  `npm test -- tests/sim/saved-game-camp.test.mjs` ·
  `npm test -- tests/sim/fault-marks.test.mjs` ·
  `npm test -- tests/sim/fault-marks-kept.test.mjs` ·
  `npm test -- tests/sim/outing.test.mjs` ·
  `npm test -- tests/sim/journey-run.test.mjs` ·
  `npm test -- tests/sim/journey-faults.test.mjs`
- **Depends on:** Slices 3, 4
- **Can run beside:** Slices 5, 11–18

### Slice 7 — An older saved game gets its pace and knows the way to the camp

- **Goal:** A carried game of an older version gets the journey's pace „1×”; one of the new version, rescued, keeps its own. Where „Las — głębiej” is solved, by the rule of `journey-opening.ts`, the carried game knows „Idź — obóz”. A journey in an older save ends as it does today. The version that stops being the current one leaves its document, its row in the test of the versions and its own file of the test of the fields, by steps 1, 2 and 4 of "Wersja podnoszona razem z kształtem".
- **Change:** `src/browser/sim/carried-save.ts` ·
  `tests/sim/saved-game.test.mjs` ·
  `tests/sim/carried-fields-fixture.mjs` ·
  `tests/sim/carried-versions.test.mjs` ·
  `tests/sim/carried-document-50.mjs` ·
  `tests/sim/carried-fields-50.test.mjs` ·
  `tests/sim/carried-journey.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `tests/sim/saved-game.test.mjs:95-400` the documents of the versions ·
  `tests/sim/saved-game.test.mjs:855-880` the version another one stands for ·
  `tests/sim/carried-fields-49.test.mjs` ·
  `docs/task-cycles/pierwsza-podroz/task.md:25-29` To do 1 ·
  `docs/task-cycles/pierwsza-podroz/task.md:78-78` To do 14 ·
  `foundations/decisions.md:9328-9361` D-118 ·
  `foundations/decisions.md:4657-4679` D-548 ·
  Foundation entries, rows 8 and 11 ·
  `foundations/invariants.md:1088-1097` save-version ·
  `foundations/invariants.md:1438-1447` saved-game-reader
- **Model:** same — the reader of older versions is checked field by field
- **Risk:** trust boundary — the saved game of an older version
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` ·
  `npm test -- tests/sim/carried-fields-50.test.mjs` ·
  `npm test -- tests/sim/carried-fields.test.mjs` ·
  `npm test -- tests/sim/carried-fields-versions.test.mjs` ·
  `npm test -- tests/sim/carried-version-groups.test.mjs` ·
  `npm test -- tests/sim/carried-versions.test.mjs` ·
  `npm test -- tests/sim/carried-journey.test.mjs` ·
  `npm test -- tests/sim/carried-save.test.mjs`
- **Depends on:** Slice 6 · row 11 (Slice 1)
- **Can run beside:** Slices 5, 8–21, 23

### Slice 8 — Two tests of the saved game name the new version

- **Goal:** `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` hold the number of the version in three assertions and one comment; they take the number Slice 6 wrote. Nothing else of them changes.
- **Change:** `tests/sim/saved-game-pieces.test.mjs` ·
  `tests/sim/saved-game-spells.test.mjs`
- **Read:** `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:78-78` To do 14
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game-pieces.test.mjs` ·
  `npm test -- tests/sim/saved-game-spells.test.mjs`
- **Depends on:** Slice 6
- **Can run beside:** Slices 5, 7, 9–23

### Slice 9 — The addresses of the page and of the screen of a journey

- **Goal:** Two kinds of screen: `journeyPage` at `#/mapy/podroz`, read before the address of a map, and `journey` at `#/postac/{n}/podroz`. Before the journeys are open the first leads to Siedziba, as the address of a closed map does; the second leads to Postać of the character where that character is on no journey and to Siedziba where there is no such character. The menu marks „Mapy” for the page and nothing for the screen. A loaded game opens the map run where there is one and the screen of the journey where there is only a journey. The entries of the two screens, `journey-page-entry.ts` and `journey-entry.ts`, join the table of the view; until Slices 20 and 22 fill them each draws only its heading, and nothing of the game links to them. `tests/browser/screen-layout.test.mjs` fails for the two new kinds until Slice 24. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/screen-address.ts` ·
  `src/browser/view/game-view.ts` ·
  `src/browser/view/journey-entry.ts` ·
  `src/browser/view/journey-page-entry.ts` ·
  `tests/view/screen-address.test.mjs` ·
  `tests/view/journey-address.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:36-43` To do 3 ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:72-75` To do 11 ·
  `foundations/decisions.md:4958-4996` D-281 ·
  `foundations/decisions.md:3287-3311` D-96 ·
  Foundation entries, rows 6 and 14 ·
  `src/browser/view/screen-registry.ts:20-90` ScreenEntry ·
  `foundations/invariants.md:1478-1487` page-address-fragment
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** trust boundary — the page address
- **Checks:** `npm test -- tests/view/screen-address.test.mjs` ·
  `npm test -- tests/view/journey-address.test.mjs` ·
  `npm test -- tests/view/screen-registry.test.mjs` ·
  `npm test -- tests/view/page-screens-by-address.test.mjs`
- **Depends on:** Slices 4, 6 · rows 6, 14 (Slice 1)
- **Can run beside:** Slices 5, 7, 8, 11–18, 21

### Slice 10 — The menu bar leads back to the journey

- **Goal:** The bar holds „Wróć do podróży · {kraina} · minuta {m}” on every screen but that of the journey, after „Wróć do przejścia · …”, which stays first; on the screen of one of the two the link to the other stays. In the phone layout each has a row of its own. The place a screen reports gets a second field for it, left out where no journey stands, so that the field of today keeps its shape. `returnToRunEntry` takes the map run by `mapRun`. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/screen-address.ts` ·
  `src/browser/view/screen-registry.ts` ·
  `src/browser/view/page-places.ts` ·
  `src/browser/view/menu-bar.tsx` ·
  `src/browser/styles.css` ·
  `tests/view/journey-links.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/styles.css:76-130` the menu bar ·
  `src/browser/styles.css:305-346` the shell in the phone layout ·
  `docs/task-cycles/pierwsza-podroz/task.md:72-75` To do 11 ·
  Foundation entries, row 4
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** trust boundary — `screen-address.ts`, which reads the page address
- **Checks:** `npm test -- tests/view/journey-links.test.mjs` ·
  `npm test -- tests/view/menu-bar.test.mjs` ·
  `npm test -- tests/view/menu-bar-look.test.mjs` ·
  `npm test -- tests/view/screen-registry.test.mjs`
- **Depends on:** Slice 9 · row 4 (Slice 1)
- **Can run beside:** Slices 5, 7, 8, 11–23

### Slice 11 — The drawing of the world and the area around it

- **Goal:** The drawing of a journey shows every revealed tile, with one ring of hidden neighbours around them, in the drawing, in „Powiększ” and in the tab „Teren”. The tile of the camp has one large icon of a campfire and no resource. A revealed tile has the colour of its land (Slice 5), and a legend „Las”, „Pustkowie”, „Martwa strefa” stands under the drawing and in the window „Powiększ”. The table of tiles lists the revealed tiles of a journey. A minute that reveals no tile reckons no tile again, so that a world of 1800 minutes keeps up at „2×”. The line of practice in this run has no place in a journey. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/terrain-picture.ts` ·
  `src/browser/view/terrain-drawing.tsx` ·
  `src/browser/view/tile-list.ts` ·
  `src/browser/view/tile-table.tsx` ·
  `src/browser/view/map-card.tsx` ·
  `src/browser/view/world-area.tsx` ·
  `src/browser/view/status-row.ts` ·
  `src/browser/view/trip-lines.ts` ·
  `src/browser/journey-map.css` ·
  `tests/view/journey-terrain.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:50-53` To do 5 ·
  `docs/task-cycles/pierwsza-podroz/task.md:81-86` Acceptance criteria ·
  Foundation entries, row 12 ·
  `src/browser/sim/journey-tiles.ts` ·
  `foundations/invariants.md:364-373` terrain-drawing-numbers ·
  `foundations/invariants.md:1638-1647` journey-tiles
- **Model:** same — the drawing must keep up with a growing world
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-terrain.test.mjs` ·
  `npm test -- tests/view/terrain-picture.test.mjs` ·
  `npm test -- tests/view/terrain-drawing-numbers.test.mjs` ·
  `npm test -- tests/view/tile-list.test.mjs` ·
  `npm test -- tests/view/map-window.test.mjs` ·
  `npm test -- tests/view/world-area.test.mjs`
- **Depends on:** Slices 2, 4, 5
- **Can run beside:** Slices 3, 6–10, 12–21, 23

### Slice 12 — The background of the scene follows the land

- **Goal:** The scene of a journey has the landscape of the kind of place of the land of the character's tile, forest for Las, `wasteland` and `deadZone`, with the layout, the hour and the weather of the first map of that kind in the data. It changes at once as the character steps over the border. There is no warmth of a streak. A journey that came back ends the scene as a solved map does, with the whole gold; one that ended in a death ends as a death on a map. No new picture or effect is made: only a landscape that stands is picked. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/scene-picture.ts` ·
  `src/browser/view/map-landscape.ts` ·
  `src/browser/view/scene-moments.ts` ·
  `src/browser/view/scene-actions.ts` ·
  `src/browser/view/scene-fight.ts` ·
  `tests/view/journey-scene.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:54-54` To do 6 ·
  `src/browser/sim/journey-tiles.ts`
- **Model:** same — the scene ends in several ways that a journey shares only in part
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-scene.test.mjs` ·
  `npm test -- tests/view/scene-picture.test.mjs` ·
  `npm test -- tests/view/map-landscape.test.mjs` ·
  `npm test -- tests/view/scene-fight-end.test.mjs`
- **Depends on:** Slices 2, 4
- **Can run beside:** Slices 3, 5–11, 14–21, 23

### Slice 13 — The scene is kept and drawn for a journey

- **Goal:** The host, the memory and the view of the scene take a journey: a start and a „Restart” of a journey begin the scene anew as those of a map run do, a step into another land loads and draws its landscape at once, and a return or a death ends the scene with its moment. Another character's map run seen after the journey never shows what the memory held of the journey. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game. The host takes the map of the scene from `sceneMapOf(run)` of `map-landscape.ts` (Slice 12) in place of `run.mapId`, in `drawing.follow` and `deps.readLook`.
- **Change:** `src/browser/view/scene-host.ts` ·
  `src/browser/view/scene-memory.ts` ·
  `src/browser/view/scene-view.tsx` ·
  `tests/view/journey-scene-host.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/scene-memory.ts:295-420` mageMoved, lyingOf ·
  `src/browser/view/scene-memory.ts:640-800` momentAfter and the reading of a state ·
  `src/browser/view/map-landscape.ts` ·
  `docs/task-cycles/pierwsza-podroz/task.md:54-54` To do 6
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-scene-host.test.mjs` ·
  `npm test -- tests/view/scene-host.test.mjs` ·
  `npm test -- tests/view/scene-memory.test.mjs` ·
  `npm test -- tests/view/scene-view.test.mjs`
- **Depends on:** Slice 12
- **Can run beside:** Slices 3, 5–11, 14–21, 23

### Slice 14 — The body, the meal and the fight of a journey

- **Goal:** The row of the body, the explanations under it, the row of the meal and the line of a fight stand for a journey as for a map run. What they take from the data of the map, they take from the land of the character's tile: the temperature of the place first of all. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/body-row.ts` ·
  `src/browser/view/body-row-cells.tsx` ·
  `src/browser/view/fed-lines.ts` ·
  `src/browser/view/fed-row.tsx` ·
  `src/browser/view/fight-followed.ts` ·
  `src/browser/view/fight-strength.ts` ·
  `tests/view/journey-body.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  `src/browser/sim/surroundings.ts`
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-body.test.mjs` ·
  `npm test -- tests/view/body-row.test.mjs` ·
  `npm test -- tests/view/body-row-cells.test.mjs` ·
  `npm test -- tests/view/fed-row.test.mjs` ·
  `npm test -- tests/view/fight-strength.test.mjs`
- **Depends on:** Slices 2, 4
- **Can run beside:** Slices 3, 5–13, 15–21, 23

### Slice 15 — The picks of a rule speak of the land

- **Goal:** In a journey the note at a thing in a pick is „leży w odkrytym świecie” or „nie ma go w odkrytym świecie”, judged by the revealed tiles of the journey, and the reason of a suppressed skill is „wygaszone w tej krainie”. The prices, the times and the branches of a pick are those of the journey's character on its tile. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. `understanding.ts` exports `SUPPRESSED_IN_LAND` (Slice 4) and `Reach.suppressedReason`, which the pick cells of `rule-picks.ts` still pass over for the map constant. Nothing changes on a map. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/rule-picks.ts` ·
  `src/browser/view/rule-panel-edits.ts` ·
  `src/browser/view/program-editor.ts` ·
  `src/browser/view/function-picks.ts` ·
  `src/browser/view/variable-values.tsx` ·
  `tests/view/journey-picks.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/rule-picks.ts:100-335` ON_MAP_NOTE, PICK_REASONS ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  Foundation entries, row 10
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-picks.test.mjs` ·
  `npm test -- tests/view/rule-picks.test.mjs` ·
  `npm test -- tests/view/suppressed-pick.test.mjs` ·
  `npm test -- tests/view/program-editor.test.mjs` ·
  `npm test -- tests/view/variable-values.test.mjs`
- **Depends on:** Slices 2, 4 · row 10 (Slice 1)
- **Can run beside:** Slices 3, 5–14, 16–21, 23

### Slice 16 — The program panel shows the copy of a journey

- **Goal:** Given a shown journey, the program panel shows the copy of the journey with its own unsaved changes, its counts and its marks, and a start of a journey begins a new copy as a send does. The question and the copy's section say „Zapisany program {nazwa} ma zmiany, których nie ma w tej podróży.” with the rest of the sentence as today, and the lines of a function name the journey in the same way. The editing of a rule does not say that the change takes the streak. On Programy „Zmiany tutaj nie dotykają podróży.” stands while a journey stands, apart from the sentence of the map run when both stand; the panel of a function says that the journey uses it where the deletion is refused. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Where an ended journey alone holds a function, `deleteRefusal` gives `{ kind: "endedRun", journey: true }` (Slice 2), and the sentence of „Usuń” in `function-list.tsx` names the journey, not a map run. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/program-panel.tsx` ·
  `src/browser/view/program-head.tsx` ·
  `src/browser/view/end-question.tsx` ·
  `src/browser/view/function-save-lines.tsx` ·
  `src/browser/view/function-list.tsx` ·
  `src/browser/view/rule-editing.tsx` ·
  `tests/view/journey-program.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/program-panel.tsx:300-380` shownContent, startsNewCopy, canSwitchTo ·
  `src/browser/view/program-panel.tsx:380-560` ProgramPanelView ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  `docs/task-cycles/pierwsza-podroz/task.md:63-63` To do 8 ·
  Foundation entries, rows 9 and 10
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-program.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` ·
  `npm test -- tests/view/program-copy.test.mjs` ·
  `npm test -- tests/view/end-question.test.mjs` ·
  `npm test -- tests/view/function-save-lines.test.mjs` ·
  `npm test -- tests/view/function-list.test.mjs` ·
  `npm test -- tests/view/rule-editing.test.mjs`
- **Depends on:** Slices 2, 3 · rows 9, 10 (Slice 1)
- **Can run beside:** Slices 4–15, 17–21, 23

### Slice 17 — A journey has its chronicle

- **Goal:** `createChronicle` makes a memory for one kind of outing, the map run or the journey, and each takes only the events of its own, so the two chronicles stay apart in the page's memory and outside the saved game. A journey's chronicle begins at its start and at its „Restart” and ends with „Postać wróciła do obozu” at the return or with the death. It makes no entry of a streak and its row of filters has no „Passa”. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/chronicle.ts` ·
  `src/browser/view/chronicle-entries.ts` ·
  `src/browser/view/tabs-area.tsx` ·
  `tests/view/journey-chronicle.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/chronicle-entries.ts:1-120` the kinds of an entry ·
  `src/browser/view/chronicle-entries.ts:400-700` entriesOf ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:65-71` To do 10 ·
  Foundation entries, rows 16 and 17 ·
  `foundations/decisions.md:14632-14657` D-338 ·
  `foundations/decisions.md:14659-14705` D-339 ·
  `foundations/decisions.md:14888-14923` D-344
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-chronicle.test.mjs` ·
  `npm test -- tests/view/chronicle.test.mjs` ·
  `npm test -- tests/view/chronicle-entries.test.mjs` ·
  `npm test -- tests/view/tabs-area.test.mjs`
- **Depends on:** Slices 2, 4 · rows 16, 17 (Slice 1)
- **Can run beside:** Slices 3, 5–16, 18–21, 23

### Slice 18 — The window at the end of a journey

- **Goal:** The end window of a journey: „Koniec podróży” over the title; after a return „Postać wróciła do obozu” in `positive`, „Najdalej w tej podróży: 14 kafelków od obozu” and „Do skrzynki: …”; after a death its cause, the place „Pustkowie, 16 kafelków od obozu, minuta 213”, „Najdalej w tej podróży: …” and the sentence of the resurrection with the word „podróży”. The section „Podróż i teren” has „odsłonięto {n} kafelków”, inflected and with no „z {m}”; there is no longest streak. „Restart” and „Zakończ” stand. The window of a map run gets „Otwarte: podróż →”, first before the buttons of the opened maps, only after the solving that opened the journeys; its control joins the controls of the window, which may be left out until Slice 22 leads it to the page; left out, the button does not stand. A helper gives the words „{n} kafelków od obozu” in every number, for the header too. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/end-window.tsx` ·
  `src/browser/view/end-window-lines.ts` ·
  `src/browser/view/journey-words.ts` ·
  `tests/view/journey-end-window.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:25-29` To do 1 ·
  `docs/task-cycles/pierwsza-podroz/task.md:65-71` To do 10 ·
  `docs/task-cycles/pierwsza-podroz/task.md:250-266` Settlements to record ·
  `foundations/decisions.md:14291-14312` D-368 ·
  `foundations/decisions.md:13110-13132` D-53 ·
  Foundation entries, rows 3 and 5
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-end-window.test.mjs` ·
  `npm test -- tests/view/end-window.test.mjs` ·
  `npm test -- tests/view/end-window-lines.test.mjs` ·
  `npm test -- tests/view/end-window-game.test.mjs`
- **Depends on:** Slices 3, 4 · rows 3, 5 (Slice 1)
- **Can run beside:** Slices 5–17, 19–21, 23

### Slice 19 — The other screens tell of the journey

- **Goal:** The card of a character in Siedziba and the screen Postać say „Podróż: {kraina} · minuta {m}”, with „ · postać zginęła” or „ · postać wróciła” after the end; „Podejrzyj podróż” on the card leads to the screen of the journey, and the frame, the dot and the missing „Wybierz mapę →” are those of a map run. The tile of that character on a card of sending is dimmed with „Podróż: {kraina}” and the same two endings. The tabs of Postać say „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” and „Podróż jest niezakończona. Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.”. The simulation's refusal of a change of gear says the same of a journey. A character on a journey is never told of the map run of another character. These screens read the stored state, whose journey stands beside its map run; `mapRun` of `outing.ts` gives the map run. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/character-status.ts` ·
  `src/browser/view/team-lines.ts` ·
  `src/browser/view/send-lines.ts` ·
  `src/browser/view/team-cards.tsx` ·
  `src/browser/view/character-gear.tsx` ·
  `src/browser/view/character-trees.tsx` ·
  `src/browser/sim/gear.ts` ·
  `tests/view/journey-elsewhere.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/sim/gear.ts:30-70` the refusals of a change of gear ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  `docs/task-cycles/pierwsza-podroz/task.md:72-75` To do 11 ·
  `docs/task-cycles/pierwsza-podroz/task.md:176-176` Context, PR 332 ·
  Foundation entries, rows 4 and 10
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-elsewhere.test.mjs` ·
  `npm test -- tests/view/team-lines.test.mjs` ·
  `npm test -- tests/view/send-lines.test.mjs` ·
  `npm test -- tests/view/character-gear.test.mjs` ·
  `npm test -- tests/view/character-skills.test.mjs` ·
  `npm test -- tests/view/headquarters-screen.test.mjs` ·
  `npm test -- tests/sim/gear-acts.test.mjs`
- **Depends on:** Slices 4, 9 · rows 4, 10 (Slice 1)
- **Can run beside:** Slices 5, 7, 8, 10–18, 21–23

### Slice 20 — The strip and the page of the journey on Mapy

- **Goal:** When the journeys are open, the strip „Podróż” stands over the regions of the tab „Krainy”: the heading, „świat bez końca, za każdym razem nowy”, the pictures of the three lands, „Las · Pustkowie · Martwa strefa” and „Wyrusz w podróż →”, in whose place „Wróć do podróży →” stands while a journey goes on or waits for its end. The search and the switch of characters do not change it. The page „Podróż” has „← Mapy”, the picture of the three lands with the title and „Świat bez końca, za każdym razem nowy”, the section „Krainy” with its three lines from the data, and the card „Wyślij w podróż”: the tiles of the characters, the list „Program” with the program the character has on the card of a map, „Wejdzie: …”, „Wyrusz jako {imię} →” and, under „Czekaj na komplet” with things missing, a disabled button with „Brakuje do kompletu: …”. It has no judging, loop, line of practice, warning or list of rules. Where no character can be picked the button is a disabled „Wyrusz →”. While a journey stands the button is disabled over „Podróż jest niezakończona. Wróć do niej i ją zakończ, żeby wysłać postać.”, whose second sentence links to it. In the phone layout the card stands first and a bar at the bottom holds the character, the program and „Wyrusz →”. „Wyrusz” starts the journey through the store and leads to its screen with no pause. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/maps-screen.tsx` ·
  `src/browser/view/send-card.tsx` ·
  `src/browser/view/journey-strip.tsx` ·
  `src/browser/view/journey-page.tsx` ·
  `src/browser/view/journey-card.tsx` ·
  `src/browser/view/journey-page-entry.ts` ·
  `src/browser/journey-strip.css` ·
  `src/browser/journey-page.css` ·
  `tests/view/journey-strip.test.mjs` ·
  `tests/view/journey-page.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/maps-screen.tsx:1-130` the props and the tabs ·
  `src/browser/view/maps-screen.tsx:300-480` MapsView ·
  `src/browser/view/maps-phone-bar.tsx` ·
  `src/browser/view/maps-entry.ts:60-130` mapsAct, enter ·
  `src/browser/view/map-page.tsx:1-120` the head of a page ·
  `docs/task-cycles/pierwsza-podroz/task.md:30-35` To do 2 ·
  `docs/task-cycles/pierwsza-podroz/task.md:36-43` To do 3 ·
  Foundation entries, rows 1, 14 and the row of D-1471 ·
  the mock-ups in the folder that the task's Context names, for the look
- **Model:** same — two places of the player are made from the parts of Mapy
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-strip.test.mjs` ·
  `npm test -- tests/view/journey-page.test.mjs` ·
  `npm test -- tests/view/maps-screen.test.mjs` ·
  `npm test -- tests/view/map-catalog.test.mjs` ·
  `npm test -- tests/view/send-card.test.mjs`
- **Depends on:** Slices 5, 9, 19, 21 · row 1, D-1471 (Slice 1)
- **Can run beside:** Slices 7, 8, 10–18, 22, 23

### Slice 21 — The clock and the saving of a journey

- **Goal:** The store starts a journey and gives its screen a store of its own in the new `journey-store.ts`: it reads `journeyShown` and takes acts through `inJourney`. The clock passes a journey only while its screen shows, at the journey's pace and with the slow-down of a fight, and settles its return and its death; the map run passes only on its own screen. The game saves at the start, at each act that saves a map run today, at a change of the journey's pace, at a return and a death and every 30 real seconds while a journey passes. The hints, the loops and the camp go on as today. The tracker of the hints learns from the store when the shown outing is a journey. Slice 25 walks it in the running game. A result of the simulation given to a chronicle never joins a result of the map run with one of the journey (Slice 17 tells them apart by the states). A change of the pace of a journey calls `setJourneyPace` of `journey.ts` (Slice 3), never `setPace`: on a shown state `pace` holds the journey’s pace.
- **Change:** `src/browser/view/state-store.ts` ·
  `src/browser/view/clock.ts` ·
  `src/browser/view/game-saver.ts` ·
  `src/browser/view/journey-store.ts` ·
  `tests/view/journey-clock.test.mjs` ·
  `tests/view/journey-saving.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:76-76` To do 12 ·
  `docs/task-cycles/pierwsza-podroz/task.md:258-264` Settlements to record, rows 8, 13 and 15 ·
  Foundation entries, rows 8, 13 and 15 ·
  `src/browser/view/game-saver.ts:40-70` runPasses ·
  `src/browser/view/game-saver.ts:340-380` the rhythm of the saves ·
  `src/browser/sim/journey.ts:1-120` startJourney ·
  `foundations/invariants.md:1118-1127` death-settled-once
- **Model:** strongest — two outings share one clock and one save
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-clock.test.mjs` ·
  `npm test -- tests/view/journey-saving.test.mjs` ·
  `npm test -- tests/view/clock.test.mjs` ·
  `npm test -- tests/view/fight-clock.test.mjs` ·
  `npm test -- tests/view/state-store.test.mjs` ·
  `npm test -- tests/view/game-saver.test.mjs`
- **Depends on:** Slices 3, 4, 6 · rows 8, 13, 15 (Slice 1)
- **Can run beside:** Slices 5, 7–19

### Slice 22 — The screen of the journey stands

- **Goal:** The entry of the run screen is made from a description of its outing, so that Przejście and the journey share one: the kind of screen, the store it reads, how „Restart”, „Zakończ”, the pause and the pace act, its state of the screen and its chronicle. The screen of the journey has the header „← {imię}”, „Podróż”, the minute and, in the place of the bar of the solving condition, „Las · 4 kafelki od obozu”; on a phone that line has a row of its own. The switch of the pace has „1×” and „2×” and does not touch the pace of the maps. „Restart” gives no warning. „Koniec podróży” opens the window again. Leaving the screen pauses the journey as „Pauza” does; „Zakończ” asks of the journey's own unsaved changes and leads to Postać. The first journey starts at once. After a load a journey that went on stands paused and one that ended shows its window. „Otwarte: podróż →” asks as the buttons of the maps do and leads to the page of the journey. Slice 25 walks it in the running game. `sceneOfRun.stillPicture` of `run-entry.ts` takes `sceneMapOf(run)` (Slice 12) in place of `MAPS[run.mapId]`. The journey's chronicle is made with `createChronicle(state, "journey")` (Slice 17), and `game-view.ts` feeds both memories every result with `record(result, before, act)`. The switch of the pace calls `setJourneyPace` through the journey’s store, never `setPace`. From Slice 18: pass `openJourney` in the controls of the end window (`EndWindowControls`), take the name of the header button that opens it from `endName(run)` of `end-window-lines.ts`, and take what „Restart” of a journey misses from `journeyRestartMissing` — `restartMissing` of `run-header.tsx` throws on a journey. From Slice 16: the program panel of the screen of a journey gets `journeyShown(state)` with the events of every result, the start of a journey included, and its edits go through `inJourney`. From Slice 21: the screen takes the journey through `store.journey` of `journey-store.ts` (`entered`, `left`, `act`, `setPace`, `restart`, `end`, never `endJourney` or `restartJourney` through `act`); `onTaken` of `game-view.ts` gives every entry the events of both outings, so each entry leaves aside the results of the other; `RunScreenState.taken` reads `endedJourney` beside `endedRun`. From Slice 23: the hint animation „pick” reads the map run (`screenState` of `game-view.ts`), so the screen of a journey gives a play of its own; it carries the `data-tutorial` marks of the later hints and `data-tutorial-window` for the archetype windows, as the run screen does. Read in the code by Slice 23, not tested — check each against its decision and fix what contradicts it: a later hint that stood on one outing counts as shown when the screen of the other takes the view; „Pokaż podpowiedzi od nowa” on the screen of a journey does not take `pausedForTutorial` off a map run left standing (D-519); after a restore and a reload `spentAtLoad` does not see an archetype meeting that stands on a journey (D-528).
- **Change:** `src/browser/view/run-entry.ts` ·
  `src/browser/view/run-header.tsx` ·
  `src/browser/view/run-screen.tsx` ·
  `src/browser/view/run-screen-state.ts` ·
  `src/browser/view/game-view.ts` ·
  `src/browser/view/journey-entry.ts` ·
  `src/browser/journey-run.css` ·
  `tests/view/journey-screen.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/run-screen.tsx:60-240` the controls of the screen ·
  `src/browser/view/run-screen.tsx:370-530` RunScreenView ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:63-63` To do 8 ·
  Foundation entries, rows 2, 6, 8, 9 and 15
- **Model:** strongest — the run screen is opened to a second outing without a change for the first
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-screen.test.mjs` ·
  `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/view/run-header.test.mjs` ·
  `npm test -- tests/view/run-header-phone.test.mjs` ·
  `npm test -- tests/view/run-screen-state.test.mjs` ·
  `npm test -- tests/view/run-screen-phone.test.mjs` ·
  `npm test -- tests/view/page-screens-by-address.test.mjs` ·
  `npm test -- tests/view/page-saved-game.test.mjs`
- **Depends on:** Slices 7, 9, 11, 13, 14, 15, 16, 17, 18, 21 · rows 2, 6, 9, 15 (Slice 1)
- **Can run beside:** Slices 8, 10, 19, 20, 23

### Slice 23 — The hints and the window „Zacznij od nowa” know the journey

- **Goal:** The hints of later moments, such as that of a discovery, stand on the screen of a journey as on that of a map run and read the shown journey; the steps of the first map run never stand there, and a hint that says „w tym przejściu” says „w tej podróży” there. In the window „Zacznij od nowa” the explanations of „Postacie”, „Mapy” and „Programy” name the journey beside the outing and the loop; the sentences the window adds for a standing journey stay as they are. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game. From Slice 21: the tracker forgets a first map run left standing (`firstRun`, `runStopped`) for the end of a map run alone, not for `journeyEnded`.
- **Change:** `src/browser/view/tutorial-tracker.ts` ·
  `src/browser/view/tutorial-moments.ts` ·
  `src/browser/view/tutorial-layer.tsx` ·
  `src/browser/view/start-anew-lines.ts` ·
  `tests/view/journey-hints.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/tutorial-layer.tsx:300-340` the character of a hint ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:77-77` To do 13 ·
  `src/browser/sim/data/hints.ts:675-700` copyChanged ·
  Foundation entries, row 8
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-hints.test.mjs` ·
  `npm test -- tests/view/tutorial-moments.test.mjs` ·
  `npm test -- tests/view/tutorial-tracker.test.mjs` ·
  `npm test -- tests/view/tutorial-layer.test.mjs` ·
  `npm test -- tests/view/start-anew-window.test.mjs` ·
  `npm test -- tests/view/page-reset-scope.test.mjs`
- **Depends on:** Slices 9, 21
- **Can run beside:** Slices 5, 7, 8, 10–20, 22

### Slice 24 — The type of the game state admits the shown journey and a closed journey cannot start

- **Goal:** `run` of the type of a game state becomes `ShownRun | null`, as the screens have read it since Slice 2, and the functions of the simulation that need a map run take it by `mapRun`, so that code written later that reads a map of a journey does not compile. `startJourney` refuses, as a send on a closed map does, while the journeys are not open; the fixture of the journeys solves the opening map. The type check names no error in any file. `journeyRestartMissing` of `end-window-lines.ts` repeats the holder rule and the height at the camp of `restartJourney` and `teamAndHolderAtRestart`: merge it into one function of the simulation in `journey.ts` that says what a restart misses, and have the view call it. The stand-in list of screen kinds of `registryOn` in `tests/view/headquarters-screen.test.mjs` takes `journeyPage` and `journey`: six cases fail since Slice 9.
- **Change:** `tests/view/headquarters-screen.test.mjs` · `src/browser/view/end-window-lines.ts` · `src/browser/sim/types.ts` ·
  `src/browser/sim/outing.ts` ·
  `src/browser/sim/game.ts` ·
  `src/browser/sim/programs.ts` ·
  `src/browser/sim/function-acts.ts` ·
  `src/browser/sim/hints.ts` ·
  `src/browser/sim/journey.ts` ·
  `src/browser/sim/tutorial.ts` ·
  `tests/sim/journey-fixture.mjs` ·
  `tests/sim/journey-opening.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:25-29` To do 1 ·
  Foundation entries, the row of D-1471
- **Model:** same — the change of one type reaches every file that reads a run
- **Risk:** none
- **Checks:** `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/invariants/test_simulation_type_check.py` ·
  `npm test -- tests/sim/journey-opening.test.mjs` ·
  `npm test -- tests/sim/journey-run.test.mjs` ·
  `npm test -- tests/sim/journey-beside.test.mjs` ·
  `npm test -- tests/sim/outing.test.mjs` ·
  `npm test -- tests/sim/tutorial.test.mjs` ·
  `npm test -- tests/view/journey-page.test.mjs` ·
  `npm test -- tests/view/journey-clock.test.mjs` ·
  `npx tsc -p tsconfig.browser.json --noEmit` ends with no error
- **Depends on:** Slices 7, 8, 10, 20, 22, 23
- **Can run beside:** none

### Slice 25 — The journey is walked in the real game

- **Goal:** The tests in the browser get a journey: the known game has the opening map solved and a journey of another character, the two new kinds of screen stand among the screens, and a test opens the page and the screen in both layouts with nothing scrolling sideways and no text outside its place. The skill `loop2-play` says how to start a journey, watch it and end it. Then walk the built game on a computer and at 360 × 740, for Slices 9 to 23 too, which leave their walk here: start from Mapy, cross a border of lands and come back with loot in the chest; end another journey in a death; open the drawing, „Powiększ” and the table of tiles of a journey of 1800 minutes at „2×”; look at the screen of a map run, the card of sending and the end window of a map beside their look before; after a load see a journey go on and an ended one come back ended; and use „Zacznij od nowa” with „Postacie”, „Odkrycia” and „Wszystko” during a journey. Keep screenshots of the strip, the page, the screen, „Powiększ” and both end windows, computer and phone, under `docs/task-cycles/pierwsza-podroz/reports/screens/` for the description of the request. A fault of the product goes into the report with its steps and is not mended here. Also judge by eye what earlier slices left unseen: the line „Las · 4 kafelki od obozu” in its own row on a phone and the header of the journey at 1280 px, the scene at the change from a journey to a map run and back on real WebGL, the ways back of the menu bar in the phone layout, and the card standing first on the page of a journey at phone width. One browser at a time, headless, with at least 6 GB of memory free; `tests/browser` through the queue `heavy.py`.
- **Change:** `.claude/skills/loop2-play/SKILL.md` ·
  `tests/browser/known-game.mjs` ·
  `tests/browser/screens.mjs` ·
  `tests/browser/journey.test.mjs`
- **Read:** `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `.the-way/guidelines/prose.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:30-35` To do 2 ·
  `docs/task-cycles/pierwsza-podroz/task.md:36-43` To do 3 ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:50-53` To do 5 ·
  `docs/task-cycles/pierwsza-podroz/task.md:54-54` To do 6 ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  `docs/task-cycles/pierwsza-podroz/task.md:63-63` To do 8 ·
  `docs/task-cycles/pierwsza-podroz/task.md:64-64` To do 9 ·
  `docs/task-cycles/pierwsza-podroz/task.md:65-71` To do 10 ·
  `docs/task-cycles/pierwsza-podroz/task.md:72-75` To do 11 ·
  `docs/task-cycles/pierwsza-podroz/task.md:76-76` To do 12 ·
  `docs/task-cycles/pierwsza-podroz/task.md:77-77` To do 13 ·
  `docs/task-cycles/pierwsza-podroz/task.md:79-79` To do 15 ·
  `docs/task-cycles/pierwsza-podroz/task.md:81-86` Acceptance criteria ·
  `docs/task-cycles/pierwsza-podroz/task.md:177-177` Context, PR 332, not seen in a browser ·
  `tests/browser/screen-layout.test.mjs` ·
  the mock-ups in the folder that the task's Context names, for the look
- **Model:** same — the walk judges the whole change by eye
- **Risk:** none
- **Checks:** `npm test -- tests/browser/journey.test.mjs` ·
  `npm test -- tests/browser/screen-layout.test.mjs` ·
  the walk above, each step with what was seen and its screenshot
- **Depends on:** Slice 24
- **Can run beside:** none

### Slice 26 — The places that still state what the slices altered

- **Goal:** Bring in line the places that earlier slices altered and that stand outside their *Change*: the rows of `src/browser/sim/outing.ts` and `src/browser/sim/journey-opening.ts` in the table *Files of this kind* of `guidelines/coding-simulation-module.md`; D-1144 and D-990, which speak of a map run alone where a journey now holds a function and its copy names resources. Comments and entries that say „the scene of a map run” or „the landscape of the map's kind” where a journey has the scene too: `scene-fight-shown.ts`, `stage.ts`, `scene-gathering.ts`, `scene-thing.ts`, `scene-timeline.ts`, `run-screen.css`, D-550, D-551, the skills `loop2-scene-art` and `loop2-play` with their copies in `.agents/skills/`. The *Verification* of D-338, D-339 and D-344, which say that no test checks what `tests/view/journey-chronicle.test.mjs` now checks, and D-343, whose list of filters does not say that a journey has no „Passa”. The *Verification* of D-41, which says that no test checks the colour of a known tile of a journey; the rule on the window of the large map in the section „The screen of a map run” of `guidelines/styleguide-browser-view.md` and the comment over `.over-screen-middle.map-window` in `src/browser/run-screen.css`, which leave out the legend of a journey. The *Verification* of D-310, which says that no test checks the words of the texts of a journey. The *Verification* of D-130, which says that no test checks where the pace of a journey is kept, and the list of the fields that must agree in „Odmowa zamiast wyjątku” of `guidelines/coding-saved-game.md`, which does not name `farthest` against the tile of the character. The comments and headings that call the window at the end „of a map run” or „Koniec przejścia” alone: `run-screen.css` near its window rules and the section of the screen of a map run in the styleguide. The *Verification* of D-281 and D-1474, which say that no test checks what `screen-address.test.mjs` and `journey-address.test.mjs` now check. D-166, which names only the sentence of the map run on Programy, and D-1144, which says nothing of a journey that holds a function; the comment near line 79 of `src/browser/program-panel.css`. The *Verification* of D-207, D-283 and D-130, which say that no test checks the saving of a journey, the pause at leaving its screen and where its pace is kept. The example of the screen Postać near line 350 of `guidelines/coding-browser-module.md`, which speaks of the map run alone, and the *Verification* of D-505, D-287 and D-1472. The rule „Menu bar” near lines 903-905 of the styleguide, which says nothing of a way back taking a row of its own, the sentence on the way back near line 367 of `guidelines/coding-browser-module.md`, and the *Verification* of D-1472 for its first binding paragraph. The *Verification* of D-548, D-118 and D-130 for what `carried-journey.test.mjs` now checks, the passage near lines 184-199 of `guidelines/testing.md` on the versions that hold a journey (version 50 held one, and its file of the fields accepts a field the journey documents hold), and the comment near line 261 of `tests/sim/saved-game-spells.test.mjs`. The comment near line 13 of `src/browser/view/journey-entry.ts` on the page of a journey, the *Verification* of D-272, D-1470 and D-1471, and the section „The screen Mapy” of the styleguide, which says nothing of the strip and the page of a journey. D-325 and D-1015, which do not yet say that the character picked in the switch of Mapy is ticked on the page of a journey too. The *Verification* of D-130, D-283, D-164, D-171, D-1473, D-1474, D-519 and D-528 for what `journey-screen.test.mjs` and `journey-hints.test.mjs` now check, and lines 481-493 of `guidelines/coding-browser-module.md`, which name one state of the screen and `createRunEntry` as the only taker of the scene. Leave `.claude/skills/loop2-play` and its copy to Slice 25, which runs beside you and changes it; `tests/browser` is its too.
- **Change:** `src/browser/view/journey-entry.ts` · `foundations/decisions.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/program-panel.css` · `tests/sim/saved-game-spells.test.mjs` · `guidelines/coding-simulation-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/run-screen.css` ·
  `foundations/decisions.md`
- **Read:** `guidelines/coding-simulation-module.md` ·
  `.the-way/guidelines/prose.md` ·
  `.the-way/elements/decisions/skill/SKILL.md`
- **Model:** same — entries of the decision log
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 25
- **Can run beside:** none

### Slice 28 — „Wyczuj” stays open in a journey

- **Goal:** In a journey „Wyczuj — {rzecz}” can be picked for every thing that is not yet seen, with the same note „nie ma go w odkrytym świecie”, and is not greyed, since the spell reveals the nearest unrevealed tile the thing lies on. „Przywołaj” and every other action stay greyed as they are, and nothing changes on a map. No sign at the rule itself — the reasons of a pick, the signs of the rule rows and of „Teraz / Potem” — says of „Wyczuj” on a thing not yet seen that the rule is certain not to run. This is the answer of the day's advisor of 2027-01-01, given in Mariusz's name and not confirmed by him. Write it as one sentence of the foundation where D-310 speaks of the note, or as a new decision D-1477 where D-310 has no room, by `.the-way/elements/decisions/skill/SKILL.md`.
- **Change:** `src/browser/view/journey-entry.ts` · `foundations/decisions.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/program-panel.css` · `tests/sim/saved-game-spells.test.mjs` · `src/browser/view/rule-picks.ts` ·
  `src/browser/view/function-picks.ts` ·
  `tests/view/journey-picks.test.mjs` ·
  `foundations/decisions.md`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md`
- **Model:** same — one rule of a journey, read in several places
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-picks.test.mjs` ·
  `npm test -- tests/view/rule-picks.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15
- **Can run beside:** Slices 6, 11, 13

### Slice 29 — the failures of the first CI run
- **Goal:** CI run 53086697446 on 6b8cc0fbd is red for four causes; each is a gap between earlier slices. (1) `tests/view/headquarters-screen.test.mjs` and `tests/view/tutorial-paths.test.mjs`: their stand-in lists of screen kinds lack `journeyPage` and `journey` (Slice 9); the `MockTimers is already enabled` failures follow from the first. (2) `tests/sim/rules.test.mjs` S1 reads the local name `from` in `landTemperatures` of `src/browser/sim/data/lands.ts` with the string after it as an import: rename the local. (3) `tests/view/rule-editor.test.mjs`, „the editing of the copy says…”: `rule-panel.tsx` gives `copy && mapRun(state) !== null`, which drops the sentence for a panel whose state holds no run; drop it only where a journey stands in the place of the map run (`journeyIn`). (4) `tests/balance/fingerprint.test.mjs`, the judged list of reads of the whole table of maps: Slice 2 changed the line of `program-check.js`; read D-981, judge that read for a journey, and update the judged line with its reason, or write the code in the judged form if the judgement does not hold.
- **Change:** `tests/view/headquarters-screen.test.mjs` · `tests/view/tutorial-paths.test.mjs` · `src/browser/sim/data/lands.ts` · `src/browser/view/rule-panel.tsx` · `tests/balance/fingerprint.test.mjs` · `src/browser/sim/program-check.ts`
- **Checks:** `npm test -- <file>` for each of the five test files named, and `tests/view/journey-program.test.mjs`.
- **Risk:** trust boundary no.

### Slice 30 — the page of a journey takes the character of the switch of Mapy
- **Goal:** the page of a journey (`#/mapy/podroz`) ticks the character picked in the switch of characters of the screen Mapy, as the page of a map does; where that character cannot be sent, the card behaves exactly as the card of a map does — no new rule. Settled on question Q6 by the day's advisor, not confirmed by Mariusz; task.md:36-43. Find how the page of a map learns the character of the switch (`useCardPick`, `maps-screen.tsx`, `maps-entry.ts`) and give the page of a journey the same, sharing the state rather than copying it. A test that fails first: pick the second character in the switch, open the page of a journey, the second character is ticked.
- **Change:** `src/browser/view/journey-page.tsx` · `src/browser/view/journey-page-entry.ts` · `src/browser/view/maps-entry.ts` · `src/browser/view/maps-screen.tsx` · `src/browser/view/card-pick.ts` · `src/browser/view/game-view.ts` · `tests/view/journey-page.test.mjs`
- **Checks:** `npm test -- tests/view/journey-page.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/send-card.test.mjs` · `npm test -- tests/view/maps-who.test.mjs`
- **Risk:** trust boundary no.

### Slice 31 — the headers of the table of tiles stay in their cells on a phone
- **Goal:** at 360 px the names of the resources in the header row of the table of tiles run over one another (report of Slice 25, F1; screenshot `reports/screens/terrain-long-phone.png`). It breaks the acceptance criterion „żaden napis nie wychodzi poza swoje miejsce” on the screen of a journey, whose table holds all six resources, and it makes `tests/browser/journey.test.mjs` and `screen-layout.test.mjs` fail. It also happens on the base for a map run of six resources. Mend it in the style of the table, as the styleguide allows (read the rules of the table and of the phone layout first); the names stay readable to the player, nothing scrolls sideways, and the computer layout does not change. Take a screenshot of the tab „Teren” at 360 px after the fix into `reports/screens/`, over the old one's name with `-after`.
- **Change:** the stylesheet and, if the fix needs it, the view of the table of tiles · `guidelines/styleguide-browser-view.md` where it states the look that changes
- **Checks:** `npm test -- tests/browser/journey.test.mjs` · `npm test -- tests/browser/screen-layout.test.mjs` (both through the queue `heavy.py`, one browser at a time, at least 6 GB of memory free)
- **Risk:** none

### Slice 32 — the drawing of a journey always shows the character
- **Goal:** on the drawing of a journey („Rysunek mapy”, „Powiększ”, and the drawing in the tab „Teren” on a phone) the character is drawn wherever it is, also farther than the ring of unrevealed tiles; the tile under it stays unrevealed, and the drawing widens to hold both the camp and the character. A drawing of an ordinary map does not change. Settled on question Q7 by the day's advisor in Mariusz's name, unconfirmed by him; task.md To do 5 gives the drawing as the revealed tiles and one ring, which this widens. Write the sentence of the decision in the foundation entry that states what the drawing of a journey shows (by the method of `.claude/skills/the-way-record-decision/SKILL.md`, read as a file; a free number up to D-1489 only if no entry states it). A test that fails first. Then one screenshot at 360 x 740 with the character about 20 tiles from the camp, as `reports/screens/drawing-far-phone.png`, and one of „Powiększ” on a computer as `drawing-far-computer.png`; if the tiles become hard to read, describe it in the report and add nothing. Another slice runs browser tests beside you: one browser at a time, so run yours through the queue `heavy.py`.
- **Change:** the view and the helpers of the drawing of a journey · their tests in `tests/view/` or `tests/sim/` · `foundations/decisions.md`
- **Checks:** the test files of the drawing that you change · `python -B .the-way/elements/common/foundation_check.py`
- **Risk:** none

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1, the opening | Slices 4, 7, 18, 22, 24; D-1471; rows 5, 11 |
| To do 2, the strip | Slice 20; row 1 |
| To do 3, the page and the card | Slices 9, 19, 20, 21; rows 1, 14 |
| To do 4, the screen | Slices 9, 11, 14, 16, 17, 21, 22, 23; rows 2, 8, 16 |
| To do 5, the drawing | Slices 5, 11; row 12 |
| To do 6, the scene | Slices 12, 13 |
| To do 7, the words | Slices 4, 15, 16, 19; row 10 |
| To do 8, the change of the program | Slices 2, 16, 21, 22; row 9 |
| To do 9, the marks | Slices 3, 16; row 7 |
| To do 10, the end | Slices 2, 3, 17, 18, 22; rows 3, 17 |
| To do 11, the other screens | Slices 9, 10, 19, 22; rows 4, 6 |
| To do 12, the clock and the saving | Slice 21; rows 13, 15 |
| To do 13, „Zacznij od nowa” | Slice 23 |
| To do 14, the version | Slices 6, 7, 8 |
| To do 15, the skill | Slice 25 |
| Acceptance 1, a return and a death in both layouts | Slice 25 |
| Acceptance 2, 1800 minutes | Slices 11, 25 |
| Acceptance 3, the screens of a map as before | the tests that stand, named in the checks of Slices 11 to 23; Slice 25 |
| Acceptance 4, the marks judged in the minute of the step | Slice 3 |
| Settlements to record, rows 1 to 17 | Slice 1, and the slices of the table *Foundation entries* |
| Context, PR 331: the deletion of a function, the glossary | Slices 1, 2, 16 |
| Context, PR 332: Siedziba, what nobody saw in a browser | Slices 19, 25 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The screen of a journey is the run screen given the journey in the place of the map run (`journeyShown`, `inJourney`) | A screen and components of its own: two copies of every line to keep alike | Slice 2 and the parameters of the leaves are written again |
| The type of `run` is widened last, in Slice 24 | Widening it first: no slice between would compile, and none could run beside another | Until Slice 24 a missed place that reads the map of a journey compiles; the type check there finds it |
| The foundation is written by one slice, first | Each slice writes its own entry: all of them would change `foundations/decisions.md` and none could run beside another | An entry is corrected after the code that shows it wrong |
| Slice 5 creates the four stylesheets and Slice 9 the two entries of the table | Each slice links its own: `index.html` and `game-view.ts` would be common files | none to the player |
| Only two new decisions; of the project's other three answers the parts made true here stand in rows 8, 9, 11 and 15 | New decisions for the parts: tasks 7, 9 and 10 of the project plan write those entries whole | A later task finds no entry to extend and writes it, as the project plan already says |
| A change of the program in a journey tells of no lost streak, and its chronicle has no filter „Passa” | The filter of the map: always empty in a journey | One filter is added |
| The branch raises the version by one; the number becomes 52 at the joining of main with 51, with the constant, the documents and the file `carried-fields-51.test.mjs` set then | Writing 52 now: the test of the versions asks for a file of 51, which does not stand on this branch | The join renames more than it should |
| The marks of a journey are dropped with it at „Zakończ” | Keeping them for Programy, as those of a map run: two sets of marks for one program | Programy shows no mark of a journey that is over |
| The background of a land is the landscape of the first map of its kind in the data, picked and not made, so `loop2-scene-art` is not read | Landscapes of the lands: task 12 of the project | Slice 12 reads the skill first |
| `startJourney` itself refuses while the journeys are closed | Only the view hides the way | One check goes |
