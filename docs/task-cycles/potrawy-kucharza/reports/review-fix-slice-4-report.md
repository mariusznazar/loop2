PASS 1497299fb76a87eb13be6ff9a84ed242be393ec6

# Review of the fix of slice 4, range edf3a3b5b..1497299fb

## Findings of the findings file

**I-1 (no test holds "a burning stick or torch on the tile is no campfire"): fixed.**
The test at `tests/sim/cooking-start.test.mjs` now lays a lit `stick` and a lit `torch` in `run.burningItems` on the character's tile, with no campfire, and expects "tu nie płonie ognisko". The mutant of `reports/review-slice-4-probe-burning-item.mjs` (a burning item on the tile counts as fire) now fails that test: 11 pass, 1 fails. Without the mutant the file passes.

**I-2 (the new test file is not formatted by Prettier): fixed.**
`prettier --check` on the six changed tests and `src/browser/sim/program-check.ts` exits 0.

## New findings in the fix diff

None. The fix changes one test file: the input and name of one test, and formatting. No expected value changed and no check was weakened. No place in `tests/`, `src/` or `foundations/` still states the old test's wording.

The two Minor findings of the slice review (M-1, the file-header `invariant:` line; M-2, the stale Verification fields of D-1024 and D-290) are not in the findings file and were not to be fixed. They block nothing.

## Declined to judge

None.

## Checks run

| Check | Exit | Result |
| --- | --- | --- |
| `git rev-parse HEAD` | 0 | the head of the fix range |
| `tsc -p tsconfig.browser.json` into the working copy | 0 | its `sim/` output is identical to `dist/browser/sim`, so the fix's in-place probe left nothing in `dist/` there |
| `cooking-start.test.mjs` on the copy, then with the mutant | 0, then 1 | the mutant is caught (I-1) |
| `node --test --test-concurrency=2` on the 8 files of the slice | 0 | 158 tests, 0 failing |
| `prettier --check` on the changed files of the slice | 0 | |
| `eslint` on the same files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: `npm run build` as a whole, `tests/quality` (the gate's own Prettier invariant test included), `tests/invariants` and `npm test`.

## Reaches beyond the dispatch

None beyond `reports/review-slice-4-probe-burning-item.mjs`, my own probe from the slice review.

## Working copies

`.runs/review-slice-4/` (compile output, two test files, the probe, logs): removed. No git worktree was made. The reviewed worktree shows no change. The fix report names a backup left by its author, `.runs/executor-4-cooking.js.bak`; it is not mine and I left it.

## Unread material

None.

## Searches not found or unclear

The handoff names no directory for working copies; I used `.runs/review-slice-4/`, the one of the slice review.
