# Report — executor of slice 10

**Status:** done with concerns

Commit `4b16b24b` `feat: :sparkles: let a map ask for pieces extracted on it`.

## Concerns for the orchestrator

1. **Nothing adds extracted ore to the count yet.** `askedItems` gives the material and `madeHereCounts` can hold it under the rules it has, but `madeOnOrder` is called only for „Wytwórz” (`src/browser/sim/landing.ts`, the single call). Gathering does not add to the record. The slice's *Goal* gives the record and leaves „the count to the solving and the screens” to slice 15; it names no slice that counts a chipped or split piece. I read neither the whole plan nor slices 11–15, so check that one of them does.
2. **`tests/sim/data.test.mjs`, "each map's solving condition holds a requirement, each a whole number above zero" (around line 2766)** maps only `madeHere` and `backpackItem` to parts. The first map of the game with `extractedHere` will fail it (`count` would be the whole object). The slice that adds such a map needs `extractedHere: [value]` there. The file is outside my *Change*. It passes today.

## Files

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/map-defs.ts` | 9 | 1 |
| `src/browser/sim/data/maps.ts` | 49 | 9 |
| `src/browser/sim/made-here.ts` | 7 | 5 |
| `src/browser/sim/understanding.ts` | 30 | 3 |
| `tests/sim/extracted-here-data.test.mjs` (new) | 101 | 0 |
| `stryker.config.json` (the new test in `tap.testFiles`, beyond *Change* as the handoff orders) | 1 | 0 |

## Checks

Failing run first, against a stub of `couldEverExtract` that always gave false: `npm test -- tests/sim/extracted-here-data.test.mjs`, exit 1, 6 of 7 failing on their assertions. The seventh, a rung giving its own count, passed already, since the composing copies any number of a row; it guards that a later change does not drop it. An earlier run of the same command stopped in the build on a type error of my first stub (TS2367), so no test ran.

| Command | Exit |
|---|---|
| `npm test -- tests/sim/extracted-here-data.test.mjs` | 0 (7/7) |
| `npm test -- tests/sim/made-here.test.mjs` | 0 (14/14) |
| `npm test -- tests/sim/order-data.test.mjs` | 0 (11/11) |
| `npm test -- tests/sim/order-making.test.mjs` | 0 (4/4) |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors; one warning on `trip-plan-progress` (`foundations/invariants.md:1027`), of an earlier commit of this branch |
| `node --test --test-concurrency=2` on `tests/sim/data.test.mjs`, `tests/sim/understanding*.test.mjs`, `completion`, `order-run`, `tests/balance/fingerprint.test.mjs` | 0 (142/142) |
| `npx eslint src/browser/sim tests/sim/extracted-here-data.test.mjs` | 0 |
| `npx eslint` with `max-lines` 800 on `maps.ts` | 0 |
| `npx prettier --check src/browser/sim tests/sim/extracted-here-data.test.mjs stryker.config.json` | 0 |

Not run: the full suite and `tests/quality` (the cycle's run); the mutation tool (the reviewer's).

## Own-work check

The requirement most likely missed: the record holds ore "with the rules it has". A one-off probe on a laid map asking for ore showed: `askedItems` gives `ore`, `madeOnOrder` counts it as a counted item (`{"ore":1}`), `countMadeHere` reads 1, and `countsAfterPiecesWent` lowers 3 to 1 and drops the key at 0. The saved-game reader (`madeHereCounts` in `saved-game.ts`) accepts any counted item, read in the code, not run with ore. The probe showed no defect; its result does not cover concern 1.

## Walk

The change alters no behaviour a user sees: no map of the game asks for extracted pieces, and no screen reads the new field or `couldEverExtract`.

## Choices

- **Field:** `solving.extractedHere: { item, count }`, type `ExtractedHereDef`. Rejected: stretching `madeHere` (spec 5 rejects it). Cost if wrong: a rename.
- **Both kinds and a material without the extraction property are refused by `composeMaps` at load** (`checkAsked`). Rejected: a union type of `SolvingDef` (`Omit` in `RungSolvingDef` would lose the exclusion, and a type needs an `ItemId` subset from `items.ts`, outside *Change*); a check in a test alone (the product would accept such a row). Cost if wrong: one function. `maps.ts` now imports `ITEMS` at run time.
- **A count of extracted pieces that is not a whole number above zero** is refused by no code, as for every other count; the data test of concern 2 is where it is held.
- **`couldEverExtract(item, predispositions, mapId)`** has the signature of `couldEverMake`, gives false for an item with no extraction, and reads the actions whose row says `resourceTargets.extraction: true`. It does not use `resourceTargets()`, which lists only resources lying on some map, and ore lies on none yet.

## Other places that state what changed

Searched with `rg -U` over `git ls-files` outside `.the-way` for "asks to be made / for pieces made", "pieces made on the map", "kind(s) of solving condition", "counted item made", and with Grep over `src/browser` for "made here" and `madeHereCounts`.

- Changed (in *Change*): header and `askedItems` comment of `made-here.ts`; `SolvingDef` comment in `map-defs.ts`; `solvingOf` and `composeRung` comments in `maps.ts`.
- Named only, outside *Change*:
  - `src/browser/sim/types.ts:500` — "For each counted item made in this map run" (also extracted once something counts it);
  - `src/browser/sim/landing.ts:373` — "`asked` holds the items the map of the map run asks to be made on it";
  - `src/browser/sim/solving.ts:7-72` and `src/browser/view/map-lines.ts:103-106` — the list of requirement kinds, slice 15's;
  - `tests/sim/data.test.mjs` around line 2766 — concern 2.
- The foundation's sentences on order maps and made pieces stay true; D-136 already says "or of a material extracted".
- **Repeat merged:** the filter "predispositions less the suppressed skills" stood in `couldEverMake` and `repertoireOf` and was needed a third time: now `unsuppressed` in `understanding.ts`. The refusal of another item than the opener's, for pieces in the backpack and now extracted ones, is one function, `sameItem`, in `maps.ts`.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` — the variant's row names it.
- `src/browser/AGENTS.md` — the product's rule for work in `src/browser/`.
- `solving.ts`, `action-targets.ts`, `skills.ts` (`skillsGrowing`), `data/items.ts` (ore, `MadeHereKind`), `data/actions.ts` — to see how extraction is declared.
- `saved-game.ts` (`madeHereCounts` reader) — whether it accepts ore.
- `balance/fingerprint.mjs` (passages on the maps file) and `tests/quality/eslint-size-rules.mjs` — the effect of the new import in `maps.ts` and the size limit.
- `map-rows-orders.ts` (first rows), `tests/sim/order-data.test.mjs`, `tests/sim/data.test.mjs` (passage at 2750-2789), `stryker.config.json`.

## Working copies

`.runs/executor-10/` held two edit scripts, the probe and test logs; removed. No worktree or clone was made.

## Unread material

`tests/sim/order-making.test.mjs` was read whole (the read limit exceeded its length). `foundations/decisions.md` D-136 and D-120 read whole at the dispatch's ranges. Of the plan's *Foundation entries* row 5 I searched `plan.md` for its row and read only the lines that matched. Otherwise none.

## Searches not found or unclear

- Which slice adds a chipped or split piece to `madeHereCounts`: not stated in my section (concern 1).
