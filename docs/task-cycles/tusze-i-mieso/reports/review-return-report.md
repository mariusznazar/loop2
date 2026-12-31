PASS e50abc1451604bf17e87d8a63fb7e609833c1df7

Review of the return step, range `fe072a83d..e50abc145` (one commit, 30 files). Critical: 0. Important: 0. Minor: 3. Out of scope: 0.

## Critical

none

## Important

none

## Minor

1. **A few places still state the room in pieces.** The author's search missed them, and his report says its own check does not cover other wordings.
   - `tests/sim/trip.test.mjs:293`, title "warnings compare desired pieces and the height of the backpack to the map": D-188, quoted under it, compares places.
   - `tests/sim/dismantle.test.mjs:5-6`, "the backpack of the runs below holds 10 pieces at most": the doc comment at line 43 of the same file was changed to places and this one was not.
   - `tests/sim/kept-out-items.test.mjs:198`, "15 pieces asked for in all": compared with an entry cap, which counts places.
   - `tests/view/chest-leave.test.mjs:100`, edited here to "The chest and its counter count all things": the counter counts places (D-184), so a carcass counts 5.
   - Why it matters: a reader of these tests meets the old rule. The assertions and the code are right; every thing in these cases takes one place.
2. **An edited comment is still too long.** `tests/sim/saved-game-fixture.mjs:82` has 123 characters. The report says the three long comments were rewrapped; here the overlong line only moved down by one. The two others are fixed. No check of the product fails on it.
3. **The renamed unit exemplar does not tell places from pieces.** `tests/sim/traits.test.mjs:112`, D-85 and `guidelines/testing.md:551` now say "the places of all items together", but its data hold only things of one place, so the case passes also when `backpackCount` counts pieces. The behaviour itself is held elsewhere (`tests/sim/places.test.mjs:97`, 2 hides of 5 places and 3 sticks give 13). A carcass in the exemplar would make its title true by its own data; that would also touch the sums 15, 7 and 0 which the *Rationale* of D-85 names.

## The entries against the code

- **D-992:** "as many places as the chest holds" agrees with D-50, D-64 and `chestCapacity` 60. The altered part is held by `tests/sim/camp-programs.test.mjs`, "at the camp the stock takes up to 60 and the campfire up to 1440, on a map 50 and 120", opened: it asserts the maximum 60 at the camp. The two tests in `tests/sim/` that quote the sentence to its end carry the new wording; `tests/view/camp-programs.test.mjs` quotes it only up to the 60.
- **D-85:** the title agrees in the entry, in `guidelines/testing.md` and in the test, so the case its *Verification* names as a violation (a case renamed while the guidelines keep the old name) does not occur. Which case is the exemplar stays an agent's comparison, as its *Verification* says.
- **`backpackIsFull`:** the new comment is true; `backpackCount` returns `placesTaken`.
- **The author's note on D-305 (meat and „Opraw”):** confirmed in `src/browser/sim/rule-faults.ts:272-288`; where no rule gathers the item the supply is null and no lack is given.
- **The author's note on D-289, D-306, D-311 and D-515:** confirmed; each names its part about „Opraw” or a thing of several places as unchecked in *Verification*, with examples.
- **Search repeated:** "pieces of all items" has no hit left; the one hit of "as many pieces as" that bears on a stock, `balance/engine.mjs:124`, counts pieces of a kind and is right. In `src/`, `balance/`, the skills and the guidelines I found no statement of room in pieces.
- **Behaviour:** every changed line of a `.ts` or `.mjs` file is a comment or a test title; no assertion, no product code and no invariant test changed. That no walk was made is therefore right.
- No reserved choice, no screenshot in the range, no code made to pass a test.

## Declined to judge

- The older rows of *Foundation entries* and D-1310 to D-1315 against the code: outside this range; judged in the review of the whole change.

## Checks run

| Check | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `git status --short` before and after | 0 | the given head; clean |
| `node --test --test-concurrency=2` on `tests/sim/`: `traits`, `loot`, `discovery`, `free-places`, `over-limit`, `gather`, `camp-pick`, `camp-programs`, `chest-leave`, `saved-game-pieces`, `places`, `trip`; 18 GB free; the built game that stood in the worktree | 0 | 264 of 264 pass, 4 s |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `npx prettier --check` on the changed `.ts` and `.mjs` files | 0 | clean |
| filter of the diff for changed lines that are neither a comment nor a test title | — | none |

Not run: the full gate (CI's); the other 13 touched test files, ESLint and the type check (only comments and titles changed; the author's report gives exit 0 for the test files and ESLint, and says the type check was not run). No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `.the-way/task-cycle/skill/return_step.md` and `return-handoff.md`: what the step owed.
- `review-fix-whole-report.md`, part of `review-whole-report.md`, the end of `cycle.md`: the Minor findings the step was to answer.
- D-64, D-184, and by passage D-289, D-305, D-306, D-311, D-515: the claims of the author's report.
- `src/browser/sim/rule-faults.ts`, `character.ts`, `revealing-events.ts`: the same.

## Working copies

`.runs/review-return/` in the worktree held one test log; removed. No worktree or clone was made.

**Unread material:** `guidelines/testing.md` and `guidelines/coding.md` were not read whole; the dispatch names no guideline file. I read the changed lines of the first and searched the second for its rule on comments.

**Searches not found or unclear:** none.
