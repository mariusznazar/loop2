PASS d234973d10c9c5ac19caebd6599bee4138554f90

# Review of the fix of slice 9, range 291b92313..d234973d1

## Findings of the findings file

### I-1. The loop case lays those fed on a map the loop does not run on — fixed

`tests/sim/feed.test.mjs`, "a loop on a map with those fed reveals nothing" now lays those fed on `forestEdge`, the map of the loop, and asserts as a precondition that the loop's run holds them.

Checked by a trial break of my own, on a copy of `dist/` and `tests/sim/`: `passLoops`'s run made to take in what `discover` reveals. The case fails (0 pass, 1 fail), with `walkToWanderers`, `feed` and `fedSatietyBelow` in the Understanding. On the unbroken build it passes.

## The fix diff

Nothing found that the fix broke. It changes one test case only: the expected values are unchanged, no product code changed, and the `decision: D-249` line stays. The new comment matches the code. No other place states what the fix altered.

## Notes outside this review

- M-1 of the first review (`tests/sim/rule-pick-data.test.mjs:80`): the orchestrator says slice 10 repairs it and adds `feed` to the growth of „Jedzenie”. That also answers the first item of *Declined to judge* there. Not checked by me in the plan.
- M-2 of the first review (the *Verification* of D-1091, D-1093, D-380, D-363) stands; it blocks nothing.

## Declined to judge

Nothing set aside in this range.

## Checks

| Check | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/feed.test.mjs` | 19 pass, 0 fail |
| `node --test --test-name-pattern="a loop on a map" tests/sim/feed.test.mjs` on the trial break (copy) | 0 pass, 1 fail, as it should |
| `npx prettier --check` and `npx eslint` on `tests/sim/feed.test.mjs` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, the two announced D-466 quotations only |

Not run: any other test file (only this one changed), `npm test`.

## Reaches beyond the dispatch

`dist/browser/sim/loop.js` and `understanding.js`: to build the trial break.

## Working copies

`.runs/review-9/` in the worktree held the copy of `dist/` and `tests/sim/` and the script of the break; removed. No tracked file changed.

## Unread material

None. The findings file, the fix report, the fix method and the fix diff were read whole.

## Searches not found or unclear

none
