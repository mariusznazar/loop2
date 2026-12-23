PASS 5680b99d6a2b6e796d03115bc32c6d553b076a1c

# Review of the fix of slice 6, range f62c0911..5680b99d

No blocking finding remains and the fix diff adds none. Nothing out of scope.

## Findings of the findings file

- **I1, Prettier on `tests/sim/carried-versions.test.mjs`: fixed.** Prettier with the gate's flags exits 0 on the six files of the slice and on `saved-game.test.mjs`.
- **I2, version 26 not moved to the refused side in the tests: fixed.**
  - `saved-game.test.mjs` refuses 26 in the server-save block and in the list of other versions, and `DOCUMENT_OF_VERSION` has a `26:` entry.
  - The two comments there now name 27 as current.
  - The list in `saved-game-pieces.test.mjs` runs to 26.
  - `saved-game-spells.test.mjs` says 17 to 26 and has cases for 25 and 26.
  - Probe repeated: with the load at `saved-game.ts:1884` also accepting 26, `saved-game.test.mjs` fails 3 of 81 (the server-save case, the other-versions case, the version 26 case), and the version 13 case of `saved-game-pieces` and the version 14 case of `saved-game-spells` fail too. Unchanged, all pass.

## The fix diff

Four test files, no product code, no weakened expectation: versions are only added, and the changed comments follow from the raise to 27. A search of `tests`, `src`, `guidelines` and `foundations/invariants.md` found no place left that states 26 as current.

## Minor

The two Minor findings of the slice review (the version 26 test asserts only program names; "both documents" over `NOW`) were not in the findings file and stand as they were. They block nothing.

## Declined to judge

- none new

## Checks

- `node scripts/build.mjs` (worktree of 5680b99d): exit 0.
- `node --test` of `carried-versions`, `saved-game-pieces`, `saved-game-spells`: 50 pass. The first run put `saved-game.test.mjs` in the same command under an 80 s timeout, which killed that file (exit 124), so it was run on its own.
- `node --test tests/sim/saved-game.test.mjs`: exit 0, 81 pass, 0 fail.
- Probe with the changed load: `saved-game.test.mjs` exit 1, 3 failures, as above.
- Prettier on the seven files: exit 0. ESLint on the four files of the fix: exit 0.
- Not run: the full gate (handoff); the `tests/view` files (no product or view file changed).

## Reaches beyond the dispatch

- A `git grep` for places still naming 25 or 26 as current: the method's check of places the fix altered.

## Working copies

- `.runs/review-slice-6/`: a worktree `wt` of 5680b99d with a `node_modules` junction, and logs. The junction was removed first, then the worktree (`git worktree remove --force`, `git worktree prune`), then the directory. Nothing remains. The reviewed worktree is clean at 5680b99d.

## Unread material

- none

## Searches not found or unclear

- none
