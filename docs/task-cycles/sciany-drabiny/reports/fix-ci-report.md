# Report — the fix of the red CI run (task cycle `sciany-drabiny`)

**Status:** done

**Commit:** `77a91d36` on `task/sciany-drabiny` (parent `eda8663e`), no push. Message: `test: :white_check_mark: the made-up character of the backpack's line in the body-row tests holds the empty gear of the data, so its cap reads the back of none (D-64, D-456), and the overlay test plays seed 2 of Las, which the density of 0.35 of its berries leaves solved, in place of seed 1, which dies of cold`.

**Files changed:**
- `tests/view/body-row.test.mjs`: +3 −1 (import of `newGear`, the line `gear: newGear(),` in the made-up character, its docstring says the gear).
- `tests/balance/overlay.test.mjs`: +3 −3 (`seed: 1` becomes `seed: 2` at lines 63, 72 and 80 of the one test).

No product code changed. No expectation weakened: the three body-row cases keep their texts („Plecak 0/15”, „Plecak 7/15: patyk 5, jagoda 2”, „Plecak 2/20: mech 2”); the overlay case keeps `solved`, `death`, `cold`, `chilled.minute < baseline.minute` and the deep-equal after the restore.

## The four tests

### 1–3. `tests/view/body-row.test.mjs:43`, `:47`, `:59` — fixed

- **Cause (verified):** the helper `character()` of the file (line 36) built a character with `id`, `at`, `traits` and `backpack` and no `gear`. `backpackCap` (`src/browser/sim/character.ts:34`) reads `character.gear.back` since Slice 6 (the item worn on „Plecy” raises the cap, D-64, D-456), and `backpackText` (`src/browser/view/body-row.ts:328`) calls it. Evidence: before the fix, `npm test -- tests/view/body-row.test.mjs` ran 28 tests, 25 passed, 3 failed with `TypeError: Cannot read properties of undefined (reading 'back')` at `character.js:21:33` from `body-row.js:221:65`, test lines 44, 50 and 61 — the CI's words. The same fix stands in the log as `e546a9a9` for `tests/view/hand-piece-words.test.mjs`.
- **Fix:** the made-up character holds `gear: newGear()`, the empty gear of the data (every slot of the data holding none), as `e546a9a9` did. The expected values are the literals of the cases, untouched.
- **Check:** `npm test -- tests/view/body-row.test.mjs`, exit 0, 28 tests, 28 passed, 0 failed (after the commit, too).

### 4. `tests/balance/overlay.test.mjs:62` — fixed

- **Cause (verified):** the test took the game's own run of `forestBest` on Las by `seed: 1` as its `solved` baseline. Slice 17 (`b61fa346`) lowered the berries of `forest` from density 0.5 to 0.35, which changed the layout of seed 1: the run now dies of cold at game minute 283. Evidence: (a) before the fix `npm test -- tests/balance/overlay.test.mjs` exited 1 with `'death' !== 'solved'` at line 64 (`reports/fix-ci-probes/overlay-before.log`); (b) probe `probe-density.mjs`: seed 1 with an overlay that puts the berries of `forest` back at 0.5 gives `solved` at minute 790, and the data now hold 0.35 (`probe-density.txt`); (c) probe `probe-seeds.mjs`: of seeds 1 to 20 on `forest` with `forestBest` now, 9 die of cold (1, 6, 7, 10, 11, 12, 19, 20) and the rest are solved — seed 1 is one of the dying (`probe-seeds.txt`). The commit message of `b61fa346` says „the tests that held … a seed whose layout it changed name … another seed”, and this one was missed.
- **Fix:** the three runs of the test use seed 2, the first seed of the probe that is solved and whose run chilled at −20 °C dies of cold: `probe-chilled.mjs` gives, for seed 2, baseline `solved` at minute 796, chilled `death` by `cold` at minute 303, and the run after the restore deep-equal to the baseline (`probe-chilled.txt`). Seed 9 is solved at the chilled air too, so a seed is not free to choose; seeds 2, 3, 4 and 5 hold the test's three claims.
- **Check:** `npm test -- tests/balance/overlay.test.mjs`, exit 0, 6 tests, 6 passed, 0 failed (after the commit, too).

