PASS 467cec9c

Review of the fix `cc71bc48..467cec9c` (e0a8323b, 467cec9c) of the ten Minor findings of the review of the whole change. HEAD is 467cec9c; the tree was clean before and after. The findings file holds Minor findings alone, so only a new Critical or Important finding could fail this review. There is none.

## Findings of the findings file

No finding was contested.

| # | Verdict | Evidence |
|---|---|---|
| 1a | fixed | The mutant `piece.wear > half` → `true` now fails `great-renewal.test.mjs` |
| 1b | fixed | The mutant `<` → `<=` now fails `summon.test.mjs` |
| 1c | fixed | The mutant that drops `summon` now fails the new case „jeszcze nieodkryte: grzyb” |
| 1d | fixed | An event added on success, and one on refusal, each fail `summon.test.mjs` |
| 2 | fixed, except one place (Minor 1) | 35 entries changed, each in *Verification* alone. I compared the changed clauses with the tests that hold them; see below |
| 3 | fixed | The header of `branch-actions.ts` names the hex grid |
| 4 | fixed | Both tests lay a map that suppresses the tree and assert `true`; the title of the paw-kick case follows |
| 5 | fixed | The three comments name the throw |
| 6 | fixed | The case lays a map of its own under a new key and deletes it; no map of the data is changed |
| 7 | **remains** (Minor 2) | The last fight is still one the game cannot make |
| 8 | fixed | Both tests of D-290 quote its second paragraph |
| 9 | fixed | The new case of `discovery-band.test.mjs` asserts the whole sentence of the band |
| 10 | fixed | The comments are re-wrapped |

## Findings in the fix

### Critical, Important

None.

### Minor

1. **D-147, *Verification*, still says that no test holds "the knife that a throw takes out of the backpack".** `tests/view/combat-line.test.mjs:498` holds exactly that: it asserts „Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca kamiennym nożem: niedźwiedź 46/70”, the very example the entry gives as a pair. The clause belongs with the tests, and the pair's example goes. A remainder of finding 2. Within the task.
2. **`tests/sim/saved-game-fixture.mjs`, last fight: the fix put one impossible fact in place of others.**
   - The second strike with the stick now has `broke: true`. A stick breaks at 8 blows, and the count returns to 0 when one breaks. The first strike broke its stick, so the second strikes with a fresh one, leaves it at 1 blow and cannot break it. The probe `reports/review-whole-b-stick.mjs` shows it with the game's own `struck`.
   - The earlier values `broke: false` and `wear: { stick: 1 }` were right for that strike. But the stick then stays in the main hand, so the throw of the club that follows is refused. The record needs another order of turns, such as the throw into the hand that the first break left empty.
   - The creature's health in turn 2 also reads 14 after the burning and 18 after the character's action. That stood there before the fix.
   - The message of e0a8323b and the fix report say the fight is one the game can make, and it is not. The reader accepts the record, so the test still holds the shape of the saved game. No behaviour is affected. Remainder of finding 7. Within the task.

## What I checked of finding 2

- A comparison of the two versions of `foundations/decisions.md`, entry by entry, shows no change outside *Verification*, so no binding sentence moved.
- I matched the clauses moved to `tests:` with tests by their titles, and read the bodies where the title did not settle it: D-58, D-71 (the loot of the last combat minute, in `held-items.test.mjs`; the meal), D-120, D-121, D-141, D-147, D-300, D-310 and D-367. I did not prove each clause by a mutant.
- I found no part of a binding sentence that lost its pair of examples with no test to hold it (WAY-419).
- What still says "no test holds" about the new actions I found true, apart from Minor 1.

## Declined to judge

- `tests/sim/warm-meal.test.mjs`: its quotation of D-71 also speaks of clothing wearing, which that case does not assert. The fix report names it and D-71 lists that part as unheld. Outside the fix.

## Checks

| Check | Result |
|---|---|
| `npm run build` and `npm run typecheck` | exit 0 |
| Printed source without comments, cc71bc48 against 467cec9c, for the 9 changed files of `src` | identical: comments only |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `npx prettier --check`, `npx eslint` on the changed files of `src` and `tests` | clean; exit 0 |
| `node --test --test-concurrency=2` on the changed test files and every test file that reads the saved-game fixture, through the queue | exit 0, 307 pass, 0 fail, about 4.5 min |
| Mutations by hand in a compiled copy (5) | all caught |

Not run: `npm test` and the whole gate (forbidden, CI is the gate); the `progression` measurement (the human's signal); StrykerJS (no logic changed); a browser (nothing on the screen changed). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

`src/browser/sim/wear.ts` for the rule of breaking; `tests/view/combat-line.test.mjs`, `tests/view/scene-picture.test.mjs`, `tests/sim/held-items.test.mjs` and `tests/sim/clothing.test.mjs` for what the *Verification* claims.

## Working copies

`.runs/review-whole-b` (logs, probes, a compiled copy for the mutations): removed. Kept beside this report: `review-whole-b-stick.mjs`; to run it, put it in a directory directly under `.runs/` of the built worktree.

## Unread material

Of the 35 changed entries I read whole D-143, D-147, D-773, D-774 and D-775; of the others, the word diff of *Verification*. The findings file, the fix report and the diff of `src` and `tests` were read.

## Searches not found or unclear

none
