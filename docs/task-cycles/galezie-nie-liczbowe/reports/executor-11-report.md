# Executor report: Slice 11 (a map run can hold the minutes of a warm meal)

**Status:** done with concerns

## Commit and files

`9e43ff9b` feat: :stew: hold the minutes left of a warm meal on a map run (D-58), on base `6c76f3bc`. Not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/types.ts` | 5 | 0 |
| `src/browser/sim/run.ts` | 4 | 2 |
| `src/browser/sim/saved-game.ts` | 14 | 0 |
| `tests/sim/saved-game-fixture.mjs` | 11 | 1 |
| `tests/sim/carried-fields.test.mjs` | 2 | 0 |
| `tests/sim/saved-game-meal.test.mjs` (new) | 68 | 0 |

(`run.ts` counts include the rewrap of its doc comment.)

`MapRun.warmMeal: WarmMeal | null`, `WarmMeal = { minutesLeft: number }`. `newMapRun` sets null. The strict load requires the key, admits null or `{ minutesLeft: 1..60 }` whole and refuses anything else. `SAVED_GAME_VERSION` stays 30. Nothing sets the field.

## Concerns

1. **The upper bound of 60 (followed the plan).** `guidelines/coding-saved-game.md` ("Odmowa zamiast wyjątku", *Bad*) and D-386 say the load does not refuse a number over a limit of the data, and the task says the minutes come back "jak minuty Otuliny", which have no upper bound. The *Goal* says 61 is refused. I read 60 as the range of the number (D-213 "out of its range"), written as the constant `WARM_MEAL_MOST_MINUTES` in `saved-game.ts`, not read from the data, so a lower time of the meal in the data refuses no old save. Accepted cost: if the data's time of the meal is ever raised above 60 and this constant is not, the game refuses its own saves. Slice 12, or whoever changes that time, must know it. Way rejected: no upper bound (contradicts the *Goal*).
2. **Earlier slices left the saved-game tests failing.** On the base, before any edit, after `npm run build`: `node --test --test-concurrency=2 tests/sim/saved-game.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-save.test.mjs` gave 141 tests, 31 failed (30 of `saved-game.test.mjs`, 1 of `carried-fields.test.mjs`). The record of a manual map run in the fixture lacked `dismantleCampfire`, `summon` and `greatRenewal`, the ordinary actions this cycle added. I added the three at 0 in `saved-game-fixture.mjs` (in my *Change*); all of those tests then pass, so that was the cause. Cause on the side of the data: new ordinary actions are new keys of `minutesByAction` (version 30, D-206). No assertion was changed. The earlier slices' checks evidently did not run these files; the orchestrator may want to check what else of theirs did not run.

## Choices

- Shape `{ minutesLeft }`, from "in the shape the minutes of Otulina have in `wrap`". Ways rejected: a bare number (the phrase about `wrap` would then add nothing); `{ kind: "timed", minutesLeft }` (a meal has one form only, so `kind` tells nothing apart). Cost if wrong: a rename in these six files, and no save of it exists yet.
- The comment over `DOCUMENT` in the fixture says the field joined version 30 without a raise, as the guideline asks of that exception.
- No new data constant for the 60 minutes of the meal: Slice 12 sets the meal.

## Checks

| Command | Exit / result |
|---|---|
| base: `npm run build`; `node --test --test-concurrency=2` on `saved-game`, `carried-fields`, `carried-save` | 31 of 141 failed, see concern 2 (the pipeline's exit code was 0 because of `grep`) |
| failing run first, fixture keys added, no code yet: `node --test --test-concurrency=2 tests/sim/saved-game-meal.test.mjs tests/sim/saved-game.test.mjs` | 4 failed, all in the new file, by assertion (load refused with the field; loaded without it); 84 passed |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/sim/saved-game-meal.test.mjs tests/sim/saved-game.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-save.test.mjs` | 0, 145 of 145 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| queue: `node --test` of `carried-combat-set`, `carried-versions`, `saved-game-{made-here,admitted,archetypes,pieces,spells-cast,spells,suppression,tiers}`, `tests/view/page-carried-save`, `tests/view/page-restore` | 0, 125 of 125 |
| `node --test --test-concurrency=2 tests/sim/loop.test.mjs` | 47 of 47 |
| `npx --no-install prettier --check` and `eslint` on the six files | 0, 0 |

After those runs only the doc comment of `newMapRun` was rewrapped (Prettier checked again); build and typecheck were not repeated for it. Not run: `npm test` (the cycle forbids it) and stryker (the reviewer's). No command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: "null at the start of every map run, also in a loop". Check: search of `src/` for `newMapRun(` and for places that build a map run. The manual run (`game.ts:191`), the judging (`judging.ts:101`) and the loop (`loop.ts:86`) all go through `newMapRun`, which sets null; typecheck passes, so no other place builds a `MapRun` without the field. No test asserts the null of a new map run by itself; `saved-game.test.mjs` and the type hold it.

## Walkthrough

The change alters no behaviour a user sees: nothing sets the field and no screen reads it. A saved game of version 30 without the field would now be refused, and none exists outside this branch.

## Reach beyond the dispatch

- `foundations/decisions.md`, D-58 (around lines 7003-7032): the sentence of the meal, to settle the shape and the bound.
- `foundations/decisions.md`, D-213 and D-386: whether a bound of 60 may refuse a document.
- `tests/sim/saved-game-documents.mjs`, `src/browser/sim/run-record.ts`: the cause of the base failures.
- `tests/quality/eslint-size-rules.mjs`: size thresholds (`saved-game.ts` is the listed exception).

## Working copies

None made; `.runs/executor-11/` was not created. Logs of the runs are in the session's scratch directory, not copies of the repository.

## Other places that state what changed

Searched `src/`, `balance/`, `scripts/` for `warmMeal`, `wrap: null` and `newMapRun(`, and the foundation for "warm meal" / "ciepłego posiłku" / "Ciepły posiłek". Changed: the doc comment of `newMapRun` in `src/browser/sim/run.ts` ("no Otulina and no warm meal"). Named only: D-58 in `foundations/decisions.md` says of the warm meal "which no test holds yet"; still true of its cooling, and for the slice that makes the meal act to revisit (outside my *Change*).

No code was taken over. `warmMeal()` is a sibling of the `timed` form in `WRAPS` with another key set and a bound, deliberately apart.

## Unread material

None of the dispatch's passages. Of `saved-game-fixture.mjs` the whole file was read.

## Searches not found or unclear

- "in the shape the minutes of Otulina have in `wrap`" (Goal of Slice 11) does not say whether the field is a number or an object with `minutesLeft`.
