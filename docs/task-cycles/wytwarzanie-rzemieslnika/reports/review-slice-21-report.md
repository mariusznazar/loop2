PASS 2116c91cbd274fa01e2a7fc6fd12f4c294fec479

# Review of slice 21: the load accepts a tool that shortens nothing

Range 192abf2c..2116c91c (commits 6a4011a7, 2116c91c). The worktree's HEAD is dba8ff75, a later commit of slice 20 that changes only `tests/sim/reference-programs.mjs`, so the runs below read the same product code and slice-21 tests as 2116c91c.

## Findings

None: no Critical, Important or Minor.

What was checked against the requirement:

- `PIECE_NUMBER_BOUNDS.shortening.least` is 0 (`src/browser/sim/saved-game.ts:728`). Below 0, a fraction and text stay refused, uses stay at least 1, and no upper bound was added. No other bound moved.
- The reader of older saves reads pieces through the same `piece` function (`src/browser/sim/carried-team.ts`, `carriedPiece`). A probe shows that it carries a version 24 hatchet with shortening 0, and that the carried state loads back.
- The guideline sentence (`guidelines/coding-saved-game.md:171-172`) and the comment above the bounds say what the code does.
- Trust boundary: the only change is the one more value admitted. `tools.ts` takes 0 minutes off with it, and `gear-lines.ts` only prints it. A crafted stone hatchet with shortening 0 now loads; the task asks the load to accept shortening 0, and the load bounds numbers by name, not by kind.
- Changed invariant test (`save-version`), `tests/sim/saved-game-pieces.test.mjs`: the two `shortening 0` refusals moved to the accepted lists, with the save-back check for the toporek, and `shortening below 0` refusals replace them. The cause of the changed expectation is point 10 of the task. The author's red log shows both load tests failing before the code change.
- No branch or value made for a test's input. No reserved choice. No screen changes in this slice.

## Declined to judge

- How the screens word a tool of 0 minutes („0 min szybciej” in `src/browser/view/gear-lines.ts`): outside this slice; the flint comes with slice 23. Out of scope.

## Checks

- `npm test -- tests/sim/saved-game-pieces.test.mjs`: exit 0, 25 pass, 0 fail.
- `npm test -- tests/sim/saved-game.test.mjs`: exit 0, 81 pass, 0 fail.
- `npm test -- tests/sim/carried-team.test.mjs`: exit 0, 28 pass, 0 fail.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 tests OK.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0, 0 errors.
- `npx prettier --check` on the three changed files: exit 0.
- `npx eslint` on the changed TS and test files: exit 0.
- `git diff --check 192abf2c..2116c91c`: exit 0.
- Probe of `piece` on a stone hatchet: shortening 0 and -0 accepted; -1, 0.5, "0" and null refused. -0 passes as it does for every number whose least is 0.
- Probe of the older reader: in `tests/sim/saved-game-version-24.json`, `onManualRun` with shortening 4 replaced by 0 gives `carried`, keeps the one 0, and `loadSavedGame(savedGame(state))` is ok. No permanent test holds this path with 0; it shares `piece` with the strict load.
- Not run: the full `npm test` (the handoff forbids it); the mutation run (both directions of the bound are covered by the red log and by the `below 0` cases).

## Reach beyond the dispatch

- `src/browser/sim/carried-team.ts` (`carriedPiece`) and `carried-save.ts` (`carriedSave`): the requirement names the reader of older saves.
- Search of `src/` for `shortening`, and of `foundations`, `guidelines`, `tests`, `balance` and `src` for the old rule's words: other places that state the old bound (none found) and consumers of 0.
- `foundations/decisions.md`, fragments of lines 7302 and 8445 (a hatchet shortens by a whole minute): these concern the numbers the game draws, not what the load admits.

## Working copies

`.runs/review-slice-21/` in the task's worktree held test logs and two probe scripts, no worktree or clone; removed. No probe shows a finding, so none was kept.

## Unread material

None of the dispatch. `foundations/decisions.md` D-562, which is not in the dispatch's list, was not read.

## Searches not found or unclear

- `tests/sim/saved-game-version-24.json` holds several named documents, not one; the first probe passed the whole file to `carriedSave` and got `notReadable`. Nothing else.
