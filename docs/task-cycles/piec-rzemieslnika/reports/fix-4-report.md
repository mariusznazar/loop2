# Report: fix of the review of slice 4

- **Status:** done
- **Commit:** `db450362` fix: :bug: load a furnace whose embers last longer than the data give

| File | + | - |
| --- | --- | --- |
| `src/browser/sim/saved-game.ts` | 3 | 4 |
| `guidelines/coding-saved-game.md` | 1 | 2 |

## Findings

### I-1. The strict load compares embers with a number of the data — fixed

`furnace()` no longer compares the ember minutes with `FURNACE.emberMinutes` (the import is gone). It keeps "no embers while the furnace burns", an agreement of two fields of one document, and the lower bounds of both numbers. The JSDoc says why there is no upper bound. The clause on the upper bound is taken out of the guideline.

Check: `reports/review-4-probe.mjs`, run from `.runs/executor-4/`, exit 0: `embers 61, data 60: ok`, `embers 60, data retuned to 45: ok` (before the fix `shape`); the wrong shapes, a tile off the map and a null furnace on a furnace map stay `shape`. Its line `carried:` calls the reader directly, whatever the load said, so it still shows what carrying does. `reports/executor-4-probe.mjs`: `embers while burning`, negative and fractional minutes and another tile stay `shape`.

No permanent test is added: no map of the game holds a furnace, and the plan gives the refusals on such a map to slice 27.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/sim/carried-versions.test.mjs` (through the queue, builds the game) | 0 (51 pass) |
| `node --test` on furnace, saved-game, saved-game-pieces, saved-game-spells, carried-save, together | 0 (191 pass) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| ESLint and Prettier check on `src/browser/sim/saved-game.ts`; `node tests/quality/eslint-size-rules.mjs` | 0 |

Not run: `tests/sim/carried-fields.test.mjs`. The changed lines are reached only on a map that holds a furnace, and no map of the data that this test loads holds one, so the change cannot touch it. The full suite is the cycle's run.

## Other places that state what changed

Searched "minut żaru", "embers over", "embers at most", `FURNACE.emberMinutes`, with `.the-way` left out. Changed: the JSDoc of `furnace()` and the guideline clause. The hits left are in `world.ts` and `furnace.test.mjs`: what the game does with embers, which did not change.

## Defects left uncorrected

None beside the finding that I met.

## Unread material

None of the findings file or of the code it names.

## Searches not found or unclear

None.

## Working copies

`.runs/executor-4/` (an edit script, copies of the two probes, a test log): removed.
