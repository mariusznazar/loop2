# Report: executor of slice 8

- **Status:** done

## Files and commit

- `0670fbfa` feat: take the mark of a made piece off every piece that leaves a map run (slice 8, D-136)
  - `src/browser/sim/pieces.ts` +4 -3: `movedToChest` puts every piece into the chest through `withoutMadeMark`; doc comment.
  - `src/browser/sim/gear.ts` +12 -5: `teamAtRunEnd` takes the mark off in both copies of a piece; doc comment; import.
  - `tests/sim/made-here-leaves.test.mjs` +318 (new).

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/sim/made-here-leaves.test.mjs`, before the code | exit 1, 8 of 8 fail (marked pieces in the chest or on a character) |
| `npm test -- tests/sim/made-here-leaves.test.mjs`, after | exit 0, 8 pass |
| `npm test -- tests/sim/gear-transfer.test.mjs` | exit 0, 19 pass |
| `npm test -- tests/sim/pieces-transfer.test.mjs` | exit 0, 9 pass |
| `npm test -- tests/sim/closed-outings.test.mjs` | exit 0, 14 pass |
| `npm test -- tests/sim/reset-scope.test.mjs` | exit 0, 9 pass |
| `npm test -- tests/sim/loop.test.mjs` | exit 0, 47 pass |
| `npm test -- tests/sim/simulation-inputs.test.mjs` | exit 0, 2 pass |
| `npm test -- tests/sim/death.test.mjs` (extra) | exit 0, 33 pass |
| `npm test -- tests/sim/completion.test.mjs` (extra) | exit 0, 27 pass |
| `npm test -- tests/sim/gear-acts.test.mjs` (extra) | exit 0, 29 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` (extra) | exit 0 |
| `npx eslint` on the three files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, one error |
| the same on the base `7669b61e`, in a working copy | exit 1, the same one error |

The error is `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. It fails on the base too, so it is no failing check of this slice (`slice.md`, "A failing test").

The death case of the new file was changed after its red run: the character now has practice, so that the death spends a use (`resurrectionUsed`), as the plan names it. The changed case was not seen failing.

Not run: the full gate and `progression` (limits of the handoff).

## Own-work check

- Requirement most likely unmet: task, To do point 1, the mark does not pass to the chest or to the character's gear outside a map run, by any path, not only the two the plan names.
- Check: `git grep -nE "chestPieces\.push|chest\.push|gearPieces\[slot\] =|chestPieces: \[" -- src/browser`, then each hit judged.
- Result: the writes that take a piece from a run are `movedToChest` and the two in `teamAtRunEnd`. The two pushes in `putOnPiece` and `takeOffPiece` copy team gear, which holds no mark. The others are empty lists or the reader of older saves. No path missed.

## Walk

The slice alters no behaviour a user sees: no map of the data holds an order, so no piece is marked in the running game.

## Choices

- The unmarking wraps the existing `copyPiece` as `withoutMadeMark(copyPiece(piece))`. Rejected: `withoutMadeMark` alone, which is a shallow copy and would share `numbers` with the run. Cost if wrong: none seen.
- The new tests lay an order on Las (`withLaidMap`) with a streak of 1 and one piece of each of three items, so that a completion holds also once a later slice makes `madeHere` part of the solving condition. Cost if wrong: that slice adjusts the fixture.
- The tests add two cases the plan does not name: a completion of a loop's run is followed by a check that the loop's next run counts nothing, and the changed slot is shown through the stop of a loop.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: the method names it for a slice.
- `foundations/decisions.md`, D-136 whole: for the sentence the test's `decision:` line quotes.
- `src/browser/sim/solving.ts`, parts of `game.ts`, `loop.ts`, `trip.ts`, `resurrection.ts`, `character.ts` (`copyPiece`): how each end of a run reaches the two functions, and how a test completes a run.
- `tests/sim/made-here.test.mjs`, `made-here-kept.test.mjs`, `made-here-reset.test.mjs`, `laid-map.mjs`, `program-fixture.mjs`, `understanding-fixture.mjs`: test setup.

## Working copies

- `.runs/executor-8/base` (worktree of `7669b61e`, `.the-way` populated): removed, `git worktree prune` run, `.runs/executor-8/` removed.
- Logs of the test runs stood as `.runs/executor-8-*.log`, directly under `.runs/` and not in `.runs/executor-8/`: removed.

## Other places that state what changed

Searched the tracked files outside `.the-way` for `mark\s+of\s+a\s+piece`, `znak(u|iem)?\s+sztuki`, `movedToChest` and `teamAtRunEnd.{0,40}copy`. The hits are comments that agree with the change (`saved-game.ts:756`, `pieces.ts:44`, the two doc comments changed here) and test names. None states the old behaviour. The doc comments of `movedToChest` and `teamAtRunEnd` were updated. No code was taken over.

## Unread material

`closed-outings.test.mjs` and `reset-scope.test.mjs` were read at least to the ranges named; nothing named was left unread.

## Searches not found or unclear

none
