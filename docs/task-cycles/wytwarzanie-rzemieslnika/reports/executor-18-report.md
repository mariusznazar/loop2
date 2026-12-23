# Executor report — slice 18: the instrument can make the craftsman's things from a stock

**Status:** done

**Commits:** `563bf931` feat: the balance instrument finds, lists and makes the craftsman's things from a stock (on top of the slice base `270030d3`).

**Worktree:** `.runs/worktrees/wytwarzanie-rzemieslnika`

## Files changed

| File | Status | Added | Removed |
|---|---|---|---|
| `balance/craftwork.mjs` | new | 123 | 0 |
| `tests/balance/craftwork.test.mjs` | new | 219 | 0 |

Nothing calls `balance/craftwork.mjs` yet, as the slice asks. No file outside these two changed.

## Functions (what each one does)

- `isWorkOfAnother(item, archetype)`: true where no skill of `archetype` grows the making of `item` (`skillsGrowing("craft", item)`) and a skill of another archetype does (from `ARCHETYPES[*].predispositions`). The archetype is a parameter, not hard-coded to the mage.
- `existsOnMap(item, mapId, archetype, maps = MAPS)`: a thing of another archetype stands only on a map after the meeting map in `Object.keys(maps)`. The meeting map is the first map whose own `figure.archetype` is the maker archetype, so a moved figure moves the border. Any other thing stands on every map. If no map carries the maker's figure, it throws.
- `rawListOf(list, archetype)`: opens each work-of-another item by its recipe, recursively, and sums counts per item, keeping first-appearance order. Other entries stay. Result for a stone hatchet: stone 1, stick 1, fiber 3.
- `makeFromStock(stock, list, archetype)`: in list order, makes each work-of-another entry with a recipe up to its count. Each making takes its ingredients out of `chest`, first making an ingredient of another archetype that the stock lacks, recursively. A making that comes up one short fails as a whole and takes nothing. A piece kept piece by piece is added last to `chestPieces` with `pieceOfKind`. Removal of piece-kind ingredients reuses `movedToBackpack` from `src/browser/sim/pieces.ts`. The given stock is copied, not changed.

## Tests (tests/balance/craftwork.test.mjs, 16 cases)

Expected values are literals from the data: items recipes (rope = 3 fiber, stone hatchet = stone + stick + rope), the meeting map `slope` (Zbocze, the row with `figure: craftsman`), the map order, and the centres of pieces (stone hatchet shortening 4 / uses 30, club damage 12 / blows 20, stone knife damage 8 / blows 30).

Covered: the work-of-another set for the mage and for the craftsman; the mage's and raw items excluded; border before/on/after the meeting map; moving the figure moves the border (overlay map object); a map set without the figure throws; raw expansion (single, mixed, merged counts, count of 2); making a hatchet through an intermediate rope; one fiber short makes nothing and keeps the stock; list order and count with a piece already in the chest (new piece last); a counted thing gives no piece; a non-work entry is not made; input not changed (JSON snapshot).

## Checks

- `npm test -- tests/balance/craftwork.test.mjs`, before the code (stub functions returning undefined, the test file already written): **exit 1** (log `.runs/executor-18/run1.log`). The tail I inspected showed the `makeFromStock` cases failing with `TypeError: Cannot read properties of undefined (reading 'chest')`; I did not inspect every failure line, but the run failed on the assertions, not on a missing module.
- `npm test -- tests/balance/craftwork.test.mjs`, after the implementation: **exit 0**, 16 of 16 pass (`run2.log`). Run again after prettier formatting: **exit 0**, 16 of 16 pass (`run3.log`).
- `npx prettier --check balance/craftwork.mjs tests/balance/craftwork.test.mjs`: exit 0 (prettier --write was run first; it reformatted both new files).
- `npx eslint balance/craftwork.mjs tests/balance/craftwork.test.mjs`: exit 0.
- `npm test -- tests/invariants/test_balance_instrument_repeatability.py`: exit 0 (3 tests OK). Checks that the new file reads no clock or random source.
- `npm test -- tests/invariants/test_balance_instrument_file_writes.py`: exit 0 (2 tests OK).
- Not run: `npm test -- tests/sim/content-identifiers.test.mjs` and `tests/sim/rules.test.mjs` — not required, since no TypeScript under `src/browser/` changed.
- Not run: `tests/balance/pieces.test.mjs`. The orchestrator reported its two club tests as red on the base. I did not run it and did not touch it. Not a check of this slice.
- Not run: the full gate (`npm test` with no argument), as the binding words forbid it; no full `progression` measurement (not asked).
- Not run: `foundation_check.py` and `check_instructions.py` — no foundation entry or instruction file changed by this slice.
- No browser was opened (none needed).

