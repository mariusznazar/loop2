# Report — executor of slice 19

**Status:** done with concerns (the concerns: the three "full Understanding" files of the *Change* needed no edit; I read record files the handoff did not name; no screenshot was published for the request).

## Commits and files

`7d4c31e8b4c8cf94641455c441602c20fc15728a` — feat: :sparkles: add the map Las — rozstaje with its landscape forest4 (base 5cb5896e3)

| File | +/- |
|---|---|
| `src/browser/sim/data/map-rows-cook.ts` (new, `COOK_ROWS.forestCrossroads`) | 47/0 |
| `src/browser/sim/data/maps.ts` (import and spread before `ORDER_ROWS`) | 3/0 |
| `src/browser/sim/data/scene-landscape.ts` (`FOREST_AT_CROSSROADS`, `forest4`) | 36/0 |
| `src/browser/sim/data/landscape-words.ts` | 1/0 |
| `tests/sim/fed-map.test.mjs` (new, six cases) | 178/0 |
| `guidelines/coding-content-data.md` (rows of `fed-people.ts`, `map-rows-cook.ts`) | 2/0 |
| `.claude/skills/loop2-scene-art/SKILL.md` and its copy in `.agents/` | 9/5 each |

Not changed, though the *Change* names them: `balance/engine.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/invariants/program_fixture.py`. A map with those fed reveals `walkToWanderers`, `feed`, `fedSatietyBelow` and, at its completion, `mushroomsWithBerries`; all three builders already list every key of `ACTIONS`, `CONDITIONS` and `ITEMS`, so there was nothing to add.

## Checks (command -> exit code)

