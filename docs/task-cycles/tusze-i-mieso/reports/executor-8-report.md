# Executor report — Slice 8

- **Status:** done
- **Commit:** c26f81600 `test: :white_check_mark: know version 48 of the saved game and carry version 47` (base 76b5bf7b8). Not pushed.

## Files changed (added / removed)

- tests/sim/carried-save.test.mjs: 2 / 1
- tests/sim/carried-versions.test.mjs: 44 / 3
- tests/sim/saved-game-pieces.test.mjs: 2 / 2
- tests/sim/saved-game-spells.test.mjs: 4 / 4
- tests/sim/saved-game.test.mjs: 11 / 3

## What changed

- `carried-versions`: imports `DOCUMENT_OF_47`; a new test holds that the strict load refuses it as `version` and that the carried game keeps the four characters, the programs as they stood, the functions (with the map run's changed one as a new one), the things of „Idź”, ends the map run and loops, loses nothing, empties no tree and reports `fightChanged` false. Header says 24 to 47. The test carries a `decision: D-1230` line.
- `saved-game`: version 47 added to the refused versions of the server's save, of the loop of other versions and of `DOCUMENT_OF_VERSION`; comments say 48.
- `saved-game-pieces`, `saved-game-spells`: the current version is 48; 47 is in the refused lists.
- `carried-save`: the `fightChanged` false assertion now covers 47 and 48.

No assertion was weakened. No *Verification* field was changed: none of the unchecked parts of D-206 is held by these tests.

## Checks

Each test file ran alone as `npm test -- <file>` through `heavy.py` (free memory 18 GB before the runs).

- carried-versions.test.mjs: first run exit 1 (100 of 101). The new test expected `emptiedTreesOf(47)`, that is the emptied „Kopanie” tree; the answer is `[]`. Verified: the document of 47 holds the rank `heavierKick`, the document of 46 holds `pawKick`, the removed branch. The expectation was my mistake; corrected to the literal `[]`. Second run exit 0 (101 of 101).
- saved-game.test.mjs: exit 0 (107 of 107)
- saved-game-pieces.test.mjs: exit 0 (31 of 31)
- saved-game-spells.test.mjs: exit 0 (14 of 14)
- carried-save.test.mjs: exit 0 (55 of 55)
- `npx prettier --write` / `--check` and `npx eslint` on the changed files: exit 0
- `python -B .the-way/elements/common/foundation_check.py` (after `git add`): exit 0, 0 errors
- `git ls-files -z -- tests/sim | xargs -0 rg -n '\b47\b'` (output narrowed to the lines about versions): no line calls 47 the current version.

The test files were not run before the edit. No full gate; no browser; no long measurement left to the orchestrator.

## Own-work check

Requirement most likely to be missed: 47 stands among the carried versions with what is to be left of it, not only among the refused ones. Check: the new carrying test in `carried-versions`; it passes on the second run, as above.

## Walk

The slice changes tests only and alters no behaviour a user sees in the running product.

## Difference from the plan and the guideline

Step 4 of `guidelines/coding-saved-game.md` also asks for `tests/sim/carried-fields-47.test.mjs`; Slice 7 had already made it, so nothing was added. Step 5 (`GROUPS_FROM`) got no entry: this slice changes no reading in `carried-save.ts`. `carried-version-groups.test.mjs` and `carried-fields-47.test.mjs` are not in this slice's *Checks* and were not run.

## Choices

- The carrying of 47 is a test of its own, like that of 46. 47 was not added to the loop over 44 to 46 („Kopnij w łapę”, a run in a fight, conditions of the fight): those hold for games older than the fight with announced moves, which 47 is not.

## Reaches beyond the dispatch

- `guidelines/coding-saved-game.md`, whole (named by the plan's *Read*, changed by the merge).
- `tests/sim/carried-document-47.mjs` and `carried-document-46.mjs`, lines about the kicking tree: to explain the failing expectation.
- `scripts/test.py`, the head: how to run one test file.
- D-206 and the invariant save-version: named by *Read*.

## Other places that state what changed

Searched the files git lists, outside `.the-way`, for phrases naming 47 as the current version (`version 47 is`, `24 to 46`, `SAVED_GAME_VERSION` beside 47) and `\b47\b` in `tests/sim`. The places found are in this slice's files and are changed. No repeat of code was taken over beyond the shape of the neighbouring carrying test.

## Working copies

`.runs\executor-8\` held the edit script and the test logs; removed.

## Unread material

task.md: only the passage in the handoff. `carried-versions`, `saved-game*`, `carried-save` test files: read by the ranges around the version statements and changed by search, not whole.

## Searches not found or unclear

none
