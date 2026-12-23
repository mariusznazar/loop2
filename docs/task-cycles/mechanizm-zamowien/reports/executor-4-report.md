# Executor report: slice 4

**Status:** done with concerns (the concern concerns later slices, not this one; see "Problems observed").

## Commit and files

Commit `f78dae27` on base `99628910`:

| File | + | - |
|---|---|---|
| `src/browser/sim/pieces.ts` | 6 | 1 |
| `src/browser/sim/run.ts` | 1 | 0 |
| `src/browser/sim/saved-game.ts` | 46 | 8 |
| `src/browser/sim/types.ts` | 7 | 2 |
| `tests/sim/carried-fields.test.mjs` | 8 | 1 |
| `tests/sim/saved-game-documents.mjs` | 7 | 1 |
| `tests/sim/saved-game-fixture.mjs` | 22 | 4 |
| `tests/sim/saved-game-made-here.test.mjs` (new) | 174 | 0 |

`SAVED_GAME_VERSION` stays 27. The reader of older and damaged documents got no code.

## Checks

Test written first: `npm test -- tests/sim/saved-game-made-here.test.mjs` on the base code, 5 passed, 3 failed (load and save back; no mark and no made piece; foreign key, at its precondition). The refusal tests passed there only because the base refuses the new keys outright, so each guard was broken afterwards (below).

After the change, `npm test -- <path>`, exit 0 each: `saved-game-made-here` 8/8, `carried-fields` 3/3, `saved-game` 81/81, `saved-game-pieces` 25/25, `saved-game-admitted` 13/13, `carried-save` 49/49, `carried-outings` 22/22, `carried-versions` 10/10. The eight together took about 11 minutes, none over 15.

`saved-game-made-here` got one label-data edit after that run (`{ berry: 1, fiber: 1 }` to `{ fiber: 1 }`) and was run again: exit 0, 8/8.

Invariant tests seen failing, same command, one temporary mutation each, source restored after, then exit 0, 8/8:

| Invariant | Mutation | Exit | Failing test |
|---|---|---|---|
| save-version | any mark value accepted | 1 | a mark that is not true is refused |
| save-version | chest pieces read as run pieces | 1 | a mark on a piece of the chest or of a character's gear |
| save-version | count bound and kind not checked | 1 | a number of made pieces that the run cannot hold |
| save-version | missing `madeHereCounts` filled with `{}` | 1 | a map run with no key of made pieces |
| saved-game-reader | reader keeps the mark | 1 | both carrying tests |

The first attempt at the mark-value mutation exited 1 with no failing test named (it did not compile, as far as I inferred); it was redone in a compiling form, which is the row above.

Other checks:
- `node --test --test-concurrency=3` over the other 150 files of `tests/sim/`: exit 0, 2108/2108, about 2 minutes.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `npx prettier --check src/browser/sim/*.ts tests/sim/*.mjs` and `npx eslint` on the changed files: clean.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, one error, `craftsman-first-maps` cited by no test. The same run on a worktree of base `99628910` gives the same error, exit 1. Not this slice's.

Not run: the full gate (limit of the handoff), `tests/view/`, `tests/balance/`, `progression`, a browser.

## Own-work check

Requirement most at risk: the mark and the counts never pass into the chest or a character's gear (task, settlement 10). The load side and the reader side are held by the foreign-key test and the two carrying tests, both seen failing under mutation. The game side is not covered by this slice (next section).

## Problems observed

- `movedToChest` in `src/browser/sim/pieces.ts` copies pieces with `copyPiece`, which keeps all keys, and the gear left by a run is copied to the character the same way (`copyGearPieces`). Nothing sets the mark today, so nothing is wrong now. Once slice 5 sets it, a completion that deposits a marked piece would put the mark in the chest, and the strict load of this slice refuses that document. Whichever slice sets the mark or handles the end of a run must strip it there, with a test. I have not read the plan beyond my section, so I do not know whether one already does.
- A version-27 saved state made before this commit (a developer's local one) lacks `madeHereCounts`, is refused and goes to the reader. This follows the slice's Goal (version 27 is on no server).

## Walk through the running product

None: the slice alters no behaviour a user sees, since nothing sets the mark or a count yet; the only new thing is an empty `madeHereCounts` in a new map run.

## Choices

- `runPiece` reads the optional key and hands the rest to the existing `piece`; `pieceList` and `gearPieces` take the piece reader, `piece` by default. Rejected: a flag on `piece` (it is exported to the reader, and `list(...).map(piece)` passes an index as a second argument). Cost if wrong: small.
- Fixture: marks on the clubs the runs already hold; the loop's backpack got `rope: 1` (it held none) so it has cords to count; `HEADQUARTERS` got only `madeHereCounts: {}`, as its loop holds no piece. A sentence above `DOCUMENT` records the rewrite without a raise of the version, as `guidelines/coding-saved-game.md` asks.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and the head of `walkthrough.md`: the method names them.
- Parts of `tests/sim/carried-save.test.mjs` and `carriedSave` in `carried-save.ts`: how to carry a damaged document in the new test.
- `guidelines/coding-saved-game.md` was read whole as named; `.the-way/elements/decisions/template.md` searched for the form of a `decision:` line.
- `src/browser/sim/character.ts` (`copyPiece`): for the problem above.

## Working copies

`.runs/executor-4/` (edit and mutation scripts, logs, and a worktree of the base at `.runs/executor-4/base`): all removed, the worktree with `git worktree remove --force` and `git worktree prune`.

## Other places that state what changed

Searched all tracked files but `.the-way` for a piece's "kind, numbers", "numbers and wear", the keys of a `MapRun`, the judging's equipment sentence with the entry cap, `madeHere` and `madeHereCounts`. Changed: the description of `Piece` and of `samePiece` (`pieces.ts`), the comment of `Judging` (`types.ts`, the map's list of items that do not go in, D-187). The other hits (balance instrument, its skill, balance tests, `data/maps.ts`) speak of numbers and wear or of the map's condition and stay true. Named only: none.

No code was taken over from existing code.

## Unread material

None. The foundation entries and passages named were read; files of *Change* that the plan gives by ranges (`saved-game.ts`, the fixture) were read by those ranges and searched.

## Searches not found or unclear

None.
