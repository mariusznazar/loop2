done

# Fix of the findings of the review of slice 2 — report

**Status:** done

## Commits

- `a978acfb` test: :white_check_mark: list the tests of pieces and of the pieces in the saved game among the test files of the mutation run (D-94)

Range: `89770a37..a978acfb`. One file changed: `stryker.config.json`, 2 lines added and 0 removed.

## Finding I-1: fixed

The `tap.testFiles` list in `stryker.config.json` now names two more files:

- `tests/sim/saved-game-pieces.test.mjs`, added after `tests/sim/saved-game.test.mjs`. This is the file the finding names.
- `tests/sim/pieces.test.mjs`, added after `tests/sim/new-account-first-pass.test.mjs`. Slice 1 added this file, and the test of the invariant also listed it as missing; the orchestrator's note asks for it in the same commit.

The file keeps its LF line endings; it was edited with `newline=''`.

**The test fails before the fix.** I put the head's configuration (`git show 89770a37:stryker.config.json`) back into the worktree for one run:

- Command: `npm test -- tests/quality/test_mutation_test_selection.py`, exit code 1.
- Output: `AssertionError: Items in the second set but not the first: 'tests/sim/saved-game-pieces.test.mjs' 'tests/sim/pieces.test.mjs'`.

I then restored the fixed file before committing.

## Checks (command → exit code), after `git add`

- `npm test -- tests/quality/test_mutation_test_selection.py` → 0
- `npm test -- tests/quality/test_node_test_selection.py` → 0
- `npm test -- tests/sim/saved-game-pieces.test.mjs` → 0
- `npm test -- tests/sim/pieces.test.mjs` → 0
- `npm run typecheck` → 0
- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors")

Not run, as the handoff says: the full `npm test` and any mutation run.

## Own-work check

- **Requirement:** the invariant `mutation-test-selection` — the StrykerJS configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`.
- **Check:** its own test, seen failing on the head's configuration and passing after the fix (above). It compares the whole `tests/sim` directory with the list, so no other file is missing.

## Reach beyond the handoff

None. I read `stryker.config.json` for its list of test files only; the fix needs that file.

## Working copies

`.runs/executor-2/` held a copy of the fixed configuration and the outputs of the runs. It was removed before returning.

## Unread material

none

## Searches not found or unclear

none
