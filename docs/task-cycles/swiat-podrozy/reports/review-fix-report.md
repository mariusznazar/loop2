PASS 5a16299ec7350d3d3758b6de2f0a28b748071417

# Review of the fix — e689b4e8f..5a16299ec

All five Minor findings are fixed. The fix brings no new finding.

## Findings of the findings file

Each break below was made by me in a copy of the built code, one at a time, and only the test file meant to catch it was run. The unbroken copy passes.

1. **Fixed.** `journey-size.test.mjs` also walks in turn by -q and -r, and the comment is true now. My run reports exploring 11 643, gathering 10 244, typical 495, the same as the fix report; the limit is 16 384.
2. **Fixed.** "the borders of the patches are irregular" fails with `patchStray: 0`. The argument is right: a line cannot come back into a regular hexagon, whatever the turn, so only the stray meets the assertion.
3. **Fixed.** (a) With a farther goal of a smaller row winning, "the way leads to the nearest revealed tile..." fails. (b) With each of the steps `1,-1`, `-1,1` and `0,1` broken, "along a straight line the first step..." fails.
4. **Fixed.** (a) With `id === resource` changed to `true`, "taking a resource counts its own stock..." fails. (b) With the early return at `taken <= 0` removed, "the saved form holds the seed..." fails.
5. **Fixed.** `CAMP` is exported once from `journey-tiles.ts`, and the other two modules import it. No import cycle comes of it.

## Critical

none

## Important

none

## Minor

none

## The two bytes the fix report leaves open

The fix report gives gathering 10 244 where finding 1 gives 10 246. The mistake is mine: my probe measured 10 244 for the walk in turn by -q and -r, and 10 246 for another walk, two steps by -q and one by -r. I put the larger number at the wrong walk. The difference has no weight against the limit, and the numbers of the test are the ones for the request.

## Declined to judge

none

## Checks run

| Check | Result |
|---|---|
| `npm test -- tests/sim/<name>.test.mjs` for `journey-tiles`, `journey-world`, `journey-paths`, `journey-size`, `simulation-randomness`, `import-cycles`, `content-identifiers`, `simulation-inputs` | exit 0 each |
| `npm test -- tests/invariants/test_simulation_isolation.py` | exit 0 |
| `npm run typecheck`; `npx eslint` and `npx prettier --check` on the seven changed files | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| `foundation_check.py`; `check_instructions.py` | 0 errors; 0 errors and 0 warnings |
| Seven breaks, as above | exit 1 each, on the test named |

Not run: the whole `tests/sim`, `tests/view`, `tests/quality` and the full gate (forbidden by the handoff; they run on GitHub). StrykerJS: not run again, since D-94 gives it once for a request. No check ran over 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-whole/` (logs and the copy of `dist/browser/sim` and `tests/sim` for the breaks): removed.

## Unread material

none

## Searches not found or unclear

none
