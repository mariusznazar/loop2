# Plan — loop2: świat podróży — krainy z granicami liczb i kafelki, które powstają w miarę odkrywania

- Task: .runs/task-cycles/swiat-podrozy/task.md
- Spec: none
- Base: b86c3c01cacb63d809c97eec47d8762b6be97f5a

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| Neighbouring patches are always of different lands; the camp is in the middle of a patch of the starting land | decision | Settlements to record, row 1 | Slice 1 |
| A patch of a land is about 8 tiles wide | data or code (no entry): the lands' data | Settlements to record, row 2 | Slice 1 |
| The bounds of a land are the spread of the numbers of its maps of today | data or code (no entry): the lands' data | Settlements to record, row 3 | Slice 1 |
| A map of a land keeps within the bounds only in what it gives; in a journey resources always renew | decision | Settlements to record, row 4 | Slices 1 and 2 |
| A tile draws from a half of the bounds that moves with the distance, full hardness from the 40th tile, never outside the bounds | decision | Settlements to record, row 5 | Slice 1 |
| Distance is the fewest steps and a journey's way also leads over unrevealed tiles | decision | Settlements to record, row 6 | Slice 2 |
| Nothing lies on the camp tile | decision | Settlements to record, row 7 | Slice 1 |
| The saved journey world holds the seed, the revealed tiles and the state of those alone that miss something | decision | Settlements to record, row 8 | Slice 2 |
| One seed gives one tile at one place in any order of discovery | invariant, method test; checked by the journey tiles' test of slice 1 | Settlements to record, row 9 | Slice 1 |
| The term for a land of a journey, apart from a region of maps | glossary term | Settlements to record, row 10 | Slices 1 and 2 |
| What world does a journey go through? — the first sentence, as a description of the world | decision | projected entry of the project definition | Slices 1 and 2 |
| Whose are the lands of a journey? — whole without the attacks of creatures | decision | projected entry of the project definition | Slice 1 |
| What grows harder with the distance from the camp? — whole | decision | projected entry of the project definition | Slice 1 |
| `journey` | glossary term | projected entry of the project definition | Slices 1 and 2 |
| `simulation-randomness` — the seed of a journey's world joins the allowed sources | invariant, changed; method test, `tests/sim/simulation-randomness.test.mjs` | the task's *Decisions in play* | Slice 1 |

## Slices

### Slice 1 — lands in data and a tile drawn from a seed

