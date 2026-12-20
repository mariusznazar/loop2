# Report — executor of Slice 12

**Status:** done

**Commit:** a987854b (on base af29f858)

## Files changed
- Deleted: tests/invariants/test_move_reach.py (-212), test_walk_target.py (-356), test_walk_feasibility.py (-447), test_exploring_reveal.py (-237).
- Added: tests/sim/move-reach.test.mjs (+198), walk-target.test.mjs (+380), walk-feasibility.test.mjs (+506), exploring-reveal.test.mjs (+213).
- stryker.config.json +4 (the four new files, in alphabetical places in tap.testFiles); foundations/part_map.md -4 (the four paths left the Files of `simulation`; a plain removal of four path lines, nothing else names them).

## What the new tests are
Same cases, controls, inputs and expected values as the Python ones, in-process on dist/browser/sim/game.js (no program written, no tree copy). The game is `withEdgeSolved(newKnowingGame())` of tests/sim/understanding-fixture.mjs (equal to the Python KNOWING_GAME_JS: forestEdge solved, full Understanding); programs are `programWithRules` of tests/sim/program-fixture.mjs (same ids as program_from_rules). The Python subTests became loops with the case in the assertion message. The `invariant:` line stands at every test that carried it (each Python test had one). The only `decision:` line was D-375 in move-reach's first test; it stays, since the test holds it (a break of neighbours in hex.ts fails it, see below). Python had no other decision lines. No decision was left held by nothing.

## Checks (command, exit)
- `npm test -- tests/sim/move-reach.test.mjs` 0 (2 tests)
- `npm test -- tests/sim/walk-target.test.mjs` 0 (2)
- `npm test -- tests/sim/walk-feasibility.test.mjs` 0 (3)
- `npm test -- tests/sim/exploring-reveal.test.mjs` 0 (3)
- `npm test -- tests/quality/test_mutation_test_selection.py` 0
- `npm test -- tests/quality/test_node_test_selection.py` 0
- `npm test -- tests/quality/test_quality_invariants.py` 0
- `python -B .the-way/elements/common/foundation_check.py` 0 ("0 errors"), run after `git add` of the new files
- StrykerJS on a working copy of stryker.config.json (tap.testFiles = the four new files; reports under .runs/executor-12/stryker/): `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/executor-12/stryker.config.json --mutate "src/browser/sim/program.ts:371-381"` exit 0, 13:20:49-13:21:07; initial test run passed ("Ran 4 tests in 7 seconds"), 9 mutants, 9 killed (move-reach 5, walk-target 4 listed; exploring/walk-feasibility covered 9). A first attempt with the sandbox directory under .runs/executor-12 failed at buildCommand (`../../node_modules` is relative to a sandbox directly under the root); the working copy keeps `tempDirName` `.stryker-tmp` and I removed it after the run.
- prettier --write and eslint on the four files: eslint exit 0.
- No check took over 15 minutes (the longest, quality invariants, 51 s).

## Invariant tests seen failing once (break in src, restored with `git checkout --`)
- `npm test -- tests/sim/move-reach.test.mjs` with `hexDistance(tile.at, at) === 1` -> `<= 2` in neighbours (src/browser/sim/hex.ts): exit 1, 2 of 2 fail. Passing: exit 0 above.
- walk-target and walk-feasibility with `tile.revealed &&` removed in walkTarget (src/browser/sim/program.ts:379): both exit 1 (2 of 2, 3 of 3 fail). Passing: exit 0 above.
- exploring-reveal with `&& !here.revealed` removed (program.ts:597): exit 1, 3 of 3 fail. Passing: exit 0 above.
I did not read each failure message, so that the failures are for the expected reason rests on the breaks being in the code each test describes; the failures came on assertion runs, not on a missing module.

## Own-work check (WAY-164)
Requirement most likely unmet: "each checking the same" (the Node version drops a case or loosens a control). Check: the breaks above in the code each sentence names, plus the controls ported one for one (counts above 100/5/30, four directions, every ZERO case per resource, each made-up record). All fail on the broken code and pass on the real code; Stryker killed all 9 mutants of walkTarget. Not checked: that the Node tests flag every made-up record exactly as the Python did on identical runs (the Python could not be run side by side after deletion; I ported by reading).

## Other places that state what changed
Searched `test_move_reach|test_walk_target|test_walk_feasibility|test_exploring_reveal` and the invariant names over files git lists, outside .the-way. Found: foundations/part_map.md (changed), tests/invariants/test_walk_target.py (deleted; it named `test_walk_feasibility.py` in its docstring). The invariant names in foundations/invariants.md, foundations/decisions.md (D-25/D-26 Verification lines) and tests/invariants/test_program_rule_pick.py name invariants, not files, and stay true. Nothing else changed, nothing only named.
Repeats: the small `drive` helper (build a game, create Ala, set program, send, advance minutes, JSON-copy `state.run`, assert minutes) repeats across the four new files and the three map-run files of Slice 11, each variant differing (walk-target and walk-feasibility alternate programs; walk-feasibility has `setStock`). A shared module would be a new file outside this slice's *Change*; named here, not merged. Also repeated across files: `key`, `holdsSome`, `isGoing`, `tileAt`, NEIGHBOUR_OFFSETS (walk-target, walk-feasibility, move-reach), mirroring the Python's per-file copies.

## Walk of behaviour
Alters no behaviour a user sees: it moves tests only, no product code changed.

## Reaches beyond the dispatch
`.the-way/elements/part-map/skill/write.md` (read, to see what a removal of paths needs: nothing more). `foundations/decisions.md` D-375 Verification line only by grep to confirm it lists tests of wandering that remain.

## Working copies
.runs/executor-12/ (Stryker working copy and reports) removed; .stryker-tmp removed.

## Unread material
`foundations/decisions.md` D-83, D-94, D-77, D-82 and `foundations/invariants.md` entries for mutation-test-selection were not opened whole (the handoff's ranges; I read the invariant entries of the four invariants, guidelines/testing.md and coding.md whole, and the .the-way task-cycle slice.md in part: the output was truncated and I read its first section, "Read" and "A failing test", only). `.runs/task-cycles/.../task.md` not opened (handoff copies the relevant row).

## Searches not found or unclear
none

## Problems observed
The Bash PreToolUse hook blocked the first call of scripts and of git commit until the rule files were read; no effect on the work.
