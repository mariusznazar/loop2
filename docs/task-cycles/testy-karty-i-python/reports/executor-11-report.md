# Report — executor of Slice 11

**Status:** done

## Commits
- af29f858 — the three tests moved (base 8b396fc7).

## Files changed
- removed: `tests/invariants/test_map_run_layout.py` (-295), `tests/invariants/test_map_run_tiles.py` (-510), `tests/invariants/test_map_run_repeatability.py` (-292)
- added: `tests/sim/map-run-layout.test.mjs` (3 tests), `tests/sim/map-run-tiles.test.mjs` (6 tests), `tests/sim/map-run-repeatability.test.mjs` (3 tests); each carries `// invariant:` at the same tests as the Python file did (layout 3, tiles 6, repeatability 3)
- `stryker.config.json` (+3: the three new files in `tap.testFiles`)
- `foundations/part_map.md` (-3: the three paths leave *Files* of `simulation`; `tests/sim/**` already claims the new files; the binding sentence is unchanged, so the step of `update-part-map` was removing the three lines)

## Checks (command, exit code)
- `npm test -- tests/sim/map-run-layout.test.mjs` 0; `... map-run-tiles.test.mjs` 0; `... map-run-repeatability.test.mjs` 0
- `npm test -- tests/quality/test_mutation_test_selection.py` 0
- `npm test -- tests/quality/test_node_test_selection.py` 0
- `python -B .the-way/elements/common/foundation_check.py` 0 ("0 errors")
- `npm test -- tests/quality/test_quality_invariants.py` 0 (8 tests, 42 s; ESLint, Prettier, Ruff included)
- StrykerJS: `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/executor-11/stryker.config.json --mutate "src/browser/sim/layout.ts:1-60"`, copy of the config with `tap.testFiles` = the three new files, reports in `.runs/executor-11/stryker/`: exit 0; initial test run succeeded (3 tests in 4 s); 28 killed, 2 timeout, 10 survived of 40 mutants, ran in 61 s. The three new files all ran in the sandbox. Survivors not classified (not asked of an executor).
- Not run: the full gate (by rule). No failing test of the slice, so no measure on the base.

## Invariant tests seen failing (WAY-… method of section 2)
Break, in the built `dist/browser/sim/layout.js` (ignored output, restored byte for byte, `cmp` equal):
- `draw() < resource.density` -> `Math.random() < resource.density`: layout 3 of 3 tests fail (exit 1), repeatability 2 of 3 fail (exit 1), tiles: the SINGLE_TILE_TIMES control fails (exit 1).
- `tile.stock[...] = resource.stock` -> `resource.stock + 1`: tiles 4 of 6 fail (exit 1).
Passing runs: the commands above (exit 0).

## Own-work check (WAY-164)
Requirement most likely not met: "the same cases and controls, same inputs and expected values" — a case or control dropped in the translation. Check: counted by hand against the Python files: layout 3 pairs x 5 times x 2 ways + the control; tiles 15 real times x 3 starts per 29 maps (the test asserts 45 starts per map), 3 single-tile times, tripwire + its control, comparison control; repeatability 3 tests, STEPS identical. Then the mutations above show each file fails when the behaviour breaks. All 29 maps of MAP_RESOURCES were transcribed by script from the Python file (29 = 29) and compared by count.

## Choices
- Repeatability "two separate Node processes" became two simulations one after the other in one process (the second run drives a fresh new game). Rejected: spawning a child process, which needs a program as text or file (the slice forbids a program written to a file) and makes a unit test an integration test. Cost if wrong: a defect that appears only across processes (nothing in JS that I know of) goes unseen; process-wide randomness and the clock are still seen, and module state kept between runs would show too. The header says "Does NOT cover ... two separate processes".
- `newKnowingGame()` of `tests/sim/understanding-fixture.mjs` does not solve Skraj lasu, the Python one did; layout and repeatability use `withEdgeSolved(newKnowingGame())`, tiles sets `solvedMaps` itself, as before.
- The Python comparison `value not in (0, stock)` plus `isinstance bool` became `value !== 0 && value !== stock`, which flags a boolean the same way.
- `SINGLE_TILE_TIMES` is an array of pairs (an object would reorder numeric keys).
- Whole-state failure messages kept (cut to 2000 characters); the in-test `starts()` is computed once per file.
- No helper needed to join `program-fixture.mjs` / `understanding-fixture.mjs`: the three files share nothing beyond what those already give (`programWithRules`, `newKnowingGame`, `withEdgeSolved`).
- `decision:` lines: only one existed (D-398 on the control of the tiles test, "Its resources are sticks, with density 1, a stock of 12 per tile"); it stays because the control fails if the density of Skraj lasu drops below 1 or its stock changes (every tile must hold each resource with its stock). Nothing removed, nothing left unheld.

## Walk
The change alters no behaviour a user sees: it moves tests only.

## Reach beyond the dispatch
none (read the-way's `part-map` skill files `decide_entry.md` and `write.md` as the skill names them).

## Working copies
`.runs/executor-11/` holds the config copy, the Stryker reports, logs, `layout.js.bak`, parts of the file build (`head.txt`, `tail.txt`, `mr.txt`); it is under ignored `.runs/` in the task's worktree and stays for the cycle to clear (.runs\executor-11). `.stryker-tmp` removed. The built `dist/` was restored after the mutations.

## Other places that state what changed
Searched `git ls-files -- ':!.the-way' | xargs -0 rg -U` for `test_map_run`, `map_run_(layout|tiles|repeatability)` and `map-run-(layout|tiles|repeatability).test`: only the new entries in `stryker.config.json:77-79` and the message string in `tests/sim/map-run-tiles.test.mjs:331` itself. The invariants `map-run-layout`, `map-run-tiles`, `map-run-repeatability` in `foundations/invariants.md` and D-22 / D-24 verification lines name the invariants, not the files, so they stay. `tests/invariants/program_fixture.py` stays (other Python tests use `KNOWING_GAME_JS`). The sentence of `guidelines/testing.md` "Test files in the gate" holds no list of these files.
Code taken over: none merged (no repeated code beyond what the fixtures give).

## Unread material
`foundations/decisions.md` D-94 / D-77 / D-82 / D-83 and `foundations/invariants.md` entries were not read whole again beyond the sections the handoff names; I read D-398 and the three invariants' sentences. `.runs/.../task.md` ranges were not opened (the handoff says the section is copied). `tests/quality/test_mutation_test_selection.py` read in its first 60 lines (the whole file).

## Searches not found or unclear
none

## Problems observed
- When a tiles test fails on a changed stock, the failure message of the first test lists every violation and took 24 s to print; a long output only, not a defect of the slice.
