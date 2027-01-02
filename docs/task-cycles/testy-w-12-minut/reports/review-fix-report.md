PASS 50e557e2bf61dff8d7255ae600bdf6b523b1f63b

Review of the fix of the Minor findings, range `f4f7dc1fb..50e557e2b`, 3 commits, 5 files. Findings: 4 fixed, 0 remain, none contested. New: 0 blocking, 1 Minor, 0 out of scope.

## The findings of the file

1. **Fixed.** `tests/sim/carried-fields-fixture.mjs`, `versionsReadingJourneyOtherwise`: a version that throws for the whole document, where the first does not, is found at once and no longer watched. My break `whole-throws-54` now gives `version 54 against version 50` and the same 183 fields as the old test. The unbroken reader passes. Where the first version throws too, the error still comes out bare; the fix report says so, and it is no difference between versions.
2. **Fixed.** `scripts/build.mjs:157-163` catches what `buildGame` throws, prints it and sets code 1. With the build of `f4f7dc1fb` put back, the new test does not end within 120 s; on the head it passes.
3. **Fixed.** `guidelines/testing.md:498-502` now says to count from the slowest of several runs of each part, not from averages, and that one machine may take nearly twice as long. It agrees with the comment in `scripts/test.py`. I searched for the old words and found no other place.
4. **Fixed, both halves.** The ending of a failed drawings build: with the base's `scripts/drawings.mjs` put back, the new test does not end within 120 s. The number of Node test files at once: with the option alone taken out of `scripts/test.py`, the new test fails with "the others did not begin".

## Critical

none

## Important

none

## Minor

1. **New, within the task. `tests/quality/test_gate_parts.py`, `test_a_part_runs_a_node_test_file_on_every_processor` passes where the part runs no Node test at all.** It asserts the exit code alone. With the Node stage switched off in `scripts/test.py`, it passed in 0.6 s. Two other tests of the same file assert that the Node files of each part ran, so no fault goes unseen in the whole file; an assertion that the `.here` files are as many as `count` would let the test stand by itself.

## The new table of planted breaks

`same` and `False` were two columns, equality of the names and whether the old output was cut, which answers what I named. The evidence is now checkable: `planted-breaks-compare.py` run by me on `planted-breaks-output/` gives `planted-breaks-compared.txt` to the letter, and it compares the names, not only their number. All ten rows have equal versions and equal names. The list `actual` of row 10 is cut in the old output, but the script also reads the lines of the difference, and both tests give 183 names. My own run of that break gave the same. The fix alters the route of the new test only for a version that throws for a whole document, so rows 1 to 9 stand, and they were run again all the same.

## What the fix could have broken

- The printed failure and exit code 1 of a build that throws are what Node.js gave before; what such a build leaves in `dist/` is as before.
- Nothing under `src/`, `balance/`, `tests/balance/` or `tests/sim/reference-programs.mjs` changes. No existing assertion is weakened: the earlier build test keeps its two assertions in `assert_ends_naming`, and its stand-in became stricter.
- No code of the product makes a case for a test.

## Declined to judge

none

## Checks I ran

| Check | Result |
|---|---|
| Both build tests without a working `process.exit`, on the head | 0, 2 tests |
| The new build test on the old `build.mjs`, and on the base's `drawings.mjs` | 1 each, "did not end within 120 s" |
| `test_gate_parts.py` on the head | 0, 9 tests |
| The new gate test with the option alone taken out | 1, "the others did not begin" |
| The new gate test with the whole Node stage off (a break I first made by mistake) | 0: Minor 1 |
| `review-planted-breaks.py`, `whole-throws-54` and `nothing` | old and new fail alike; the unbroken reader passes, 34 s |
| `planted-breaks-compare.py` on the kept outputs | equal to the kept result |
| `check_instructions.py`, `foundation_check.py` | 0 errors, 0 warnings; 0 errors |
| ESLint, Prettier, Ruff check and format on the changed code | pass |

**Not run:** the whole suite, held back by the handoff; the acceptance runs on GitHub on this head are the orchestrator's. Rows 1 to 9 of the table I checked from the kept outputs and did not run again. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none beyond what my review of the whole change had read.

## Working copies

`.runs/review-whole/`, with the worktree `fix` of the head in it: removed. Nothing in the reviewed worktree was changed.

## Unread material

none

## Searches not found or unclear

none
