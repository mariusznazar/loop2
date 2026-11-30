# Executor report — Slice 10 "The scene's test names the strike by its kind"

**Status:** done with concerns

**Worktree:** `the task's worktree`, branch `task/kamien-i-tluk`
**Slice base:** `1403ea2b`
**Commits (2, in order, nothing pushed):**

1. `c94a46b8` — `test: :white_check_mark: the scene's test names the strike by its new kind strike among the combat kinds that the mage's goal leaves standing, the kinds the scene's list excludes from the badge check (D-318, D-443)`
2. `39fe7ad2` — `test: :white_check_mark: the scene's test holds the mage's goal for the strike with the stick, the kick and the dodge, which leave the mage where it stands, as the default branch gives them (D-318)`

## What changed

`tests/view/scene-picture.test.mjs`, 1 file, +12 / −1 against the base:

- Commit 1, line 67: `COMBAT_KINDS` goes from `["strikeWithStick", "kick", "dodge"]` to `["strike", "kick", "dodge"]`. `strike` is the `ACTIONS` key of the strike as it stands now (`src/browser/sim/data/actions.ts:211`), which replaced `strikeWithStick` in `ad04985d`.
- Commit 2: a new test after the "Wytwórz and Opatrz with an item as the target" test (around lines 161–178), with the title "Uderz with the stick, Kopnij and Odskocz leave the mage where it stands" and the decision line `D-318 "Where its action leads nowhere"`. It asserts `goalOf` is `STAYS` for `{ kind: "strike", item: "stick" }`, `{ kind: "kick" }` and `{ kind: "dodge" }`. The labels are the data's: `kick` is "Kopnij" and `dodge` is "Odskocz" (`actions.ts`). The strike takes its target item, as the craft test does with its item.

Nothing else in the file changed.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Test file on the slice base, before any change | `npm test -- tests/view/scene-picture.test.mjs` | 0 | 78 pass, 0 fail (log `.runs/executor-10/base-test.log`) |
| Test file after commit 1 | same command | 0 | 78 pass, 0 fail (log `.runs/executor-10/after-test.log`) |
| Test file after commit 2, with the new assertions | same command | 0 | 79 pass, 0 fail (log `.runs/executor-10/added-test.log`) |
| Linter, after commit 2 | `npx eslint tests/view/scene-picture.test.mjs` | 0 | no output |
| Formatter, after commit 2 | `npx prettier --check tests/view/scene-picture.test.mjs` | 0 | "All matched files use Prettier code style!" |
| Final run on the committed file, after the mutations were restored | the test, eslint and prettier commands above | 0, 0, 0 | 79 pass, 0 fail (log `.runs/executor-10/final-test.log`) |

**Mutation 1 — the new assertions fail when the goal changes.** I changed the default branch of `goalOf` in `src/browser/view/scene-picture.ts` (lines 200–201) from `return STAYS;` to `return at(SCENE.clearingX);`, ran the test, and restored the file with `git checkout`.
- A first try with `at(CLEARING)` did not compile: `CLEARING` is a name in the test, not in the source (log `.runs/executor-10/mutation-default.log` was overwritten by the second try; the first output was `TS2304: Cannot find name 'CLEARING'`). It is recorded here for the trail.
- With `SCENE.clearingX`: exit 1, 76 pass, 3 fail. The three failures are the old "Zapal — patyk and Zjedz", the old "Wytwórz and Opatrz", and the new test, whose first failing assertion is `strike`. The test stops at its first failing assertion, so `kick` and `dodge` were not reached in this run. Each of the three was not seen failing on its own; they are covered by the same `STAYS` expectation under the same mutation.

**Mutation 2 — is the rename pinned?** I put `strikeWithStick` back into `COMBAT_KINDS` in the test file, ran the test, and restored the file with `git checkout`. Exit 0, 79 pass, 0 fail. The rename is not pinned by any assertion (see concern 1).

Tests that fail on the base: none, so there was no failing test to attribute to the slice.

