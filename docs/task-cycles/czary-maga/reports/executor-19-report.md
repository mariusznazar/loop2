# Executor report — slice 19 of `czary-maga` — two reference programs cast the spells

**Status:** done

**Worktree:** `the task's worktree` (branch `task/czary-maga`), base `d8ebcb724677ddf580204d7dbaafc41130b4cbf8`.

**Commits:**
- `5287a987` — `test: :white_check_mark: two reference programs cast the spells on the deeper forest map ...` (both files, programs, and the three new agreement tests with their preconditions)
- `59f1e1da` — `test: :white_check_mark: the precondition of the two spell programs checks that the program check accepts each of them` (one assertion added to the precondition test)

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 58 | 0 |
| `tests/balance/agreement.test.mjs` | 68 | 0 |

Total: 2 files, 126 lines added, 0 removed. No file under `balance/`, no product code (`src/`), no foundation file changed.

What was made:
- `tests/sim/reference-programs.mjs`: notation constants `wrap` and `spark` (`{ kind: "wrap" }`, `{ kind: "spark" }`), helpers `withWrapWhenCold` and `withSparkInCombat`, and two programs written once with the thresholds named below: `forestSettledWrap` (the settling program, which keeps its camp, plus a group "Otul" after "Jedzenie": below 36 °C, `[always, wrap]`; nothing taken from the chest, bring all) and `forestDeepSparkBest` (the settling program of `forestDeepBest` with `[always, spark]` prepended to its group "Walka"; take 8 sticks and 7 berries as `forestDeepBest`). Both appended at the end of `REFERENCE_PROGRAMS` (they are numbers P27 and P28 in the `programs` listing).
- `tests/balance/agreement.test.mjs`: imports `checkProgram` from the built `dist/browser/sim/programs.js`; a precondition test (seeds 1–10) that both programs pass `checkProgram`, that some seed casts Otulina (the instrument's `minutesBy.wrap > 0`), and that some seed casts Iskra (helper `sparkTurns`, counting `spark` exchanges in the combat record, as `pressureTurns` does); and two invariant tests `instrument-game-agreement` on `forestDeep` (7 °C) with `agrees()`, 40 seeds each, `minutes.size > 1`.

## Checks (command and exit code)

- `npm run build` — exit 0 (before the edits; the build output is the worktree's ignored `dist/`).
- Test first, invariant test seen failing: `node scripts/test-node-file.mjs tests/balance/agreement.test.mjs` with the two programs as empty stubs (`program({ groups: [{ name: "Program", rules: [] }] })`) — exit 1: the precondition "some seed cast Otulina" failed with `AssertionError`. The invariant tests themselves passed with the stubs (equal results are trivially equal there); the stubs were then replaced by the real programs in the same working tree.
- Second failing run, with the real Otul program and the first Iskra precondition — exit 1: "some seed cast Iskra". Cause: that precondition counted `minutesBy.spark`, which is 0 because the engine counts a combat minute under its combat kind (`balance/engine.mjs` `countMinute`), not under the action. The precondition was changed to count `spark` exchanges in the combat record (the `pressureTurns` pattern). The expected value (`> 0`) was not changed.
- `node scripts/test-node-file.mjs tests/balance/agreement.test.mjs` — exit 0, 18 tests, 18 pass (after commit 1), and exit 0, 18 pass again after commit 2 (the added `checkProgram` assertion).
- `node scripts/test-node-file.mjs tests/balance/progression.test.mjs` — exit 0, 22 of 22 pass.
- `node scripts/test-node-file.mjs tests/balance/cli.test.mjs` — exit 0, 28 of 28 pass.
- `node scripts/test-node-file.mjs tests/sim/acceptance.test.mjs` — exit 0, 5 of 5 pass.
- `npm run --silent balance -- programs` — exit 0; the listing prints `P27` with its second rule "Zawsze → Otul" right after the first group, and `P28 forestDeepSparkBest` with group "Walka": "Zawsze → Iskra", "Zawsze → Uderz — Patyk", "Zawsze → Kopnij". The P27 group's condition line was cut off in my view of the output, so the printed condition of "Otul" is not confirmed by the listing.
- Extra, focused, not in the slice's Checks: `node node_modules/prettier/bin/prettier.cjs --check` on both files — exit 0; `node node_modules/eslint/bin/eslint.js` on both files — exit 0; `node tests/quality/eslint-size-rules.mjs` (the size rule of D-425 over the repository, the run the test reads) — exit 0, "0 functions and files over a threshold in 422 files".

Not run: `npm test` (not run by this slice, per the handoff); `python -B .the-way/elements/common/foundation_check.py` (not in this slice's Checks; the slice writes no foundation entry); the other suites of `tests/sim/` (the simulation's code and data are unchanged).

## Own-work check

- The requirement I judge weakest: that each new program is accepted by the program check and that each ends its map runs alike in the game and in the instrument, with the spell really cast on the map that is measured. The first two are the ones the cycle needs ("both pass the program check").
- Check made: the precondition test asserts `checkProgram` does not throw for `forestSettledWrap` and `forestDeepSparkBest`, that some seed among 1–10 casts Otulina on `forestDeep` (instrument), and that some seed among 1–10 casts Iskra on `forestDeep` (game-stepped map run, combat record). Then the 40-seed agreement tests compare the game and the instrument field by field.
- What it showed: all pass (exit 0, 18 of 18). The weak point is that "some seed of ten" shows the spell fires, not how often; the agreement compares 40 seeds per program, and the measurement of the programs is slice 20's, which I did not look at.

## Walkthrough

No walkthrough: this slice alters no behaviour a user sees in the running product. It changes a test file and the reference programs that the tests and the balance instrument run; no screen, answer of an API or command output of the game is changed. For the same reason I did not read `ui_check.md` or `walkthrough.md`.

## Choices (with the way rejected and its cost if wrong)

1. **Otul rule as its own group "Otul" after "Jedzenie", condition `temperatureBelow(36)`, rule `[always, wrap]`.** Rejected: the rule inside "Zimno" after `lightFire` (the fire would be lit first and the spell would wait for the next minute); cost if wrong: the spell is cast a minute later in cold minutes; small.
2. **Threshold 36 °C** for Otul, the cold threshold of the roaming program's "Zimno" group. Not chosen from any measurement; the programs' measurements are slice 20's. Cost if wrong: a threshold that is "reasonable" but not tuned; the cycle's later measurement may show it.
3. **Iskra as the first rule of the existing group "Walka"** of `forestDeepBest`'s program (via `withSparkInCombat`), so that the other rules are those of the existing program. Rejected: a separate group before "Walka" (same effect, one more group); cost if wrong: none for behaviour.
4. **Take list of the Iskra program = that of `forestDeepBest`** (8 sticks, 7 berries). Rejected: no take (would change the program's stock, not its rules); cost if wrong: the program's stock differs from the spec's "other rules" reading.
5. **Map for both: `forestDeep` (7 °C)**, the map of the existing fighting program's agreement test. Rejected: `forestPack` and `forestRavine` (also 7 °C); cost if wrong: none for the invariant, which holds on any map.
6. **Identifiers `forestSettledWrap` and `forestDeepSparkBest`.** The table names programs by label (D-428), so the identifiers are not printed.
7. **Precondition counts spark exchanges in the combat record**, not `minutesBy.spark` (see Checks). Cost: the helper repeats the `pressureTurns` loop.
8. **Added the `checkProgram` assertion** (commit 2), which the handoff did not name. Reason: `readyGame` in `agreement.test.mjs` takes `.state` of `setProgram(...)` and does not check whether the program was accepted; I did not verify what `setProgram` returns on a refusal (`src/browser/sim/game.ts:458-464` calls `checkProgram` inside it). Cost of the choice: a few lines; the assertion covers these two programs only.

## Reaches beyond the handoff

- Read the user's `.ai/rules/git.md` (a hook refused my first `git commit` call and printed it; I re-ran the same command with the same content). The commit is by path, English message, repository form.
- Read `.the-way` pin: `git -C .the-way rev-parse HEAD` = `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`, which is the gitlink recorded for `.the-way`.
- Read `plan.md` lines 1–200 for context; the slice 19 section itself was taken from the handoff, which carries it word for word.

## Working copies

None made. The worktree's `dist/` (built by `npm run build`) and the `node_modules` junction are the product's ignored build output, not copies. The check logs I wrote under `.runs/executor-19/` were removed, with the directory.

## Unread material

- `foundations/part_map.md:128-139` (balance-tools) — not read.
- `.runs/task-cycles/czary-maga/task.md` lines 40, 102–106 and 153 — not opened; I used the handoff's verbatim copies of them.
- `.runs/task-cycles/czary-maga/spec.md` — not read (not named for this slice).
- `.runs/task-cycles/czary-maga/plan.md` lines 201–329 — not read (slice 19's section is in the handoff).
- `guidelines/coding-*.md` (kind files) — not read; the slice changes test data and a test, which the handoff names no kind file for.
- `tests/sim/understanding-fixture.mjs` and `balance/cli.mjs` — read in part (the fixture's beginning; the `programs` and `check-map` code paths).
- `ui_check.md` and `walkthrough.md` — not read (see Walkthrough).
- Read whole: `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`, `guidelines/coding.md`, `guidelines/testing.md`, `tests/sim/reference-programs.mjs`, `tests/balance/agreement.test.mjs`, `foundations/decisions.md:12899-12930` (D-427 and D-428), `foundations/invariants.md:1438-1447` (instrument-game-agreement).

## Searches not found or unclear

- No test asserts directly that each entry of `REFERENCE_PROGRAMS` passes `checkProgram`; the existing reference-program tests do not run the check. Only the two new programs are covered, by the assertion of commit 2.
- Unclear: what `setProgram` returns when `checkProgram` refuses a program (see Choice 8); not verified.

## Problems as observed

- `readyGame` in `tests/balance/agreement.test.mjs` does not check that `setProgram` accepted the program. A refused program would leave the game on its previous program while the instrument runs the given one; the agreement would then show as a difference, probably, but the cause would be unclear. Observed by reading, not reproduced. Not changed (outside this slice's Change and a fix of it would touch every case).
- The first Iskra precondition I wrote measured the wrong thing (minute kinds, not exchanges). Corrected in the same slice before commit 1; expected value unchanged.
- No measurement of the programs was looked at; no change to `balance/`.
