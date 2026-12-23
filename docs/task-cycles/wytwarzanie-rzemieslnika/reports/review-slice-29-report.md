PASS cc0f74ec152d743e3e60841a45a02ebf73d0a518

# Review of slice 29 — „Oszczędne krzesanie” (range d96dcd49..cc0f74ec)

Blocking: 0. Minor: 1. Out of scope: 0.

## Findings

### Critical
None.

### Important
None.

### Minor
1. **No test holds the strict load's range check of `flintRandom`** — `src/browser/sim/saved-game.ts` (`plainMapRun`, `flintRandom: uint32(read.flintRandom)`).
   - What: the generator of pieces has refusal cases for a value beyond 32 bits, below 0 and fractional (`tests/sim/saved-game-pieces.test.mjs:392-397`); the new field has none.
   - Why it matters: at this trust boundary the check can be dropped and crafted values would load with no test failing. The code itself is correct today.
   - Evidence (probe): in a worktree of cc0f74ec, `sed -i 's/flintRandom: uint32(read.flintRandom),/flintRandom: read.flintRandom as number,/' src/browser/sim/saved-game.ts`, then `npm test -- tests/sim/saved-game.test.mjs` (81/81 pass, exit 0) and `npm test -- tests/sim/saved-game-pieces.test.mjs` (25/25 pass, exit 0).
   - A missing key is held by the exact-keys check and the fixture document.

## Judged, no finding
- Save version stays 27: agreed. `guidelines/coding-saved-game.md` (section "Wersja podnoszona razem z kształtem") allows rewriting the current document without a raise while no saved state of that version exists anywhere; 27 is raised once on the unreleased branch over main's 26, and `tests/sim/saved-game.test.mjs:96-98` states the exception.
- D-561, D-562, D-22: the draw is made only at a finished lighting with the flint, only with a bought rank (25 % a rank, from the data), from its own stream with a distinct constant; a refused lighting draws nothing; a spared use at the last use keeps the flint and reports no break. The generator is started by `newMapRun`, carried through `minuteBeforePick`, saved and loaded, and listed as skipped by the reader.
- Stream name `sparing` instead of `flint`: harmless.

## Declined to judge
None.

## Checks
All in a detached worktree of cc0f74ec, one file at a time.
- `npm test -- tests/sim/flint.test.mjs` — exit 0, 20/20.
- `npm test -- tests/sim/carried-fields.test.mjs` — exit 0, 3/3.
- `npm test -- tests/sim/saved-game.test.mjs` — exit 0, 81/81.
- `npm test -- tests/sim/saved-game-pieces.test.mjs` — exit 0, 25/25.
- `npm test -- tests/sim/simulation-randomness.test.mjs` — exit 0, 7/7.
- `npm test -- tests/sim/map-run-repeatability.test.mjs` — exit 0, 3/3.
- `npm test -- tests/sim/content-identifiers.test.mjs` — exit 0, 6/6.
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests OK.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, 0 errors (`.the-way` at the pinned 49639a42).
- The mutation probe above (by hand).
- Not run: full `npm test`, `progression` measurement, StrykerJS, browser walk (handoff). The author left the walk of a lighting at rank 2 open with a reason; the change does alter what a player sees (slower wear of the flint).
- No check ran longer than 15 minutes.

## Reach beyond the dispatch
- `tests/sim/saved-game-pieces.test.mjs` (searched lines and the refusal cases) and `tests/sim/saved-game.test.mjs:88-98` — to see what holds the new field and the version exception.
- `tests/sim/content-identifiers.test.mjs`, `tests/quality/test_function_and_file_size.py` (run only) — a claim of the author and the size rule.
- Repository search for `pieceRandom`, `flintRandom`, `landUse` — other places that list the fields of a map run; none missed.

## Working copies
- Worktree `.runs/worktrees/review-slice-29` (with a junction `node_modules` to the task worktree's): removed, junction first; the task worktree's `node_modules` is intact. My first `git worktree add` used a relative path and landed under the task worktree's `.runs/worktrees/review-slice-29`; it was moved to the path above before any work, and the empty `.runs/worktrees` left there was removed.
- Logs in `.runs/review-slice-29/`: removed.

## Unread material
`guidelines/testing.md` lines 201-281 (outside the ranges the slice names). Otherwise none.

## Searches not found or unclear
- `.the-way` in a fresh worktree is empty until `git submodule update --init`; `git -C .the-way rev-parse HEAD` then answers with the parent repository's commit, which reads as a wrong pin.
