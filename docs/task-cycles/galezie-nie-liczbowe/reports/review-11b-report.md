PASS 4d7bf35d

# Review of the fix of Slice 11 (9e43ff9b..4d7bf35d)

## Findings of `reports/review-11-findings.md`

**Important 1, the load refuses a warm meal longer than 60 minutes: fixed.**

- `WARM_MEAL_MOST_MINUTES` is gone. `warmMeal()` in `src/browser/sim/saved-game.ts` (from line 877) reads `minutesLeft` with `identity` alone, which takes a safe integer from 1 (`integer(value, 1)`). This agrees with D-213 (a well-formed state today's data would not make loads as it stands) and D-386 (no comparison with a limit of the data).
- `tests/sim/saved-game-meal.test.mjs` now loads 61 and 100000 in the manual map run and in a loop's map run, and compares the loaded meal with what was saved. 61 left the refused list. 0, 36.5, a text, a foreign key and the other malformed cases of that list stay refused.
- The comment of `WarmMeal` in `types.ts` says "from 1".

## New findings in the fix diff

None, Critical, Important or Minor. The diff adds no branch or value made for a test.

## Places that state what changed

Searched `src/`, `tests/`, `guidelines/` and `foundations/` for `warmMeal`, `WARM_MEAL`, `1 to 60` and `1-60`: no statement of the old bound is left. D-58 gives the 60 minutes as the duration of the meal, not as a bound of the load, so it stays true.

The correction of the *Goal* of Slice 11 in the plan is stated by the handoff. I did not verify it: the handoff does not name `plan.md` among the files I may read.

## Declined to judge

None.

## Checks

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/saved-game-meal.test.mjs tests/sim/saved-game.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-save.test.mjs` | exit 0, 145 of 145, about 204 s |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx --no-install prettier --check` on the three changed files | exit 0 |
| `npx --no-install eslint` on the three changed files | exit 0 |

Free memory was above 8 GB before the runs. After them `git status --short` was empty and HEAD was still `4d7bf35d`.

Not run: `npm test` (the cycle forbids it), `tests/quality` checks, and the test against the old code (the author's claim that 2 of 4 tests failed there is unverified; the removed refusal of 61 makes it plain from the diff). No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md`, D-213, D-386 and D-58, each whole: to judge the fix against the entries the finding names.
- `reports/review-11-report.md` and `reports/review-11-handoff.md`, both named by the handoff.
- `src/browser/sim/saved-game.ts`, `integer`, `count` and `identity`: the range the new read admits.

## Working copies

None made.

## Unread material

None.

## Searches not found or unclear

None.
