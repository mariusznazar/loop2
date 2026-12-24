FAIL 9e43ff9b

# Review of Slice 11 (6c76f3bc..9e43ff9b)

## Findings

### Critical

None.

### Important (blocking)

**1. The load refuses a warm meal longer than 60 minutes, which is a limit of the game's balance data and not the range of a number.**

- Place: `src/browser/sim/saved-game.ts`, `WARM_MEAL_MOST_MINUTES` and `warmMeal()` (`if (minutesLeft > WARM_MEAL_MOST_MINUTES) refuse();`); the refusal of 61 is fixed by `tests/sim/saved-game-meal.test.mjs` (second test of each place).
- What is wrong: a well-formed state `{ minutesLeft: 61 }` is refused. The 60 minutes are the duration of the meal (D-58), a number the game holds in its data (D-18; Slice 12 adds the effect "warm meal" with 50 % and 60 minutes to the data). D-386: the load compares no state with a limit of the balance data. D-213: the load loads a well-formed state that today's rules and data would not make, and "a new refusal of a well-formed game state that the load gains with no change of this decision" is named under *violates*; its tests list an Otulina beyond what the skills give as loading. `guidelines/coding-saved-game.md`, "Odmowa zamiast wyjątku", *Bad*: "odmawia dobrze zbudowanemu dokumentowi za liczbę ponad limitem z danych". The range a number has by its type is what that section means (insulation 0 to 100 percent); 60 minutes is no such range. The task says the minutes come back "jak minuty Otuliny", and those have no upper bound (probe: an Otulina of 100000 minutes loads, a meal of 61 does not).
- Why it matters: the constant is a second copy of a number the data will hold, and nothing ties the two. The task names the meal's duration as the first number to tune after play (`task.md`, point 9). Raised in the data above 60 with this constant forgotten, the game writes saves its own load refuses; the reader then ends every map run and loop of that player (D-213, D-546) - the loss D-386 exists to prevent. Lowered and raised again is harmless only while the constant happens to stay above. The author's report names this cost itself; a rationale there does not lower the grade. The plan's *Goal* asks for the refusal of 61: a defect the plan mandates is still a finding.
- Evidence: the lines above; probe `reports/review-11-probe.mjs` with its output `reports/review-11-probe.txt` (`meal61 shape`, `meal90 shape`, `manual otulina 100000 true`).
- Fix I recommend: read `minutesLeft` with `identity` alone, delete the constant, say in the test that 61 (and a far larger number) loads as it stands, drop "from 1 to 60" as a promise of the load from the comments (the game's own functions may keep to it), and correct the *Goal* of Slice 11 in the plan. Keeping the refusal instead takes a changed D-213 and D-386, which I do not recommend: it gains nothing, since the simulation only counts the minutes down.
- Contradiction: yes - D-213 and D-386

### Minor

None.

## Checked and found in order

- Crafted input at the trust boundary, both in the manual map run and in a loop's map run: an accessor (not called), an inherited key, an own `__proto__` key, a symbol key, an array, NaN, Infinity, 1e300, -1, 0, an object in place of the number, `undefined`, `false`, a string, a bare number - each gives `shape`, none throws.
- The returned value is a new object; the document is not shared with the state.
- "Null at the start of every map run": `newMapRun` sets it; typecheck passes, so no other place builds a `MapRun` without the field. My search of `src/` found only spreads of an existing run besides `newMapRun`.
- Version: `SAVED_GAME_VERSION` stays 30, `main` has 29, the comment over `DOCUMENT` states the exception as the guideline asks.
- The carried fields list names `warmMeal` and `warmMeal.minutesLeft` as skipped, as the task asks.
- Changed test data: the three action keys added to `saved-game-fixture.mjs` have their reason on the side of the data (new ordinary actions are keys of `minutesByAction`); no assertion changed. No invariant test changed.
- Walk of the author: "no behaviour a user sees changes" agrees with the diff, since nothing sets the field and no screen reads it.

## Declined to judge

- D-58's *Verification* sentence "which no test holds yet" for the warm meal: still true of its cooling; it belongs to the slice that makes the meal act.
- The saved-game tests that the earlier slices left failing (executor's concern 2): outside this range; they pass at the head. Worth the orchestrator's knowledge that earlier slices' checks did not run them.

## Checks

| Check | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/saved-game-meal.test.mjs tests/sim/saved-game.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-save.test.mjs` | exit 0, 145 of 145, about 202 s |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `node .runs/review-11/probe.mjs` | exit 0, output in `reports/review-11-probe.txt` |

Not run: `npm test` (the cycle forbids it), `tests/quality` checks (the author ran Prettier and ESLint; I did not repeat them, so unverified by me), StrykerJS (the reviewer of the whole change runs it). No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md`, D-58, D-386, D-213, D-18, each whole: to judge whether 60 is a range of the number or a limit of the data.
- `task.md` and `plan.md`, searched for the meal's minutes: whether the task itself mandates the bound (it does not; the plan's *Goal* does).
- `src/`, `tests/` searched for `warmMeal`, the builders of a `MapRun` and uses of `wrap`.

## Working copies

`.runs/review-11/` held `probe.mjs` only (no worktree, no clone); removed. The probe is kept as `reports/review-11-probe.mjs` (its relative imports are written for `.runs/review-11/`; run it from a directory at that depth after `npm run build`).

## Unread material

`guidelines/coding.md` from the section "A command of the operator on the server" to its end was cut off in my read (rules for server commands, not reached by this change); `guidelines/testing.md` lines 155-283 other than line 199 and the start of the sections shown were outside the dispatch's ranges. Everything else the dispatch names: read.

## Searches not found or unclear

- The plan's *Goal* ("61 is refused") and D-213 / D-386 say different things; see finding 1.