- Written first: `node --test --test-concurrency=2 tests/sim/fed-map.test.mjs` before the data -> 1 (6 of 6 fail on the assertion "precondition: the map stands"). After the data the loop case failed once on its own precondition "fed" (my test's program and minutes: no portion given by minute 60); I removed the `wrap` rule, which a cook cannot do, and moved the minutes to 100 and 200. Then 6/6.
- `npm run build` -> 0.
- The Checks' node list (map-landscape, scene-look, forest-variants, scene-landscape, map-run-repeatability, map-run-layout, completed-understanding, fingerprint) together with fed-map -> 0, 103/103. Prettier was applied to `fed-map.test.mjs` after this run (layout only); the file ran again in the batch below.
- `python -B -m unittest tests.quality.test_guideline_tables` -> 0; `tests.quality.test_function_and_file_size` -> 0; `test_source_tool_scope.py` -> 0.
- `test_loop2_scene_art_skill.py` (discover, `PYTHONPATH=tests/agent_workflow`) -> 0, 7/7. The first call by module path ran no test (import error).
- `check_instructions.py` -> 0 errors. `eslint` on the changed source and test files -> 0; `prettier --check` found only the test file, then fixed.
- `foundation_check.py` -> 1, two errors: `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83` quote no binding sentence of D-466. I changed neither those files nor `foundations/` (empty diff), so they stand on the base; I did not run the check on a base copy. Both files are announced for slices 21 and 22.
- Batch of the 38 sim, view and balance test files that walk all maps or layouts, through `heavy.py` -> 631 tests, 610 pass, 21 fail. Every failing file is one the *Goal* announces: craftwork (20), extraction-stock (25), data, former-names, map-run-tiles (21), map-catalog (22), maps-who, scene-frost-contrast, strip-lines (23). No unannounced failure.
- Not run: the other announced-failing files that the batch did not pick up; `tests/quality` as a whole; the full gate; the balance short check of a new map that `AGENTS.md` asks before the merge (not in my section's Checks).

## Own-work check

Requirement most likely unmet: the layout keeps the place of those fed clear and reads as a crossroads. `layoutFaults(forest4, forest, { fed: true, resources: berry, stick, moss })`: the first draft broke rules 5 and 6 (two or three trees hidden, one past the right edge); the final one returns `[]`. Looked at the still (`scene-stills.mjs --layout forest4`) and at the running game.

Test-first note on "same seed and tiles as before": the case compares each other map's send with and without the row in `MAPS`, not with literals taken from the base.

## Walk

The change alters what a user sees: a new map. Local game `https://127.0.0.1:53676`, Windows, headless Chromium through playwright-cli, computer layout 1280 x 720. State composed with the simulation (the maps before solved) and sent by the save request.

| Case | By what | Verdict |
|---|---|---|
| The map stands in „Las”, open after „Las — głębiej” | screen Mapy | good |
| Page of the map: goal, two bars, 2 wanderers, reward recipe, -5 °C, step 5, drawn entrance, three resources, the six foods kept out | page of the map | good |
| Landscape `forest4` in the run, light snow and afternoon; open way behind those fed; trees cover neither them nor the character | screen of a run | good |
| Those fed on their tile, fed by „Nakarm” from berries of the map | screen of a run (a mage, to live without a fire) | good |
| A cook enters and walks to the wanderers | screen of a run | good; without a fire she froze at minute 57, as „bez ognia 57 min” says |
| Side observation | console | no error |

What I did not check: the phone layout; the completion window and the recipe line in the browser (the test covers the recipe in the simulation only); hungry pictures and the fed count falling to 0 in the browser; a cook keeping a campfire for the whole goal; whether the goal can be reached by a reference program (balance). The plan of the cycle's later slices was not opened.

Observation, outside my change: the page says „Do nakarmienia: 2 wędrowców”; „2 wędrowcy” may read better. The wording comes from `FED_GROUP.counted` of an earlier slice; I did not change it.

Screenshot: inspected, not published and not kept (removed with my directory). `loop2-play` puts a shown screenshot in the public repository `mariusznazar/screenshots`; I pushed nothing there, so the picture that D-415 expects in the request still has to be made.

## Choices

- Look of `forest4`: a wide way ahead to small far pines, a narrower gap on each side; 20 trees. Rejected: far strips or ground marks, since the forest has no such pictures. Cost if wrong: one list of trees.
- Sentences of the map: solving „... oraz 240 minut z rzędu, przez które żaden wędrowiec nie jest głodny”; goal „... i z wędrowcami najedzonymi przez cztery godziny z rzędu.”; completion „Las — rozstaje rozwiązane”. Cost if wrong: three strings and their test.
- The new row test holds the whole row but `layout` and `keepsOut` (`keepsOut` has its own case read from the data).

## Beyond the dispatch

- Reads for the work: `map-rows-furnace.ts` neighbours in `maps.ts`, `tests/view/layout-rules.mjs`, `tests/sim/fed.test.mjs`, `fed-goal.test.mjs`, `tests/sim/map-run-tiles.test.mjs` (parts), `revealing-events.ts`, `understanding.ts` (`withRecipe`), D-1006 (first lines), `loop2-play` skill, to write the tests and make the walk.
- **Against the handoff:** I searched `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-1..18-report.md` with grep twice (for how the full Understanding was treated, and for which slice walks the scene) and saw matching lines of reports 1, 11, 13, 16, 17 and 18. The handoff names none of them. My walk and choices do not rest on them beyond the two points above.

## Working copies

`.runs/executor-19/` (state script, browser scripts, screenshots) and `.runs/slice-19/` (still picture, check outputs): removed. One-off scripts `.runs/executor19.py`, `.runs/probe.mjs`, `.runs/probe-body.mjs` stood directly under `.runs/`, outside my directory: removed. The local game was stopped and the browser closed. `.playwright-cli/` keeps the tool's own logs and page snapshots.

## Other places that state what changed

Searched with `rg -U` over tracked files (without `.the-way`, `assets`): „Idź — piec”, `map-rows-furnace`, `SCENE_FURNACE in`, `maps with a furnace`, „Las — rozstaje”, `forest1...forest3`, „three layouts of the forest”.

- Changed: skill `loop2-scene-art` and its copy (walks in the ordinary step, the files of the map rows, the place kept clear); `coding-content-data.md` table.
- Named only: none further that states something made false. `styleguide-browser-view.md:1321` and the decisions already state the new walk and map.
- Code taken over: none.

## Unread material

- `tests/sim/completed-understanding.test.mjs`: lines 1-150 of 396 read (the whole file run). The skill `loop2-scene-art`: lines 285-639. Read only after the commit: `foundations/part_map.md:37-55` and that test file; neither changed anything. The task passages: read from the handoff. `ikony_mapa_kucharza_rysunki.json`: not needed. Everything else the *Read* names was read by range or whole.

## Searches not found or unclear

none