- **Goal:** The game's data hold the three lands of *To do* 1 and 2 (bounds with an easier and a harder end for temperature and, per resource, chance, stock and minutes of renewal; suppressed skills; no animals, not even an empty field), which maps belong to each land by the kind of place or the region (*To do* 3), and the journey's own numbers: 5 minutes to enter a tile, a patch about 8 tiles wide, full hardness at distance 40, the starting land. A new module gives, for a journey's seed and a hex with no dimensions, its tile: land, temperature, and the resources lying there with stock and minutes of renewal, as *To do* 4–7 and 9 say; the camp is the hex at the origin, without any resource. The drawn numbers, chance included, can be observed by a test. A test holds every map that belongs to a land within its bounds as *To do* 3 says (chance 0 counts as not given, a missing renewal time is not checked, the same suppressed skills; a map added later is judged by itself), and tests hold on many seeds: one seed gives one tile in any order, two touching tiles of different patches are of different lands, the starting land within 3 steps of the camp, no number outside the bounds, the half of the bounds moving with distance. The patch shape is slightly irregular and it and the side of the two other lands depend on the seed; in the task's model, patch centres shifted by 0.6 of the width let patches of one land touch, and by 0.4 or less none did on 100 worlds. `tests/sim/simulation-randomness.test.mjs` takes the invariant's new sentence and drives the journey's draw. Each new source file gets its line in the file table of the guideline of its kind, status `copy`. No file a map run loads changes: in particular not `random.ts`, `hex.ts`, `data/maps.ts`; the journey derives the generator state of a tile from its own seed in its own module, stepping with `nextRandom`. The Martwa strefa list of suppressed skills is written in the lands' data, not imported from the maps. Code outside `data/`, comments aside, names no land, map or resource by its identifier.
- **Added after the slice was made (Q3 of the record):** the lattice of the patches is rotated around the camp by an angle from the seed, one of many, with tests that a given direction gives different lands on different seeds; the guarantees above stay.
- **Change:** `src/browser/sim/data/lands.ts` · `src/browser/sim/journey-tiles.ts` · `tests/sim/land-bounds.test.mjs` · `tests/sim/journey-tiles.test.mjs` · `tests/sim/simulation-randomness.test.mjs` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md`
- **Read:** `.runs/task-cycles/swiat-podrozy/task.md:24-50` Need and To do · `.runs/task-cycles/swiat-podrozy/task.md:104-111` Context · `.runs/task-cycles/swiat-podrozy/task.md:129-170` Decisions in play and Settlements to record · Foundation entries, rows 1-5 · Foundation entries, row 7 · Foundation entries, rows 9-15 · `foundations/decisions.md:299-329` D-18 · `foundations/decisions.md:6266-6314` D-22 · `foundations/decisions.md:6315-6356` D-24 · `foundations/decisions.md:6849-6865` D-464 · `foundations/decisions.md:6948-6966` D-1029 · `foundations/decisions.md:9240-9273` D-120 · `foundations/invariants.md:165-186` map-run-repeatability, simulation-randomness · `foundations/invariants.md:214-246` simulation-isolation, simulation-inputs, content-identifiers · `foundations/part_map.md:37-55` simulation · `foundations/glossary.md:12-24` game minute, map run · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/maps.ts:225-285` the Las maps · `src/browser/sim/data/maps.ts:720-778` Martwa strefa · `src/browser/sim/random.ts` · `src/browser/sim/hex.ts` · `tests/sim/content-identifiers.test.mjs:1-60` what the check scans
- **Model:** same — the patch layout that keeps neighbouring lands different on every seed needs design
- **Risk:** none
- **Checks:** write `tests/sim/journey-tiles.test.mjs` and `tests/sim/land-bounds.test.mjs` first and see them fail · `npm test -- tests/sim/land-bounds.test.mjs` · `npm test -- tests/sim/journey-tiles.test.mjs` · `npm test -- tests/sim/simulation-randomness.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/import-cycles.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed code files · `node tests/quality/eslint-size-rules.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `git diff --stat b86c3c01cacb63d809c97eec47d8762b6be97f5a -- src/browser/sim` lists new files alone
- **Depends on:** Foundation entries, rows 1-5 · Foundation entries, row 7 · Foundation entries, rows 9-15

### Slice 2 — the journey world's state, its way and its size