Checks not run, with the reason: the full `npm test` (the handoff keeps it for the cycle's run or CI); the foundation check and the instructions check (the handoff names the focused checks only, and the slice changes no foundation or instruction file).

## Own-work check (section 3)

- **Requirement:** the Goal — the test names the strike's new kind among the combat kinds where it named `strikeWithStick`; the goals that stay (`STAYS`) also hold the strike, the kick and the dodge (the plan review's addition, as the coordinator confirmed); the test passes.
- **Check:** grep for `strikeWithStick` in the test file (no hit expected after commit 1), the test file run, and Mutation 1 (the new assertions must fail when the default branch changes).
- **Showed:** no `strikeWithStick` hit after commit 1; 79 of 79 pass after commit 2; Mutation 1 fails the new test at `strike`.

## Behaviour and walkthrough

This slice changes the test file only; no behaviour a user sees changes. `walkthrough.md` and `ui_check.md` do not apply, and no walk was made.

## Choices and concerns

1. **The rename is not pinned by any assertion.** Mutation 2 shows this: with `strikeWithStick` back in `COMBAT_KINDS`, all 79 tests pass. The badge test (lines 344–368) excludes `COMBAT_KINDS` from the loop over `ACTIONS` and checks each remaining kind's badge against that kind's own icon. With `strike` in the loop, `doing({ kind: "strike" })` takes the same `ACTIONS.strike.icon`, so the check passes either way. The change therefore keeps the list's name in line with the current kind; no test breaks without it. Nothing in this slice pins the rename, and I did not add an assertion for it: the Goal asks only that the kind be named.

2. **The added assertions cover the goal, not the badge.** The new test asserts only the goal result of the three kinds. Under the mutation in Mutation 1, the first failure is `strike`, and `kick` and `dodge` were not reached in that run. Their goal results are pinned by the same `STAYS` expectation, but a mutation that changes only `kick` or only `dodge` would be caught by the assertion for that kind, which I did not run on its own.

3. **Nothing else is changed to fit the plan.** The Goal's rationale sentence now holds: the goals that stay hold the strike, the kick and the dodge, and the tests pass.

## Unread material

- `.runs/task-cycles/kamien-i-tluk/task-frozen.md` line 33: read.
- `guidelines/coding.md`: read whole (lines 1–417).
- `guidelines/testing.md`: read whole (lines 1–510, in four reads).
- `guidelines/styleguide-browser-view.md`: read whole (lines 1–2119, in nine reads).
- `foundations/part_map.md` lines 3–32 (`browser-view`): read.
- `tests/view/scene-picture.test.mjs`: read lines 1–1259 whole and lines 1260–1775 only through a grep for `strikeWithStick|COMBAT_KINDS|STAYS|"kick"|"dodge"|strike`. The unread lines 1260–1775 hold the later scene tests (the moments, the tint, the frost, the drawing of the creatures). Their grep hits were one `"kick"` line (line 1272), which I did not read; I did not check what it asserts.
- `src/browser/sim/data/actions.ts`: grepped for `strike` in `src/browser/sim/data`, and read lines 205–222 for the `strike` and `kick` entries and the `dodge` label at line 233.
- Slices 1 and 8 (`64c0c8fa`, `22c41642`): `64c0c8fa` read by its diff to `scene-picture.ts`; `22c41642` read by its stat only; it touches three other view tests and not this file.

## Searches not found or unclear

- A `dodge` goal assertion before the slice: searched for `dodge` in the test file; the only hit was `COMBAT_KINDS`. Not found. Added in commit 2.
- A `strike` goal assertion before the slice: searched for `strike`; the only hit was `COMBAT_KINDS`. Not found. Added in commit 2.
- A `kick` goal assertion before the slice: the only hits were the bending test (line 585) and line 1272, which I did not read. Not found as a goal assertion; the new test adds one.
- A pin of the rename: searched for an assertion that depends on the `COMBAT_KINDS` name; none found (Mutation 2).

## Working copies

- `.runs/executor-10/` holds the test logs listed above (`base-test.log`, `after-test.log`, `added-test.log`, `mutation-default.log`, `mutation-combat.log`, `final-test.log`). They are logs of the checks, not worktrees or checkouts, so they are kept and nothing needs removing.
- The two mutations were made in the worktree's own files and restored with `git checkout` from the commits; the worktree is clean (`git status` shows nothing).
- No worktree, clone or script was made.
