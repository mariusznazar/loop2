PASS caf9d9d2208862f0da142e3bf82c9e59481fbf89

Review of the fix of the return step's review, range `3a3b7bf76..caf9d9d22`.

## The findings of the file

1. **D-1532, a test that changed no program through the game: fixed.** The test now edits through `inJourney` with `setProgram` and switches through `inJourney` with `switchProgram`, from a state that holds practice and loot, and compares both characters, the practice, threshold, distances, backpack and pieces for equality after each. In a copy of the build, each of these faults now makes it fail: the one of the first review (practice and threshold emptied on a change of the copy), the backpack emptied, and the practice emptied on a switch alone. The remaining gap is Minor finding A.
2. **D-447, no test and no pair for the screen Postać: fixed.** The new test draws that screen for a character with records 31 and 18 and finds neither number and none of the words; it carries the line D-447. With the built screen printing „Najdalej z powrotem” as a bare number under the name, it fails. The part is rightly off the unchecked list.
3. **D-200, a held part named as unchecked: fixed.** The part and its example are gone. The two parts that stay are the unchecked ones, and the new violating example, a rank bought for a travelling character while a manual map run goes on, goes against the sentence of D-200.

None is contested.

## Critical

None.

## Important

None.

## Minor (blocks nothing)

### A. The test of D-1532 starts from a threshold and a „Najdalej z powrotem” of 0

- **Place:** `tests/sim/journey-practice.test.mjs`, `setOff(game(THERE_AND_BACK), OVER_THE_BORDER)` in the test of D-1532.
- **What is wrong:** `practiceFrom`, `farthestBefore` and `farthestReturn` are all 0 there, so a change of the program that set one of them to 0 passes unseen. Shown in the copy: `inJourney` zeroing `practiceFrom` alone on a change of the copy, and zeroing `farthestReturn` of the team, each leave the file at 10 of 10.
- **Why Minor:** the comparison is there and catches any other change of these numbers, and the practice, the loot and „Najdalej” are held from values above 0. The product code touches none of these numbers at a change of the program.
- **Fix, if taken:** start from `game(THERE_AND_BACK, 1)` and walk with the same threshold.

## What the fix itself broke

Nothing found. The range has no product code and no value or branch made for a test. The renamed test is named nowhere else. No other tracked file states the changed *Verification* fields; the return step's own report is superseded by the fix report, which says so.

## Declined to judge

None.

## Checks

- `git rev-parse HEAD`: the head given; the worktree clean before and after.
- `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs tests/view/journey-records-card.test.mjs`, in my copy: 20 of 20 pass.
- The six deliberate faults named above, in the copied build: four caught, two not (finding A).
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `npx prettier --check` and `npx eslint` on the two test files: clean, exit 0.
- Not run: the full set and whole directories (the user's limit; CI runs the full set on this head, and I did not read its result).
- No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `.the-way/task-cycle/review/fix.md`: the method names it for the review of a fix.
- `dist/browser/view/character-screen.js`, by search: what the screen Postać draws.

## Working copies

- `.runs/review-return-2/w` (copies of `dist`, `src`, `tests`, `package.json`): removed with `.runs/review-return-2`.

## Unread material

none

## Searches not found or unclear

none
