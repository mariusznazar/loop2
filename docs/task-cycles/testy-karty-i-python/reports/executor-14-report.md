# Report — executor of Slice 14

**Status:** done

## Commits and files

- d6805161 — test: :recycle: move the 3 Python tests of editing programs ... (on base f3c9c60e)
- Removed: tests/invariants/test_saved_program_edit.py (-285), test_streak_program_change.py (-309), test_copy_save.py (-269)
- Added: tests/sim/saved-program-edit.test.mjs (+225), tests/sim/streak-program-change.test.mjs (+254), tests/sim/copy-save.test.mjs (+226)
- Changed: tests/sim/program-fixture.mjs (+53: fewerSticksThan, editedProgram and the seven edits addRule, deleteFirstRule, swapFirstTwoRules, changeFirstRuleCondition, changeSecondRuleAction, renameFirstGroup, changeFirstGroupCondition, shared by all three tests), stryker.config.json (+3 in tap.testFiles), foundations/part_map.md (-3, the three Python paths leave Files of `simulation`).

## What moved

Same cases, controls, inputs and expected values as the Python files; the `invariant:` lines are at the same tests. They import dist/browser/sim/game.js and programs.js, use `newKnowingGame` and `withEdgeSolved` of understanding-fixture.mjs. Python `subTest` loops became loops with a message naming the case.

`decision:` lines: the only one in the three Python files, D-131 at "control: an edit that hands back the same program leaves the streak" of streak-program-change, stays: breaking the code so that an unchanged program zeroes the streak fails that test, so it holds the sentence. The preconditions carried none. No decision was left held by nothing.

## Checks (command, exit code)

- `npm test -- tests/sim/saved-program-edit.test.mjs` 0 (4 tests)
- `npm test -- tests/sim/streak-program-change.test.mjs` 0 (5 tests)
- `npm test -- tests/sim/copy-save.test.mjs` 0 (5 tests)
- `npm test -- tests/quality/test_mutation_test_selection.py` 0
- `npm test -- tests/quality/test_node_test_selection.py` 0
- `npm test -- tests/quality/test_quality_invariants.py` 0
- `python -B .the-way/elements/common/foundation_check.py` 0 (0 errors)
- StrykerJS on a working copy `.runs/executor-14/stryker.config.json` (tap.testFiles = the three new files; reports in `.runs/executor-14/`), `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/executor-14/stryker.config.json --mutate "src/browser/sim/programs.ts:405-440"` 0: initial test run passed, so the new files run in the sandbox; 15 killed, 11 survived (mutants of the text of the `streakLost` event and of the shape of the event list, which none of the three sentences states; the Python tests did not check them either).
- Prettier applied to the new files and fixture. Full gate not run (as the handoff says).
- Failing run first for the invariants' tests: not seen separately (code already has the behaviour); the Stryker run of this slice kills mutants of the streak reset by these tests, standing for the break.

## Own-work check (WAY-164)

Requirement most likely unmet: the moved tests check the same as the Python ones, not less. Check: Stryker on programs.ts:405-440 with only the three new files; the mutants that reset the streak/zeroed state were killed by them (e.g. mutants at 419-436), the survivors are only event text/shape. Showed: the tests have teeth on the behaviour they hold.

## Other places that state what changed

Searched the repository (files git lists) for `saved-program-edit`, `streak-program-change`, `copy-save`, `test_copy_save`, `test_saved_program_edit`, `test_streak_program` and `program_fixture`. Found: foundations/part_map.md (changed); foundations/decisions.md and invariants.md name the invariants, not the paths (no change); tests/sim/copy-actions.test.mjs, loop.test.mjs, tests/view/chronicle.test.mjs, page-programs.test.mjs mention the invariant names only (no change). `tests/invariants/program_fixture.py` stays: nine other Python tests use it. Code taken over: the Python helpers `edited`, the seven edit functions and `fewer_sticks_than` are now in program-fixture.mjs once, used by all three tests; `rule` stays a local one-liner in each file like in the other tests of tests/sim.

## Unread material

none (decisions D-83, D-94, D-77, D-82 and the invariants entries were not read whole; I read the invariants' entries and D-131's quoted sentence, the guidelines whole).

## Searches not found or unclear

none

## Reaches beyond the dispatch

`.the-way/task-cycle/change/slice.md` (read, named by the handoff). The `decision:` sentence of D-131 was copied from the Python test, not re-read in decisions.md.

## Working copies

`.runs/executor-14/` (config copy, logs, Stryker reports; ignored directory) remains; `.stryker-tmp` cleaned by Stryker.

## Walk

The change alters no behaviour a user sees: it moves tests only.

## Choices

- Shared edits went into program-fixture.mjs (all three need them) rather than three copies.
- Python's `after_edit` records were rebuilt as functions of the state (no JSON driver), with `structuredClone` of programs passed in so a test input is never shared with the game state.
