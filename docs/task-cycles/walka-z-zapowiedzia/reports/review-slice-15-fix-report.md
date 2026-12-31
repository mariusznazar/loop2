PASS 7c9dc393b89947fe12751cc13ce03a7300aaf7ec

# Review of the fix of Slice 15, range `86d73760f..7c9dc393b`

## Findings of the findings file

**1. The sign of a move does not stand over the head: fixed.**

- Place: `OVER_THE_HEAD = { along: 0.2, up: 1.55 }` in `src/browser/sim/data/fight-effects.ts`.
- The probe `reports/review-slice-15-probe.mjs`, run on a build of `7c9dc393b` (its label "as committed" now means this commit): every sign pixel lies over the creature's box columns on wolf (columns 5..20), bear (6..21) and fox (10..25), no pixel overlaps any effect sign, and the top line on screen is 72, 46 and 74.
- The author's closer-camera previews (`reports/executor-15-preview-{wolf,bear,fox}-close.png`): each sign stands over the head above the stars, inside the frame, clear of the mage, and reads against the trees.
- The test now holds what its name says: every sign pixel in the front half of the box and above its top. I broke the place four ways, each time after a build: `along: -2`, `along: 0.8`, `up: 1` and the old `{ along: -0.2, up: 1.25 }`. The case failed each time with "wolf: blow not over the head".
- The false sentence of the comment ("the one place that clears...") is gone, and the new comment agrees with the code and the probe.

## New in the fix diff

None, at any grade. The fix holds no branch or value made for a test's input: the place is one constant for every creature and kind.

## Contested findings

None.

## For the orchestrator (outside the fix diff, no finding in the product)

- The plan still says "beside the place of the stars": the *Goal* of Slice 15, and the *Goal* of Slice 33, which has the styleguide write "its place beside the stars". The sign now stands above the stars, so Slice 33 should say that. A search of `src`, `tests`, `guidelines`, the two skill directories and `foundations` found no product file that states the old place.
- On the bear the sign stands well above the head (author's note, seen in the preview). It still reads as the bear's.

## Declined to judge

- The two failing cases of `tests/view/fight-effects.test.mjs` (`slow`, `blowCut`): unchanged by the fix, Slice 17.
- The sign in lunges, crouches and falls, and its shift with `sunk`: Slice 22.

## Checks run

In a worktree of `7c9dc393b` (`.the-way` at `d1746f45`):

| Command | Result |
| --- | --- |
| `heavy.py -- npm ci`, `heavy.py -- npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` on `tests/view/icons.test.mjs`, `icon-credits.test.mjs`, `fight-effects.test.mjs`, `scene-pictures.test.mjs`, `game-icon.test.mjs` | exit 1: 76 of 78 pass; the two cases above |
| `node reports/review-slice-15-probe.mjs` from the built root | above |
| Four breaks of the place, each with `heavy.py -- npm run build` and `node --test --test-name-pattern="stands over the head" tests/view/fight-effects.test.mjs` | the case failed every time |
| Viewed the three closer-camera previews | above |

In the reviewed worktree, read-only: `python -B .the-way/elements/common/foundation_check.py`, exit 1, 131 errors, none naming `fight-effects`.

Not run: the two invariant tests of icon and sprite content (the fix changes no picture file), the container sprites test, the full gate. I did not run prettier or eslint; the author reports both passed. No check ran longer than 15 minutes.

## Reach beyond the dispatch

- A search for the wording of the old place across product files, for WAY-420.

## Working copies

`.runs/review-slice-15/` (worktree `head`, logs): removed, `git worktree prune` run. The reviewed worktree is unchanged.

## Unread material

none. `fix.md`, the findings file and the author's report were read whole.

## Searches not found or unclear

none
