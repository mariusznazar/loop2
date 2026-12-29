PASS e10c8c8a4c5863884b73f5a3c7e1690ca020d0d4

# Review of the fix of the findings of the whole change

Range `bb366ff5e..e10c8c8a4`, one commit. F1 and Minor 1 to 9 are fixed. The fix broke nothing I found: 0 blocking, 1 Minor, 0 outside the task.

## Each finding

| Finding | State | Evidence |
|---|---|---|
| F1 | fixed | `mealSentence` judges the meal against the clothing alone. My probe on the new head: clothing 45, 50 and 69 with meal and brew tells the meal and not the brew, as D-450 gives; at 70 it tells neither; at 19 both; the meal's sentence stays last. The new case (tunic 45, meal, brew) pins the number, the missing brew and the last sentence. |
| Minor 1 | fixed | The five faults put in by hand again: each now fails exactly one of 296 tests, a different one each time; baseline 0 failures. |
| Minor 2 | fixed | Both cases start a real cooking and let a wolf break it through `advanceMinutes`, with the attack asserted first. Pieces, practice, generator and used embers are checked after it. |
| Minor 3 | fixed | The comment on the numbers of a piece stands over `PieceNumberName` again. |
| Minor 4 | fixed | The four places cite D-376, D-1026 and D-1023; the header of `cooking-start.test.mjs` too. |
| Minor 5 | fixed | Both lines take their words from `dishWords`, with no-break spaces. |
| Minor 6 | fixed | The comment of `CampCharacter` says that the dish is lost on leaving. |
| Minor 7 | fixed | `dishBelow` stands in `NUMBERED`, and a new case holds its floor of 0. |
| Minor 8 | fixed | The line is gone from both files. `program-closed-lists.test.mjs` still cites the invariant. |
| Minor 9 | fixed | The comment names the items in the order of the list, the dishes included. |
| Minor 10 | not part of this fix | left to the return step |

## New finding

1. **Minor.** `src/browser/sim/types.ts:128`, the comment of `cookPot`, cites D-1024 (the fire) for the three portions of the big pot, which D-1026 states. It is of the same kind as Minor 4, but I had not named it there. The fix report names it as left. It blocks nothing.

The fourth fault (any action uses the try on a map) cannot happen through the game, since only a cooking asks for the embers at its start. The test therefore also asks `campfiresStarted` directly, which its comment says. That is sound.

## Changed tests of invariants

Only the two citations of `program-closed-lists` removed for Minor 8. No expectation was weakened; the strings of the dish line changed for the no-break spaces.

## Declined to judge

none

## Checks run, on a working copy of the head

| Check | Exit |
|---|---|
| `npm ci`, `npm run build`, through the queue | 0, 0 |
| `node --test --test-concurrency=2` on 12 files of `tests/sim` and 6 of `tests/view`, through the queue | 0, 528 pass |
| `npx prettier --check`, `npx eslint` on the 15 changed files | 0, 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `review-whole-explain.mjs`, with its import paths set to the working copy | 0, as under F1 |
| `review-whole-mutants.mjs`, five faults by hand, through the queue | 0, as under Minor 1 |

No check took more than 15 minutes. Not run: `npm test` (CI on the pull request is the gate), the rest of the tests, the size test (the author reports exit 0), a mutation run (excluded by the dispatch), a browser: nobody has looked at the no-break line on a phone width, and `overflow-wrap: anywhere` still lets a line too wide for its cell wrap.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-fix-whole/` held a worktree of the head, logs and a copy of the probe. Removed. The faults were made only in the `dist/` of that copy.

## Unread material

The guidelines and decisions were read in the review of the whole change and not again; what that report lists as unread stays unread. `carried-document-40.mjs` and the files outside the fix were not opened.

## Searches not found or unclear

none
