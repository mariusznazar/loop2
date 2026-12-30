FAIL 8b95b422440b1fb9015a3706a8b76af57959bc6f

# Review of slice 7, range cc1bc32ee..8b95b4224

Blocking: 1. Minor: 0. Out of scope: 0.

## Important

### 1. The saved-game reader refuses a satiety of the fed above the balance data's starting satiety

- **Place:** `src/browser/sim/saved-game.ts`, `fedPeople`, the line `if (satiety > BALANCE.body.startSatiety) refuse();`, and its comment ("with a satiety from 0 to the starting one").
- **What is wrong:** the load compares a number of the document with a limit of the balance data. D-386 says: "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted." `guidelines/coding-saved-game.md` ("Odmowa zamiast wyjątku") gives as the bad case a load that "odmawia dobrze zbudowanemu dokumentowi za liczbę ponad limitem z danych". In the same file the character's satiety (`body`) has no upper bound, and the camp's satiety above the cap "reads as full (D-386)".
- **Why it matters:** `startSatiety` is a balance number, and changing it raises no save version. If it is lowered, every saved map run with a fuller wanderer, written by the game itself, is refused as `shape`. It then goes to the reader of D-206, which ends map runs and loops. The player loses progress on the map.
- **Evidence:** `reports/review-7-probe.mjs` (run from a copy at `.runs/review-7/probe.mjs` after `npm run build`; its imports are relative to that place). Output: `character satiety 150 (control) ok`, `fed satiety 150 shape`, `own document after startSatiety 100 -> 90: shape [{"satiety":98.2,...},{"satiety":98.2,...}]`.
- **The plan mandates it** (slice 7 Goal: "a satiety from 0 to 100"). It is a finding all the same: the plan's sentence conflicts with D-386.
- **Fix:** read `finite(read.satiety, 0)` with no upper bound, correct the comment, and do not let slice 24's refusal tests require a refusal above 100. The simulation already copes with a higher value (the fall only subtracts).

## What holds

- The fall of satiety, the dish minute, the count, the event, the death, fight and landing branches, and the reset on a change and a switch of the program agree with D-71, D-131, D-136 and D-1090. `nothingCounted` is the one function both places of `programs.ts` call, and no other place in the simulation sets the streak to zero for a program change.
- Crafted input at the trust boundary: hole in the list, extra key on the list, `NaN`, `Infinity`, own `__proto__` key, dish item `__proto__`, dish with 0 minutes and a huge `fedStreak` all give `shape`, none throws, and the game's own document loads.
- The tests in `tests/sim/fed.test.mjs` take their expected numbers from the requirement and decisions and assert behaviour. The one-line change in `tests/sim/loop.test.mjs` adds the new manual-only field and weakens nothing. No invariant test is changed. I saw no code made for a test's input.
- The author's judgement that no user-visible behaviour changes agrees with the change: no map holds `fed`.
- No reserved choice is taken.

## Declined to judge

- The view shows nothing for the `fedHungry` event (`src/browser/view/chronicle-entries.ts` returns null by default): the later slices' work, and no map holds `fed` yet.
- The strict reader has no permanent refusal test: the plan puts it in slice 24.
- A map whose tile of the fed lies off the map is not refused: slice 11.
- `guidelines/coding-saved-game.md` does not yet name the data the reader now reads for `fed`, nor the new field agreements: the plan's slice 24 changes that file.
- The two failures the executor saw in `content-identifiers` and `former-names` (`mushroomsWithBerries` unregistered) come from an earlier slice; the plan's head does not list them as expected, and slice 24 runs `former-names`. Out of this slice; I did not rerun them. The orchestrator may want to check that `content-identifiers` has an owner.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=2` on the plan's twelve files (`fed` and the eleven others) with `import-cycles`, `over-limit`, `loop`, through the heavy queue | 0 | 259 pass, 0 fail |
| `python -B -m unittest tests.quality.test_function_and_file_size`, through the heavy queue | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | only the two announced quotations of D-466 |
| `node .runs/review-7/probe.mjs` | 0 | as under finding 1 and "What holds" |

Not run: the full gate, the tests of the current document (announced as failing), Prettier and ESLint (the author reports them as passing; unverified by me). I did not see the written-first failure of `fed.test.mjs` myself and broke no code on trial.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-386, D-213 and `foundations/invariants.md` `over-limit-game-state`: what the load may refuse (finding 1).
- `src/browser/sim/saved-game.ts` readers `body`, `campCharacter`, `workingDish`, `record` and the helpers `fields`, `list`, `finite`; `body.ts`, `worn.ts`: the fall and the dish minute.
- `src/browser/sim/game.ts` around the minute loop, `view/chronicle-entries.ts`: consumers of the events.
- `src/browser/sim/run.ts` `minuteBeforePick`, `src/browser/AGENTS.md`.
- `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`, by search: the head's list of failing tests and slice 24.

## Working copies

No worktree was made. I built in the task's worktree (ignored `dist/` only; `git status` clean of tracked changes). `.runs/review-7/` held the probe and the check logs; it was removed. The probe is kept as `reports/review-7-probe.mjs`.

## Unread material

None of the dispatch. `saved-game.ts` and `run.ts` were read in ranges and by search.

## Searches not found or unclear

None. No row of the handoff lacked its words.
