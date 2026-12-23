PASS 17807d783dada87ec64d2dae0ba4cd839ca2c2a0

Review of the fix, range `5615d270..17807d78`, against `red-size-findings.md`. The range changes `tests/png-check.test.mjs` alone.

## The finding

- **The function of 203 lines in `tests/png-check.test.mjs`: fixed.** The size test passes and reports nothing over a threshold. All 37 cases are kept: the tables of the new head, put together, are the same text in the same order as the one table before. The check of each case moved unchanged into `assertRefused`, and each of the three tests calls it, so none is weaker. No other file names the old title.

My review of the fix `421a741f` should have caught this: `b9a746a3` was in its range, and I did not run the size test there or list it as not run.

## New findings in the fix diff

Critical: none. Important: none.

Minor:

- **`tests/png-check.test.mjs`, the division into three tests.** The table is cut in two places in its old order, only partly by what the cases are about, which the findings file asked for and WAY-365 gives for such a move. The second test is a mix, as its title shows: "without its end or pixels, with a bad filter or a second header". Pixel data too short stands in the first test and the same fault in an interlaced picture in the second; an unknown colour kind and a wrong bit depth stand in the first, while the third is named for header values. It costs only a longer search for the place of the next case. A division by chunks and their order, pixel data, and header with palette and transparency would hold each case once by its subject. It blocks nothing.

## Declined to judge

- That the cases assert only the name of the file: Minor N2 of the review before, not touched by this range.

## Checks

In the reviewed worktree, on `17807d78`:
- `node tests/quality/eslint-size-rules.mjs`: 0 functions and files over a threshold in 795 files.
- `python -B tests/quality/test_function_and_file_size.py`: 2 tests, OK.
- `node --test tests/png-check.test.mjs`: 8 of 8.
- Comparison of the tables of cases before and after: identical, 37 and 37.
- ESLint and Prettier on the file: 0 and 0. `check_instructions.py`: 0 errors, 0 warnings.

Not run: the full `npm test`, left to CI. No check took longer than 15 minutes.

## Reaches beyond the dispatch

None.

## Working copies

None made.

## Unread material

None.

## Searches not found or unclear

None.
