# Fix report: review of Slice 11

**Status:** done

## Commit and files

`4d7bf35d` fix: :bug: load a warm meal of any whole minutes, comparing it with no data (D-213, D-386), on `9e43ff9b`. Not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 8 | 7 |
| `src/browser/sim/types.ts` | 1 | 1 |
| `tests/sim/saved-game-meal.test.mjs` | 4 | 2 |

## Findings

**Important 1, the load refuses a meal longer than 60 minutes: fixed.** `WARM_MEAL_MOST_MINUTES` is deleted and `warmMeal()` reads `minutesLeft` with `identity` alone; its comment says why no data is compared (D-213, D-386). The comment of `WarmMeal` in `types.ts` says "from 1". The test now loads 61 and 100000 in the manual map run and in a loop's map run, and no longer lists 61 among the refused. 0, 36.5, a text, a foreign key, `{}`, a bare number and a missing field stay refused. The expectation changed because the requirement did: D-213 and D-386, and the orchestrator's correction of the *Goal* of Slice 11.

## Checks

| Command | Exit / result |
|---|---|
| test changed first, old code and old build: `node --test tests/sim/saved-game-meal.test.mjs` | 2 of 4 failed (both "loads back" cases, at 61) |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/sim/saved-game-meal.test.mjs tests/sim/saved-game.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-save.test.mjs` | 0, 145 of 145 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `npx --no-install prettier --check` and `eslint` on the three files | 0, 0 |

Free memory was 8 to 9 GB before the runs. Not run: `npm test` (the cycle forbids it) and the other consumers of the fixtures (the fixtures did not change).

## Defects left uncorrected

none

## Other places that state what changed

Searched `src/`, `tests/sim/` and `guidelines/` for `WARM_MEAL` and `1 to 60`: no statement of the bound is left (the two hits for "1 to 600" are seeds, unrelated). The *Goal* of Slice 11 in the plan is the orchestrator's to correct; I did not read the plan. `reports/executor-11-report.md` (concern 1) records the earlier state and stays. No code was taken over.

## Choices

No choice beyond the one the findings recommend.

## Reach beyond the dispatch

none

## Working copies

none

## Unread material

none

## Searches not found or unclear

none
