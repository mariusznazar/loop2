PASS ca455e5c8d2899257e67b296d48ce8d78d62be01

# Review of slice 3: a map can hold a furnace

Range `f34f99de..ca455e5c` (3a57d662, ca455e5c). HEAD was the given head and the tree was clean before and after. No blocking finding.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **Three *Verification* fields now say that no test checks what `tests/sim/furnace.test.mjs` checks.**
   - `foundations/decisions.md:7012` (D-58) says no test checks "the warmth of a furnace, alone or with a campfire". The new cases check both, one of them under `decision: D-58`.
   - `foundations/decisions.md:6321` (D-71) says no test checks where the burning of a furnace and its embers stand in the order. The case "the furnace burns and its embers run down in a minute of a fight" checks a part of it, under `decision: D-71`.
   - `foundations/decisions.md:6255` (D-24) says no test checks that a map's data may hold one furnace with its tile. The composition cases (a rung takes it, a tile off the map is refused) check a part of it.
   - Why it matters: a reader of the entry takes the behaviour as unprotected. The code agrees with the entries; only their statement about tests is stale. The return step can correct them.

2. **The doc comment of `ActivityLeft` leaves out the new field** (`src/browser/sim/run.ts:391-393`). It lists "the fields of a landing on the campfire or the backpack, the tiles, the generators of gathering and of extraction and the practice". The type under it now also picks `furnace`.

## Verified

- **Time order (D-71, D-58).** The body step reads the furnace as it stood after the previous minute. `worldMinute` burns it in combat and outside it. The minute in which it goes out sets 60 embers, and each later minute without burning takes one. Embers warm nothing, and the warmth adds to a campfire's.
- **Both paths of a game minute.** A minute with no action landing takes `...world`. A minute with a landing passes `furnace: world.furnace` through `ActivityLeft`.
- **Data.** `furnace?` is on `MapDef`, `furnace?: never` on `RungRow`, and `checkFurnace` runs on composed maps, so a rung is checked too. The data of `FURNACE` match the goal. Its description holds no number (D-487). The missing `revealedBy` and the missing icon file belong to slices 6 and 8.
- **Trust boundary, the strict load.** A scratch probe ran `loadSavedGame` on the built head, on the manual run and on a loop run of the fixture. `furnace: null` and an absent `furnace` load. `undefined`, `false`, `"null"`, `[]`, an own `__proto__` key, a getter, and `furnace: null` with `streak` removed are each refused as `shape`. This also holds the executor's own-work claim.
- **Changed invariant test.** `tests/sim/furnace.test.mjs` adds a case of `save-version`, "a saved map run with a furnace on a map without one is refused". No existing test case changed. `tests/sim/saved-game-fixture.mjs` only gains `furnace: null` in its three map runs, which the new shape requires.
- **The fixture change.** `saved-game-made-here`, `saved-game-extracted-here` and `saved-game.test.mjs` all pass on the head. The one failing case of `carried-fields` names only `game.run.furnace` and `game.loops.*.run.furnace` as neither carried nor skipped. That is the failure announced until slice 4.
- **Tests announced as failing that pass.** `saved-game.test.mjs` (until slice 5) and `carried-versions.test.mjs` (until slice 4) pass at this head. Slices 4 and 5 should not expect red there before their own change.
- **Walk.** No map of the game holds a furnace, so nothing a user sees changes. "No walk" agrees with the change.

## Declined to judge

- The shape of the map run changes with `SAVED_GAME_VERSION` still 34, and the strict load fills `furnace: null` for an absent key. Both depart from `guidelines/coding-saved-game.md` ("Wersja podnoszona razem z kształtem", "Odmowa zamiast wyjątku"). Set aside: the slice's goal asks for it and slice 4 gives version 35 and the whole check. Slice 4 must remove the absent branch of `mapRunFields` (`src/browser/sim/saved-game.ts:1479-1487`).
- `furnace.ts` has no row in the table of data files of `guidelines/coding-content-data.md`. Set aside: slice 27 of the plan adds it.
- A furnace lit again while its embers last gets them set to 0 only at its next burning minute, and no test holds that reset. Set aside: nothing lights a furnace before slice 12.

## Checks

| Command or method | Result |
| --- | --- |
| `npm ci --ignore-scripts` and `npm run build` in a worktree of the head, through the queue | exit 0 |
| `node --test --test-concurrency=6 "tests/sim/*.test.mjs"` in that worktree, through the queue | 3116 tests, 3115 pass, 1 fails (`carried-fields`, announced); 815 s, under 15 minutes. It holds the slice's `furnace`, `world`, `campfire`, `map-run-tiles`, `map-run-repeatability` and `body` files |
| `node --test --test-concurrency=2` on the files of `tests/view/` that name `loadSavedGame`, `newMapRun` or `saved-game`, through the queue | exit 0, 544 pass |
| Probe of `loadSavedGame` with crafted `furnace` values (above) | as listed |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 2 tests, OK |
| `python -B tests/invariants/test_simulation_isolation.py` | 6 tests, OK |
| `npx --no-install eslint` and `npx --no-install prettier --check` on the ten changed files | exit 0 and exit 0 |

Not run: the full gate (the handoff forbids it), the other files of `tests/view/`, `tests/balance/`, `tests/browser/`.

## Reaches beyond the dispatch

- `guidelines/coding-saved-game.md`, whole: the range changes `saved-game.ts`.
- `foundations/decisions.md`, D-993, D-994, D-995, D-997 and D-487, by identifier: the furnace's own entries and the rule of its description. D-55 came out with the line range around D-24 and D-71.
- `foundations/invariants.md`, `save-version`: the trust boundary's invariant.
- `plan.md`, lines naming the furnace and `coding-content-data.md`: to see which slice brings what this one leaves out.
- `src/browser/sim/data/campfire.ts`: the exemplar the goal names.

## Working copies

`.runs/review-3/` held a worktree of the head (`wc`, with its own `node_modules` and `dist`), the probe script and two test logs. The worktree was removed with `git worktree remove --force` and `git worktree prune`, and the directory was then removed. Nothing stays.

## Unread material

`foundations/part_map.md` was read in the range of the part `simulation` only. Of the dispatch, nothing else was left unread.

## Searches not found or unclear

- The line ranges in the handoff for `foundations/decisions.md` cover neighbouring entries too; no entry was missing.
- The handoff's selection of guidelines does not name `coding-saved-game.md`, though the slice changes `saved-game.ts`.