- **Goal:** Read also, whole, `src/browser/sim/journey-tiles.ts` and `src/browser/sim/data/lands.ts`, which slice 1 creates and so *Read* cannot name. On the tiles of slice 1 (a module that gives for a journey's seed and a hex its tile, with land, temperature and resources with stock and minutes of renewal, the camp at the origin without resources; the lands' data holding 5 minutes to enter a tile) there stands a world of a journey: the camp revealed from the start, revealing a tile, taking pieces from a revealed tile, and renewal as *To do* 8 says (one piece in each minute of the journey that is a whole multiple of the resource's time on that tile, up to the stock it came into being with; every resource renews). Its saved form, a value of JSON, holds the seed, the list of revealed tiles and the state of those tiles alone that miss a piece not yet renewed, compact enough for *To do* 12; reading it back gives the same world, which renews on alike. A search in a second new module gives the way as *To do* 9 and 10 say: to the camp or to the nearest revealed tile holding at least one piece of a resource, over unrevealed tiles too, with the tile, the minutes and the first step; 0 minutes with the character's own tile as the step where it stands on the goal; no result where there is no goal; a tie, the first step included, to the smaller r coordinate and then the smaller column, whatever the order of discovery. It takes the minutes of a step from the data and no character skill. A test measures the saved form as *To do* 12 says (the largest size after any stop over 1800 journey minutes on several fixed seeds in both worst cases, at most 16 384 bytes of JSON text) and reports both sizes and the size of the typical case; the slice's report gives the three numbers. The saved game state, its version and its document are not touched. Each new source file gets its line in the file table of the guideline of its kind, status `copy`. No file a map run loads changes. Code outside `data/`, comments aside, names no land, map or resource by its identifier.
- **Change:** `src/browser/sim/journey-world.ts` · `src/browser/sim/journey-paths.ts` · `tests/sim/journey-world.test.mjs` · `tests/sim/journey-paths.test.mjs` · `tests/sim/journey-size.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `.runs/task-cycles/swiat-podrozy/task.md:45-57` To do 4 to 12 and acceptance criteria · `.runs/task-cycles/swiat-podrozy/task.md:104-117` Context · Foundation entries, row 4 · Foundation entries, row 6 · Foundation entries, row 8 · Foundation entries, rows 10-11 · Foundation entries, row 14 · `foundations/decisions.md:2934-2956` D-104 · `foundations/decisions.md:4122-4171` D-206 · `foundations/decisions.md:6266-6314` D-22 · `foundations/decisions.md:7555-7577` D-67 · `foundations/decisions.md:9833-9903` D-25, D-26 · `foundations/invariants.md:165-186` map-run-repeatability, simulation-randomness · `foundations/invariants.md:214-246` simulation-isolation, simulation-inputs, content-identifiers · `foundations/part_map.md:37-55` simulation · `foundations/glossary.md:12-24` game minute, map run · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/hex.ts` · `src/browser/sim/world.ts:79-114` renewal of a map run
- **Model:** same — the compact saved form under the 16 KB bound and the tie rule of the way, first step included, leave design to the executor
- **Risk:** none
- **Checks:** write the three tests first and see them fail · `npm test -- tests/sim/journey-world.test.mjs` · `npm test -- tests/sim/journey-paths.test.mjs` · `npm test -- tests/sim/journey-size.test.mjs` · `npm test -- tests/sim/journey-tiles.test.mjs` · `npm test -- tests/sim/simulation-randomness.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/import-cycles.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed code files · `node tests/quality/eslint-size-rules.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `git diff --stat b86c3c01cacb63d809c97eec47d8762b6be97f5a -- src/browser/sim` lists new files alone
- **Depends on:** Slice 1 · Foundation entries, row 4 · Foundation entries, row 6 · Foundation entries, row 8

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1: the pattern of a land in data | Slice 1; Foundation entries, row 12 |
| To do 2: three lands with bounds, suppressed skills, 5 minutes a step | Slice 1; Foundation entries, row 3 |
| To do 3: test of every map of a land | Slice 1; Foundation entries, row 4 |
| To do 4: tiles from a seed in any order, no map draw moved | Slice 1; Foundation entries, rows 9, 11 and 15 |
| To do 5: patches of lands, camp in Las | Slice 1; Foundation entries, rows 1 and 2 |
| To do 6: numbers of a tile and distance | Slice 1; Foundation entries, rows 5 and 13 |
| To do 7: the camp tile | Slice 1 (no resource), Slice 2 (revealed from the start); Foundation entries, row 7 |
| To do 8: renewal | Slice 2; Foundation entries, row 4 |
| To do 9: distance and six neighbours | Slices 1 and 2; Foundation entries, row 6 |
| To do 10: the way | Slice 2; Foundation entries, row 6 |
| To do 11: saved form, game save untouched | Slice 2; Foundation entries, row 8 |
| To do 12: size test and the three sizes for the merge request | Slice 2; the orchestrator puts the sizes into the request's description |
| Acceptance: maps play as today, files a map run loads unchanged | Slices 1 and 2, last check of each |
| Settlements to record, row 1 | Foundation entries, row 1; Slice 1 |
| Settlements to record, row 2 | Slice 1 |
| Settlements to record, row 3 | Slice 1 |
| Settlements to record, row 4 | Foundation entries, row 4; Slices 1 and 2 |
| Settlements to record, row 5 | Foundation entries, row 5; Slice 1 |
| Settlements to record, row 6 | Foundation entries, row 6; Slice 2 |
| Settlements to record, row 7 | Foundation entries, row 7; Slice 1 |
| Settlements to record, row 8 | Foundation entries, row 8; Slice 2 |
| Settlements to record, row 9 | Foundation entries, row 9; Slice 1 |
| Settlements to record, row 10 | Foundation entries, row 10 |
| The term `journey` | Foundation entries, row 14 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The journey derives the generator state of a tile in its own module and steps with `nextRandom` | a new stream or an exported mixer in `random.ts`: a file a map run loads changes and needs the proof of a rebuild | a few lines of integer mixing stand twice |
| Martwa strefa's suppressed skills are written in the lands' data | importing them from the maps' data: ties a land to one map | two lists, kept alike by the test of the maps of a land |
| Which maps belong to a land stands in the land's data, by kind of place or region | the rule written only in the test | moving a few lines into the test |
| The journey's search takes the minutes of a step from the data, no character skill, and stands in its own file on hex distance | taking the character's skills now; widening `nearestTile` of `hex.ts`, which a map run loads | project 7 changes the signature of the search |
| Two slices: lands and tiles, then world state, way and size | one slice: more files than one slice may change | one more dispatch |
