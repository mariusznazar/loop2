PASS b799f2e393cb22d86d38bd73b3f249cb6480b02d

# Review of the fix of slice 12 — range 30a0f98d..b799f2e3

## Findings of the findings file

### I1. The version 26 field check passes while the reader loses a field of version 26 — fixed

`tests/sim/carried-fields.test.mjs` no longer excuses a field of `DOCUMENT_OF_26` by a carrying of a current document. A field counts only where taking it out changes a carrying under version 26: of the frozen document, or of the full current documents restamped `version: 26`. The condition `listed === changes` fails both a listed field that changes and an unlisted one that does not.

Evidence, in the built reader of a copy of the head, breaks limited to version 26:

- `pace` not carried: the field test exits 1 (2 pass, 1 fail) and names `game.pace`. On 30a0f98d the same break passed every carrying test.
- `lastEnteredProgram` not carried: exit 1, `game.lastEnteredProgram` named.
- `lastUsedPrograms` not carried: `game.lastUsedPrograms` and `game.lastUsedPrograms.*` named, exit 1. Both of these fields were among those the old fallback excused.

## What the fix diff may have broken

Nothing found. The diff is this one test file; no product code and no other test changed. No branch or value made for a test. The file's header comment and the test's comment say what the code does, and `guidelines/coding-saved-game.md`, which says each version's fields are checked in this file, stays true.

The limit the fix report names is real and accepted: the restamped documents have the current shape, so a loss that depends on a shape only version 26 holds is seen only where `DOCUMENT_OF_26` itself shows it.

## Notes (not blocking)

The three Minor findings of the slice review were not in the findings file and stand as they were. Versions 24 and 25 still have no field check (out of scope, as before).

## Declined to judge

none beyond what the slice review listed.

## Checks

In a working copy of b799f2e3 after `npm ci`:

- `npm test -- tests/sim/carried-fields.test.mjs`: exit 0, 3/3 (93 s).
- `npx prettier --check` and `npx eslint` on the changed file: exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: 0 errors.
- Breaks above: `review-fix-slice-12-mutate.mjs` beside this report (run from `.runs/review-slice-12/`, expects a built copy in `wt/` there). A first run of it was stopped by my own time limit during its third break and left that break (`lastUsedPrograms`) in the copy's built file; the second run therefore carried it throughout, which is why `lastUsedPrograms` appears in every list of that run. The `pace` result of the first run was clean (`game.pace` alone).
- Not run: the other test files (nothing they import changed), the full gate.

## Reach beyond the dispatch

none

## Working copies

`.runs/review-slice-12/` (detached worktree `wt/` with `node_modules`, the script and logs): removed, the worktree with `git worktree remove --force` and `git worktree prune`. The script is kept in `reports/`. No remainder.

## Unread material

`reports/executor-12-report.md` and the handoff were read at the slice review; nothing of this dispatch is unread.

## Searches not found or unclear

none
