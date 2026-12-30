# Executor report — slice 7: a map may hold those to feed

**Status:** done with concerns

**Commits:** `1e26041d5` and `8b95b4224` on `task/pierwsza-mapa-kucharza` (base `cc1bc32eee2bd0e14c8a95b3316c2fec960e790f`).

## Files changed (`git show --numstat`)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/fed-people.ts` (new) | 37 | 0 |
| `src/browser/sim/fed.ts` (new) | 82 | 0 |
| `src/browser/sim/data/map-defs.ts` | 10 | 0 |
| `src/browser/sim/types.ts` | 17 | 2 |
| `src/browser/sim/run.ts` | 31 | 4 |
| `src/browser/sim/run-record.ts` | 9 | 2 |
| `src/browser/sim/camp-pick.ts` | 1 | 0 |
| `src/browser/sim/program.ts` (outside *Change*) | 1 | 0 |
| `src/browser/sim/made-here.ts` | 4 | 2 |
| `src/browser/sim/saved-game.ts` | 38 | 5 |
| `tests/sim/fed.test.mjs` (new) | 309 | 0 |
| `tests/sim/loop.test.mjs` (outside *Change*) | 1 | 0 |
| `src/browser/sim/programs.ts` (outside *Change*, comments only, commit `8b95b4224`, on the orchestrator's message) | 10 | 10 |

## Shape, for slices 8, 9 and 11

- `MapDef.fed?: { at: {col,row}; people: [FedPersonId, ...] }` (`"oldMan"`, `"girl"`); `RungRow.fed?: never`.
- `MapRun.fed: FedState[] | null` (`{ satiety, dish }`, in the data's order), `MapRun.fedStreak: number`, `GameMapRun.longestFedStreak`. The tile is not held in the state; it is read from `MAPS[mapId]`. `fed` is in `RunView`.
- `fed.ts`: `startingFed`, `fallenFed`, `countedFed(before, fed, map, minute)`, `standsOnFedTile(run)`, `lowestFedSatiety(run)` (undefined without them), type `FedHungryEvent` `{ kind: "fedHungry", minute, person }`.
- Slice 9: `run.ts` calls `countedFed` with `fallenFed(run.fed)` before the landing. A feeding that lands must be applied to that list before the count and the hunger events are read, so `countedFed` moves after `actionLanded` in the landing branch.

## Choices made (way rejected, cost if wrong)

- `fed` is the list and `fedStreak` a field of the run beside `streak`; rejected `fed: { people, fedStreak }`. Cost: a change of shape before slice 24 raises the version.
- The tile is read from the data; rejected storing `at` in the state as the furnace does, because the plan lists only satiety and dish for `fed`. Cost: a condition in slice 8 reads `MAPS` through `standsOnFedTile`.
- The reader also refuses `longestFedStreak` above the minutes of the run, as it does `longestStreak`. The plan names only the two other bounds. Cost if wrong: drop one comparison; no game writes such a document.
- The reader does not require `fedStreak` to be 0 where `fed` is null (the plan names no such rule).
- Threshold of hunger is `BALANCE.body.starvingBelow` (30); rejected a number of its own.

## Adaptations of the plan

- `src/browser/sim/program.ts`: `"fed"` added to `RunView`, without which `camp-pick.ts` cannot hold `fed: null`.
- `tests/sim/loop.test.mjs`: `"longestFedStreak"` added to the list of fields only a manual map run has. The requirement adds that field, and the two tests comparing a loop's run with a manual one failed without it.

## Checks (command → exit code)

- Written first: `npm run build && node --test --test-concurrency=2 tests/sim/fed.test.mjs` → 1 (with `fed.ts` as a stub: 14 of 15 failed on assertions; the one passing was the case of a change that keeps the streak). After: → 0, 15 of 15.
- `npm run build` → 0.
- The plan's eleven `tests/sim` files and `import-cycles.test.mjs` → 0 (189 pass).
- `loop`, `encounters`, `former-names`, `content-identifiers`, `fault-marks-kept`, `gone-part-check`, `carried-versions`, `fed` together → 1: 222 pass, 2 fail (both fail on the base too, below).
- `loop-record`, `waiting-loop`, `rules`, `simulation-randomness`, `carried-save`, `furnace-program` → 0.
- `python -B -m unittest tests.quality.test_function_and_file_size` → 0.
- `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_simulation_isolation` → 0 (6 tests).
- `npx prettier --check src/browser/sim tests/sim/loop.test.mjs`, `npx eslint src/browser/sim tests/sim/fed.test.mjs tests/sim/loop.test.mjs` → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 1 (base: the same 2 errors).
- Not run: `npm test`, the rest of `tests/sim`, `tests/view`, `tests/balance`, the rest of `tests/quality`.

### Failing on the base too (measured in a worktree of `cc1bc32ee`)

- Foundation check: `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83`, a quotation of `D-466`.
- `tests/sim/content-identifiers.test.mjs` "tripwire: every data entry is written out": `mushroomsWithBerries` is missing from `ENTRIES`.
- `tests/sim/former-names.test.mjs` "the register, the data and the former names agree": `mushroomsWithBerries` is missing from the register.
- `tests/sim/saved-game.test.mjs` 35 failures and `tests/sim/carried-fields.test.mjs` 1 failure: the same counts on the base (names compared only in part). These are the tests of the current document; my three new fields are not in them, which slice 24 has to add, with the carried-fields decision for `fed`, `fedStreak` and `longestFedStreak`.

**Concern:** the two `mushroomsWithBerries` failures come from an earlier slice; I did not see whether the plan leaves them to a later one.

After the comment change (`8b95b4224`): `npm run build` → 0, `npx prettier --check` and `npx eslint` on `programs.ts` → 0, the size test → 0. No tests rerun: comments only.

## Own-work check

- Requirement most likely missed: the strict reader accepts the game's own document with `fed` and refuses a wrong one without an exception (its tests come only in slice 24).
- Check: `node docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-7-probe.mjs` (copy of the probe): the game's own document loads with and without those fed; 16 malformed variants each answer `shape`.

## Walk

The change alters no behaviour a user sees in the running product: no map of the game holds `fed` until slice 19.

## Reaches beyond the dispatch

- `src/browser/sim/body.ts`, `worn.ts`, `data/balance.ts`, `data/item-rows-dishes.ts`: the fall of satiety, the dish minute, the threshold.
- `foundations/decisions.md`: D-425 (size rule), D-1090 and D-1091 (the sentences the tests quote), and lines naming those fed.
- `src/browser/sim/program.ts` `RunView`; `tests/sim/catch-up.test.mjs`, `made-here-reset.test.mjs`, `furnace.test.mjs`, `laid-map.mjs`, `understanding-fixture.mjs` as patterns.

## Working copies

`.runs/executor-7/base` (worktree of the base, made for the base measures) and `.runs/executor-7/probe.mjs`; all removed, and `.runs/executor-7/` with them. The probe is kept as `reports/executor-7-probe.mjs`.

## Other places that state what changed

- Searched: "three fields" of the record, "nothing made there", readers of `longestStreak`/`minutesByAction` in `tests/`.
- Changed: the comments of `run-record.ts`, `types.ts` (`RunRecord`), `made-here.ts` (`nothingCounted`), `saved-game.ts` (`record`), `run.ts` (`minuteBeforePick`).
- Changed outside *Change*, sent back to it by the orchestrator: the comments of `withCopyProgram`, `discardCopyChanges` and `switchProgram` in `src/browser/sim/programs.ts`, which now name the count of the fed.
- Only named, outside *Change*: `guidelines/coding-saved-game.md` ("Odmowa zamiast wyjątku") lists the agreements of fields and names the streak only; the guideline tables get the rows of the two new files in slices 19 and 21.
- Repeats taken over: none merged; `fedPeople` follows the shape of `furnace` and reuses `workingDish`.

## Unread material

- `docs/task-cycles/pierwsza-mapa-kucharza/task.md` passages: read as the handoff copies them.
- `src/browser/sim/saved-game.ts`, `types.ts`, `programs.ts`, `program.ts`, `camp-pick.ts`, `map-defs.ts`: read in the ranges named and by search, not whole.
- `tests/sim/made-here-reset.test.mjs`, `furnace.ts`, guidelines named: read whole. The five `foundations/invariants.md` entries of the handoff's current ranges, `foundations/part_map.md` simulation and `src/browser/AGENTS.md` were read after the commit; they asked for no change.

## Searches not found or unclear

- The list of "tests of the current document" at the head of the plan is not in the handoff; I judged by the names and by the base measure.
