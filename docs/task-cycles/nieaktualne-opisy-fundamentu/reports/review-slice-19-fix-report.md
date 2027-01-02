PASS c555ef3e2507bd560a8d2464b14cd88183a767a6

Review of the fix of slice 19, range `9af1f6543..c555ef3e2` (one line of `guidelines/testing.md`). HEAD is the head given; the tree is clean.

## Findings of the findings file

### 1. Important — the row said the test of D-273 stays deferred: **fixed**

- The clause on the deferral is gone from `guidelines/testing.md:247`. A search for `odroczon`, `odstępstwo D-76` and `deferred until` over `guidelines` and `foundations` finds only the deferral of D-76 (fonts, preview server), which is in force.
- The new sentence is true. The join script takes its input from `assets/sprite-sources/` and only writes into `assets/sprites/`, so it is no "build that takes these files" in the words of D-273. The files it writes are checked by both builds, as `sprite-file-content` and its test hold.
- The row now agrees with the rows of `assets/sprites/` and `assets/sprite-variants/` above it.

## New findings in the fix

- Blocking: none.
- Minor: none new. The two Minor findings of the slice's review (the mage's refusals are not named; the row does not say it has no invariant) stand as they were; the findings file did not hold them, and they block nothing.

## For the orchestrator

The out-of-date premise still stands in `task.md:38` and in the goal of slice 19 in `plan.md`. Those files are outside the diff and not tracked; the fix report hands this on too.

## Declined to judge

none

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- The search named above: exit 0.
- Not run again: `tests/craftsman-sprites.test.mjs`. It passed 7 of 7 in the slice's review, and the fix changes one line of prose that it does not read.

## Reaches beyond the dispatch

none beyond those of the slice's review (D-273, `sprite-file-content`, its test and the join scripts, read there).

## Working copies

none made

## Unread material

none

## Searches not found or unclear

none
