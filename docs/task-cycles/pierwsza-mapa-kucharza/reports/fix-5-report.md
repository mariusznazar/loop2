# Fix after the review of slice 5 — report

## Status

done

## Findings

### 1. `tests/balance/dishes-unmeasured.test.mjs` fails after the slice and is not announced — fixed

The expected list now holds `mushroomsWithBerries` as the third name, and „two” reads „three” in the title and in the comment under it. This changes an expectation of a test; the cause is in the requirement (the slice adds the third dish).

## Files and commit

- `tests/balance/dishes-unmeasured.test.mjs` (+7 -3, the extra lines are Prettier's wrapping of the list)
- Commit `c0e4905ceb4461d9e62a257c12f7abc24bf0c02a`

## Checks

| Command | Result |
|---|---|
| `npm run build` | passed |
| `node --test --test-concurrency=2 tests/balance/dishes-unmeasured.test.mjs` | 4 tests, 4 pass |
| `npx eslint tests/balance/dishes-unmeasured.test.mjs` | 0 |

The failing run before the fix is in `reports/executor-5-report.md` and in the findings file. No other test was run: the change is one test file.

## Other places that state what changed

The fix altered only that test's count and list. The other places saying „two dishes” that the slice's report names (`tests/sim/data.test.mjs:1967` and `:2835`) state what the slice altered, not this fix, and were left.

## Defects left uncorrected

The save-reading tests that fail because a current-version document written without the new item is refused (concern 1 and 2 of `reports/executor-5-report.md`: `tests/sim/saved-game.test.mjs`, `carried-fields.test.mjs`, `saved-game-dish.test.mjs`). They are not in the findings file.

## Reaches beyond the dispatch

None.

## Working copies

None.

## Unread material

None; the test file was read to line 40, the rest of it holds no statement of the count of dishes that this fix needed.

## Searches not found or unclear

None.
