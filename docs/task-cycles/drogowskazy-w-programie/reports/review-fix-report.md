PASS bb25ff4f4f7aa07d65c24396ddd1f19a5f81240d

Range reviewed: ef2ada77f..bb25ff4f4, one commit, ten files. The later merges, up to 76ab191fe, are not part of this review.

## The findings of the file

Evidence: `reports/review-fix-probe.py`, run on a build of the fix head. It breaks one place at a time and runs the tests that should notice. The unbroken build passes (168 tests).

| # | State | Evidence |
| --- | --- | --- |
| 1 | fixed | The old lessons at the carrying fail `carried-journey`; the old lessons at the reset fail `journey-opening`. Both new sentences stand in `decision:` lines; that no discovery is announced is asserted in both. |
| 2 | fixed | The distance made to read the farthest fails the new case of the way back. |
| 3 | fixed | First number 11 of either row, or 300 as the greatest of the farthest, fails `data`. |
| 4 | fixed | The pick of a land switched off, the pick of a direction switched off and the action's field without its direction each fail `rule-pick-view`. The cases press the cells of the mounted panel, as a player does. |
| 5 | fixed | The mutant that leaves no tile when all farther ones are known fails. |
| 6 | fixed | Each of the three conditions decides a minute from a group. A land that always reads as the forest fails it. *Verification* still names the turn back as unchecked. |
| 7 | fixed | Naming the first and third land fails. |
| 8 | fixed | `["forest"]` taken as a land fails. |
| 9 | fixed | The exception stands in D-443 and agrees with the code; without the exception in the code `view/journey-signposts` fails. |
| 10 | fixed | Read: `away` stands inside the list of optional fields. |
| 11 | fixed | Read: headers and titles say three conditions; no other place says two. |
| 14 | fixed | Read: the comment names „Jestem w” as the reader on a game map. |
| 15 | fixed | The line of D-1575 stands at the test, and the part left *Verification* with its two examples. |

None was contested.

## New findings in the fix

Minor: `tests/sim/journey-signposts.test.mjs:105`. The line of D-1575 quotes "On a game map „Idź” to the camp is not feasible, „Wędruj” farther from the camp goes anywhere", while this test shows the second half only. The first half is checked in `tests/sim/camp-walk.test.mjs`, in the case with the reason "nie ma tu obozu", which has no line of D-1575. Move that half of the quotation there. Blocks nothing.

No product code changed but one comment. Nothing in the diff passes a test without meeting its requirement, and no place was found that still states what the fix altered.

## Declined to judge

- The two merges after the fix and the move to saved-game version 56: another reviewer's.
- The failure of the first CI attempt in the test of the local start: outside the fix diff.

## Checks

- `tsc -p tsconfig.browser.json` on the fix head: exit 0.
- `python -X utf8 .runs/heavy/heavy.py -- python -X utf8 reports/review-fix-probe.py`, from the built tree: exit 0; unbroken passes, 14 breaks all noticed. Under 10 minutes.
- CI run 53151356682, read with `gh run view`: success at attempt 2, on 76ab191fe, not on the fix head itself.
- Not run: whole test sets and the foundation check on the fix head (CI ran them on the later head); no browser walk.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-whole/fix`, a detached worktree of bb25ff4f4 with a junction to `node_modules`: junction, worktree and folder removed. Kept: `reports/review-fix-probe.py`.

## Unread material

None of the dispatch. Of the fix report, the parts on the merges were read only to keep them apart.

## Searches not found or unclear

None.
