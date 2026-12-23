PASS 8853bbae

Review of the fix of slice 5, range `2f6c9cd8..8853bbae` (one commit, 3 files), against `review-5-findings.md`.

## Findings of the file

**1 (Important), rows of the near leg and the vanishing trousers: fixed.** Counted on a tree of 8853bbae, the same plain and in the kaftan:

| Idle frame | Near leg | Far leg |
|---|---|---|
| 1 and 4 | 5 rows, 5 trouser pixels | 6 rows, 5 trouser pixels |
| 2 and 3 | 5 rows, 4 trouser pixels | 6 rows, 5 trouser pixels |

The trousers stay in sight through the whole standing loop. The near leg still stands exactly on the limit of 5.

**2 and 3 (Minor), the unequal steps of the run and the shallow full bend: remain,** unfixed as the cycle gives for Minor findings. They block nothing.

## What the fix itself could have broken

No new finding, Critical, Important or Minor.

- The shifts are of 1 pixel, within the limit of 2, and frame 1 still shifts nothing.
- The motion of breathing remains: arms down, then the head, then the arms up again, one row at a time. Lowered arms open no hole, bare no more skin and leave every edge pixel in the outline colour. Judged from still frames.
- The bounds of standing hold: 25 px wide, 30-31 high, columns 20-44, rows 33-63, in both variants.
- All sheets of mages 1 and 2 equal, pixel by pixel, what the script joins at this commit, and hold only `IHDR`, `IDAT` and `IEND`.
- The fix touches no script and no test, so nothing in it is made to pass one.
- No other place in the repository states the old shifts: searched `README.md`, `guidelines`, `src`, `scripts`, `tests` and `assets` for "breath" and `sprite-sources/mage-1`.

## Declined to judge

- Mage 2, commit 2f6c9cd8: it is the base of the range, not part of the fix.

## Checks

| Check | Result |
|---|---|
| `node reviewer-5-idle-legs-probe.mjs <tree of 8853bbae>` | exit 0, the table above in its lines "committed" |
| `node fix.mjs`, kept as `reports/reviewer-5-fix-probe.mjs` (its imports expect the tree in `copy/` beside it) | exit 0: 0 differing pixels in 16 sheets; edges, holes and skin of the idle frames of mage 1 as above |
| `sheet-frames.mjs measure` on both `idle.png` of mage 1 | exit 0, sizes above |
| The eight standing frames looked at, 5 times the size | trousers in sight in each |

Not run, as the dispatch says: any Node test. `tests/mage-sprites.test.mjs` stands on the executor's run. No browser was opened and no animated preview watched. No check ran longer than 15 minutes.

**Reach beyond the dispatch:** none.

**Working copies:** a tree of 8853bbae, a script and a picture stood in `.runs/reviewer-5/`, removed. The probe is kept in `reports/`. I changed no file of the worktree.

**Unread material:** none

**Searches not found or unclear:** none
