PASS cf415d2c3f7fe5c2c6f4dc8f04430f909971150d

Review of the fix of review 17, range fcc3d1fd..cf415d2c. Findings file: `reports/review-17-report.md`.

## Findings of the review

- **Finding 1 (Important): fixed.** `src/browser/sim/data/ready-hands.ts:160`: in ready frame 11 of the mage the blade now comes out right under the fist, goes on from the pose of frame 10 and leaves the beard free, bare and in a full dress. The seen part of the sword covers 41 of its 66 pixels (24 to 29 before) and begins 4 pixels from the hand's point (5 to 6 before).
- **Finding 2 (Minor): not fixed, as dispatched.** It blocks nothing.

**The limit of 4 in place of 3: accepted.** My report said that every other picture has at most 3 and did not say that the pose it proposed measures 4; the author's measure is right and mine confirms it. The pixel between fist and guard is the edge of the beard, as the comment of the constant says. The limit does its work: with the old pose put back, `weapon-hand.test.mjs` fails and names frame 11 in all four outfits and nothing else. The limit is not taken from the code under test, and no code of the product was made for the test.

## New findings in the fix diff

None. The test is stricter than before (the seen part, and every outfit in the ready frames and the movements); no check was weakened. The blow and the throw stay checked bare only, as before.

## Declined to judge

None.

## Checks

| check | result |
| --- | --- |
| `npm test -- tests/view/weapon-hand.test.mjs` | exit 0 |
| `npm test -- tests/ready-hands.test.mjs` | exit 0 |
| `npm test -- tests/view/held-things.test.mjs` | exit 0 |
| `node reports/review-17-gap.mjs`, all 312 pictures | 4 in frame 11 of the mage, at most 3 in every other |
| the old pose put back in a copy of the built code, `weapon-hand.test.mjs` | exit 1, names `11` in bare, fiberTunic, leatherTunic, furTunic |
| `executor-17-mage-dying-fixed.png` looked at, frames 9 to 13, bare and in a full dress | held by the hilt in each |

Not run: the game in a browser (composed frames only, by the scene's own functions); lint, types, `npm run drawings` and the full gate, which rest on the author's report or the cycle's own run. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-17`, with a worktree of the head in `wt/`: both removed.

## Unread material

None of the fix. For the guideline files, as in `review-17-report.md`.

## Searches not found or unclear

None.