## Checks (command and exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/view/body-row.test.mjs` (before the fix) | 0 by the shell pipe I used, the output showed 3 failed; the CI's TypeError reproduced |
| `npm test -- tests/balance/overlay.test.mjs` (before the fix) | 1 |
| `npm test -- tests/view/body-row.test.mjs` (after) | 0 (28 of 28) |
| `npm test -- tests/balance/overlay.test.mjs` (after) | 0 (6 of 6) |
| `npx prettier --check` and `npx eslint` on the two files | 0 and 0 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (`0 errors`) |
| each of the 213 files below, `npm test -- <file>` | 0 each |

The first body-row run's exit shown as 0 came from `tail` at the end of my pipe; the failing counts in its output are the evidence, not that code. No full run of the gate (`npm test` with no file) was made; the one command's other checks (`check_instructions.py`, CI) were not run.

## The search for the same causes

Method: from the tests, two sets by reading the files' text with `grep`, then each found file run by itself with `npm test -- <file>`, one after the other (a loop of single-file runs, `reports/fix-ci-probes/run-each.sh`; the lists are `files-run-first.txt` and `files-run-second.txt`; the results with exit code and seconds are `each-results-first.txt` and `each-results.txt`):

1. **181 files** that the first set names: those with a hand-made `backpack:` or `backpack =` (57 files: the cause of the three body-row tests) or with the words `forest`, `forest[A-Z]…`, `wasteland`, `runOnce`, `sweep(`, `newMapRun` or `seed` in `tests/` and `balance/` among `*.test.mjs` (180 files; Las is `forest`, `forestEdge`, `forestDeep…` and so on, Pustkowie is `wasteland` and `wastelandDen`). All 181 exited 0. Among them `tests/view/body-row-cells.test.mjs`, `tests/view/hand-piece-words.test.mjs`, `tests/view/scene.test.mjs`, `tests/view/scene-picture.test.mjs`, `tests/view/tile-list.test.mjs`, `tests/view/chronicle.test.mjs`, `tests/view/chronicle-loot.test.mjs`, `tests/view/terrain-picture.test.mjs`, `tests/sim/trip.test.mjs`, `tests/sim/traits.test.mjs`, `tests/sim/judging.test.mjs`, `tests/balance/agreement.test.mjs`, `tests/balance/check-map.test.mjs`, `tests/balance/cli.test.mjs`, `tests/balance/engine.test.mjs`, `tests/balance/progression-character.test.mjs` — each of them passed, so none builds a character with no `gear` that `backpackCap` reads, and none plays a Las or Pustkowie run by a seed or a moment that Slice 17 changed. (Which of the 181 files fall in which set is not separated; the union was run.)
2. **32 more files**, the rest of `tests/*/*.test.mjs` that the two patterns did not match, less `tests/view/memory-limit.test.mjs` and `tests/view/page-document.test.mjs` (they start child processes and are an integration of the guard of memory, not of the game's run) and the files of the account, mail, password and startup parts directly under `tests/` (they do not build a character or a map run). They were run in case a hand-made character or run stood in a file under another name (for example `tests/sim/tree-entry.test.mjs`, `tests/view/trip-plan.test.mjs`, `tests/view/gear-lines.test.mjs`, `tests/view/chest-pieces.test.mjs`, `tests/view/character-gear-pieces.test.mjs`). All 32 exited 0.
3. **Python tests** (`tests/invariants/test_program_rule_pick.py`, `tests/invariants/test_simulation_randomness.py`, `tests/invariants/test_simulation_inputs.py`) hold a `backpack:` or `backpackCap` word: not run by me; they run the simulation through the built game, and the CI had no failure there (the four of the findings are the only failures of 4391). I name that as not run, not as a finding.

No other file failed, so no other file was changed.

## Own-work check

The requirement most likely not met: „no expectation is weakened”. Check: `git diff HEAD~1` shows only `import`, `gear: newGear(),`, the docstring and three `seed: 1` → `seed: 2` in the test; the assertions of both files are as they were. The mutations I held in my head: (1) the cap of the made-up character reading a worn „Plecy” — the case `the cap is the character's carrying capacity` with `newGear()` holds `back` as none, so it still checks the cap is the carrying capacity alone (20, in the case with 20); a gear with a hide carrier is the business of `tests/sim/traits.test.mjs`, not changed; (2) the overlay changing no number — the chilled run would equal the baseline, and `chilled.outcome === "death"` and `cause === "cold"` would fail. Both stand.

## Other places that state what changed

Searched the repository (not `.the-way`) for the words that name what I changed: `seed: 1` with `forestBest` and `solved` (the baseline of the overlay test), `overlay.test` and the title of the test „a changed number of a map reaches the map runs of the engine”, and the helper `character(` of `body-row.test.mjs` with `carryingCapacity`. Found: the test's title and the name `overlay.test` stand only in `tests/balance/overlay.test.mjs` (a `grep -rI` of the repository without `node_modules`, `dist`, `.runs`, `.git` and `.the-way`), and no line of `guidelines/`, `foundations/` or `.claude/` that holds „seed 1” names Las or forest. Seed 1 stands in two other cases of the same file (lines 243 and 282, on `forestDeep` with a splint program, not a baseline of Las; they passed). No other place states „seed 1 of Las is solved” or „a character with no gear”. Changed: only the docstring of `character()` in `tests/view/body-row.test.mjs`, which states what the helper builds. Named, not changed: none.

## Defects left uncorrected

none (no file other than the two failed).

Observation, not a defect of a file: with the density of 0.35, `forestBest` dies of cold on 9 of 20 seeds of Las (probe). That is the balance of Slice 17 (its intent is „each map harder than the map that opens it”), and `tests/balance/check-map.test.mjs` and `agreement.test.mjs` passed; I leave the judgment of that rate to the review of the balance, not to this fix.

## Unread material

- `.runs/orchestrator/ci-failed.log`: not read; the findings file holds the four failures with the log's words and I reproduced each by running the test.
- `guidelines/coding.md`: not read; the change is a test only and `guidelines/testing.md` (read whole, in three parts) is the guideline the handoff's `AGENTS.md` names for tests. A reach I made: I read `guidelines/testing.md` whole (the task named no guideline file) because `AGENTS.md` requires it before changing a test.
- `.the-way/task-cycle/change/SKILL.md` and `fix.md`: read whole.
- The task, the spec and the decisions D-64 and D-456: not read; the fix needs only the code's `backpackCap` and the earlier commits `e546a9a9` and `b61fa346`, both read in their diffs.

## Searches not found or unclear

none.

## Working copies

All stood in `.runs/fix-ci/` of the worktree (probe scripts, logs, the list files, `run-each.sh`, the logs of the single-file runs): removed with `rm -rf` of the full path. Kept in `.runs/task-cycles/sciany-drabiny/reports/fix-ci-probes/`: the three probe scripts (`probe-seeds.mjs`, `probe-chilled.mjs`, `probe-density.mjs`, which ran from `.runs/fix-ci/` with relative imports `../../balance/…`, `../../tests/…` and `../../dist/…`, so from the new place they need `../../../../../` in front), their outputs, `overlay-before.log`, the lists of the files run and the results of the single-file runs, and `run-each.sh`. No worktree, clone or screenshot was made; nothing stands in the system's temporary directory or the session's scratch directory by my hand. No remainder.
