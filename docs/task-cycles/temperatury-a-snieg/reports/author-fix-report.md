# Author report: the fix of the Minor findings

- **Status:** `done`
- **Commit:** `db5808ee2` (not pushed)

## Findings

1. **Fixed.** The comment above `.frame-warming` in `src/browser/run-screen.css` and the test comment in `tests/view/body-row-cells.test.mjs` now say that the map cools the body. The test comment also names Skraj lasu, the map the test runs on. `git grep -niE 'colder than (its|the) body'` leaves one hit, `tests/view/body-row.test.mjs:439`, which is true: air of 20 °C is colder than the body and does not cool it.
2. **Fixed.** The three comments are wrapped as the lines beside them: `maps.ts` above `wastelandDen2`, `map-rows-furnace.ts` above `slopeForge`, and the header of `dish-effect.test.mjs`. No word changed.
3. **Fixed.** `FOREST` is `EDGE` in all 10 places of `tests/sim/catch-up.test.mjs`, the name other tests give Skraj lasu.
4. **Not changed, as the handoff says.** The numbers are true and D-450 asks for the numbers of the data. Rounding them is a human's choice.

## Files

- `src/browser/run-screen.css` +2 −2
- `src/browser/sim/data/map-rows-furnace.ts` +3 −3
- `src/browser/sim/data/maps.ts` +4 −3
- `tests/sim/catch-up.test.mjs` +10 −10
- `tests/sim/dish-effect.test.mjs` +3 −2
- `tests/view/body-row-cells.test.mjs` +2 −2

## Checks

| Command | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` · `npm run typecheck` | 0 | clean |
| `npx prettier --check` of the six files · `npx eslint` of the five that are code | 0 | clean |
| `node --test` on catch-up, dish-effect, body-row-cells, data, furnace-maps-two | 0 | 156 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; the double `D-1023` is gone with the merge of main |

No other test and no measurement was run: comments and a constant's name changed, no behaviour. No check ran longer than 15 minutes.

- **Other places that state what changed:** the search of finding 1 above; nothing else.
- **Defects left uncorrected:** comments that name Las where the test runs on Skraj lasu since my change of its map: `tests/view/body-row-cells.test.mjs` lines 37, 469 („Las at −1 °C cools the body”) and 566, and `tests/view/body-row-explanation.test.mjs` lines 42 and 253. The findings do not name them. They mislead a reader; the tests check the right thing.
- **Reaches beyond the dispatch:** none. **Working copies:** none made.
- **Unread material:** none.
- **Searches not found or unclear:** none.