## Choices made (way rejected and cost if wrong)

1. Archetype as an explicit parameter on all four functions, no default. Rejected: a hard-coded mage. Cost if wrong: callers must pass it; the planned call site (measured mage) can pass `"elementalMage"`.
2. `existsOnMap` takes `maps = MAPS` as a parameter. Rejected: reading `MAPS` only, which would make the "figure moved" test impossible without touching the data. Cost: one more argument.
3. `makeFromStock` makes up to `count` pieces per entry and does not subtract pieces already in the chest. Rejected: topping up to `count`. Cost if wrong: the making over-produces when a caller pre-fills craftsman things; in the planned use the stock holds no craftsman things, so none is expected.
4. `makeFromStock` skips list entries that are not work of another archetype with a recipe. Rejected: making any recipe item (it would also make the mage's bandage, which is not the craftsman's work). Cost if wrong: a caller wanting mage items made would get nothing.
5. `existsOnMap` throws when no map carries the maker's figure. Rejected: answering "never" or "always". Cost: a data change that removes the figure fails loudly, by design.
6. Recursion in `makeOne` only expands ingredients of another archetype; other ingredients must already be in the stock. Cost: none for the current data (rope is craftsman work; fiber, stone, stick, wolfHide are raw).

## Other places that state what changed

Search for places that name the new module or its functions: none — the module is new and nothing else names it. Named but not changed: `guidelines/coding-balance-instrument.md`, table "Files of this kind", does not list `balance/craftwork.mjs`. It is a guideline file maintained by the-way skills, not changed here; the orchestrator may want a row (`copy` or `—`).

## Reaches beyond the dispatch

- `src/browser/sim/data/items.ts` (recipes, centres of pieces) and `src/browser/sim/data/maps.ts` (figure, map order, `composeMaps`), `src/browser/sim/data/skills.ts` (pairs and predispositions via `skillsGrowing`), `src/browser/sim/pieces.ts` (`movedToBackpack`, `pieceOfKind`, `keptPieceByPiece`), `balance/stock.mjs` in full. These are data and code the slice names or that are needed to write the expected values; I read them to fix literals, not to change anything.
- `guidelines/coding.md` and `guidelines/testing.md` and `guidelines/coding-balance-instrument.md` read whole, as the dispatch named.
- The decision entries D-477, D-438 read whole; D-470 read whole (named by the slice). D-472 is referenced by D-477 and was not read in full. Invariants `balance-instrument-repeatability` and `instrument-game-agreement` read. Only the excerpt of `skills.ts` 249-253 and the `pieces.ts` passage needed were read in full sections.

## Working copies

No worktree or clone was made. The directory `.runs/executor-18/` holds only the run logs (`run1.log`, `run2.log`, `run3.log`, `prettier.log`, `inv-*.log`) and stays for the record.

## Unread material

- `Foundation entries, row 3` (D-438): read only the entry, not the rest of the decisions file. The slice asks for the first sentence of its fourth paragraph plus Rationale and Rejected; the entry is read whole.
- D-472 (referenced by D-477): not read.
- The plan (`plan.md`) and `cycle.md`: not opened, as the handoff said.

## Searches not found or unclear

- `pieceOfKind` in the plan's text is the function in `src/browser/sim/pieces.ts` (exists, exported). Found.
- `ownItemsOf` in `balance/stock.mjs` is named in the task; not used here, since the slice does not ask for it.
- Nothing else unclear.

## Problems observed

- `tests/balance/pieces.test.mjs`: two club tests reported red on the base by the orchestrator; not run or examined by me.
