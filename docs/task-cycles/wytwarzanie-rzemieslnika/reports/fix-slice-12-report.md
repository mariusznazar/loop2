# Report — fix of the findings of the review of slice 12

**Status:** done

## Commits and files

- `b799f2e393cb22d86d38bd73b3f249cb6480b02d` test: count a field of version 26 as carried only by a carrying of that version (on 30a0f98d).
- `tests/sim/carried-fields.test.mjs` (in the slice's *Change*; no file outside it). No product code changed.

## Findings

### I1. The version 26 field check passes while the reader loses a field of version 26 — fixed

The fallback to current-version documents is gone. A field of `DOCUMENT_OF_26` now counts as carried only where taking it out changes a carrying of version 26: of that document, or of the full current documents restamped `version: 26`, which give the non-default values the frozen document lacks (the finding's second direction, without editing the frozen fixture and without a list of excused names). A field listed as skipped that changes such a carrying still fails.

Check that shows it, with the reviewer's break (`pace` not carried when `version === 26`, made in `src/browser/sim/carried-save.ts` and restored with `git checkout`):

- unbroken: `npm test -- tests/sim/carried-fields.test.mjs` exit 0 (3 pass);
- broken: the same command exit 1 (2 pass, 1 fail). Only the version 26 test fails, naming `game.pace`; the current-version test passes, which shows the break is one of version 26 alone.

## Checks

- The two runs above (the unbroken one on the fixed test file, the same content as committed).
- `npx prettier --check` and `npx eslint` on `tests/sim/carried-fields.test.mjs`: clean.
- `foundation_check.py --skip-test-citations`: 0 errors.
- Not run: the other test files (no file they import changed) and the full gate (forbidden by the handoff).

## Own-work check

Requirement most likely unmet: that a loss for version 26 alone is caught. Checked by the broken run above.

One limit: the restamped documents have the current shape. A reader that drops a value of version 26 only where it has a shape the current documents do not hold is caught only if `DOCUMENT_OF_26` itself shows the change.

## Walkthrough

None: a fix walks nothing.

## Choices

- Restamped current documents, not an explicit list of excused field names. Rejected: the list, of some 80 names, each to be kept by hand. Cost if wrong: the limit named above.

## Reach beyond the dispatch

None.

## Other places that state what changed

`none` beyond the header comment of the test file and the comment inside the test, both changed. `guidelines/coding-saved-game.md` states that each version's fields are checked in this file, which stays true.

## Defects left uncorrected

- `tests/sim/carried-fields.test.mjs`: versions 24 and 25 have no field check, although `guidelines/coding-saved-game.md` ("Wersja podnoszona razem z kształtem") asks one for every version from 24 (named in the report of executor-12).

## Working copies

No worktree or clone. `.runs/fix-slice-12/` holds the two test logs (`green.txt`, `broken.txt`).

## Unread material

None of what the dispatch names. `reports/review-slice-12-probe.mjs`, which the findings mention, I did not open.

## Searches not found or unclear

None.
