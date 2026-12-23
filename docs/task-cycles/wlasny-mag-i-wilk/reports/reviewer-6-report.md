PASS 2f6c9cd818943b7a8d294c8695cc2d4702b7e067

Review of slice 6, range `2244c2fe..2f6c9cd8` (one commit, 15 new files, exactly those of the plan's *Change*). HEAD was the head given. I judged the commit; the working tree held another agent's changes to mage 1.

## Findings

### Critical

None.

### Important

None.

### Minor

**1. In the half bend the figure is taller than when it stands.** `assets/sprite-sources/mage-2/frames.json`, `bend`, frames 2 and 4.
- What: the highest row of the hat over the loop is 34, 29, 30, 29. The torso's base goes down by 2 rows in the half bend (row 54 against 52), but the hat of the head's `bowed` drawing reaches higher above the neck, so the tip ends one row above the standing one.
- Why it matters: this loop plays through the whole gathering, and the tip of the hat rises a little before the mage goes down. Row 29 is still within spec decision 6, and the bend reads clearly.
- Evidence: `sheet-frames.mjs measure` on `2/bend.png`; the executor's table gives the same rows.

**2. The bare `bowed` head is barely tilted.** `assets/sprite-sources/mage-2/body.png`, cell [1,4].
- What: the shared description of the drawings (79135d51) asks for the chin on the chest and the face turned down, a tilt of the whole head. Here the face stays upright with the nose pointing forward; the beard, the hair at the back and above all the hat carry the tilt.
- Why it matters: in the sheets of this slice the hat shows the bow well. A cap will replace the hat, and then the bow will rest on the bare head and the cap alone.
- Evidence: the body layer enlarged four times, `level` beside `bowed`. Judged by eye.

Both are appearance only, so neither blocks.

## Declined to judge

- Whether the look convinces beside mages 1 and 3: the human chooses.
- Boots drawn in the `body` layer, so that no gear place hides them: settled by the drafts of slice 3.
- D-271, which names the packs the game's mage comes from: the variants are not in the game, and the entry matters when a chosen one enters.

## Checked and found right

- **Output:** the committed sheets and `variant.json` of `2` and `2-kaftan` equal, pixel by pixel, what the script joins from the committed materials. The same holds for `1` and `1-kaftan`, which the range does not touch. No obsolete file stands in the directories.
- **Bounds of decision 6,** measured by a count of my own: standing 22 wide and 33-34 high, columns 21-42, rows 30-63, also in the kaftan; running and bending no higher than row 29; lowest pixel on row 63 in all 40 frames; counts 4, 6, 4, 6. The executor's table agrees. Every frame is one connected figure.
- **Rows of each leg in every idle frame** (at least 5 required):

  | | Near leg | Far leg |
  |---|---|---|
  | plain, frames 1 to 4 | 9, 8, 8, 9 | 11, 10, 10, 11 |
  | kaftan, frames 1 to 4 | 9, 8, 8, 9 | 9, 8, 8, 9 |

  Trouser colour shows on both legs in every one of them, at the least 3 pixels (near leg, frames 2 and 3). The blinking found in mage 1 is not here.
- **Single frames:** bend is full, half, standing, half, with both hands at the ground in the first; the first four run frames are a whole step with opposite arms and legs, and 5 and 6 lead back to 1; the figure falls to the right, stays inside columns 13-55 and lies in the last frame.
- **Parts:** six, each drawn whole, no arm on the torso; four drawings for a limb, three for torso and head, all under names of 79135d51. Every hand point lies inside the closed fist, seen pixel by pixel and in the executor's picture.
- **Room:** at least 4 pixels round each bare head and 8 behind each bare torso, from the box of each drawing in its 48 x 48 cell.
- **Layers:** the kaftan holds pixels in the torso's and arms' cells only. In no frame, plain or kaftan, does bare torso or bare leg show, and no coat or cape shows in the kaftan.
- **Style 2:** outline of one pixel in a dark shade of its material, three shades to a material, few accents; no shadow, glow or time of day.
- **Not traced:** no colour of the finished sheets is in a sheet of today's mage or craftsman. The best overlap of the standing silhouettes over small offsets is 0.72 with today's mage, 0.70 with the craftsman, 0.68 with mage 1; the wide hat and the cape tell it from the craftsman.
- **Styleguide:** compared with the whole file. Only "The screen of a map run" reaches this change, with the first bend frame being the full bend, and it holds. The change has no control, colour token or screen, so the executor's partial reading left no fault.
- **Tests:** the slice changes no test and no invariant test, and writes no code. No screenshot is among the commits.
- **Reserved choices:** none taken.
- **Executor's own-work check and walk:** the requirement it names, how the figure reads and moves, is the weakest place, and my findings lie there. "Walk: none" agrees with the change, since no build of the game reads these directories.

## Checks

| Check | Result |
|---|---|
| Joining the committed materials in a copy of the head and comparing with the committed sheets | exit 0, 0 differing pixels in the 8 sheets of mages 1 and 2 |
| Count of leg rows, frame boxes, connected parts, drawing boxes and bare pixels per frame | exit 0, results above |
| `readDrawingVariants` on the committed variants | accepted: `2` and `2-kaftan` 64 x 64, idle 4, run 6, bend 4, death 6 |
| Trust boundary: the same reader on crafted input in a copy | refused each of seven: a `tEXt` chunk, bytes after `IEND`, a cut file, an HTML file named `.png`, an extra `.svg`, a wrong frame count, an unknown key in `variant.json`; the untouched copy was accepted |
| Chunks of the 8 sheets and of mage 2's 3 layers | `IHDR`, `IDAT`, `IEND` only, nothing after |
| `sheet-frames.mjs measure` on `2/bend.png` | exit 0, finding 1 |
| Pictures looked at: the executor's, all eight sheets of mage 2 enlarged, the three layers enlarged | findings 1 and 2 |

Not run, as the handoff says: the full gate, any browser, any Node test; `tests/mage-sprites.test.mjs` stands on the executor's run. I did not repeat Prettier, the executor's edge script or `foundation_check.py`. The motion was judged from still frames, not seen moving.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `scripts/mage-sprites.mjs`: how the parts are joined and turned.
- Commit 79135d51, `src/browser/sim/data/figure-parts.ts`: the names and descriptions of the drawings.
- `.runs/mage-drafts/looks.md`: the look of mage 2.
- `reviewer-5-report.md`, `review-5-findings.md` and slice 5's probes: to check the same faults here.

## Working copies

All stood in `.runs/reviewer-6/`: a worktree of 2f6c9cd8 in `copy/`, scripts, pictures and a copy of the styleguide with its padding squeezed. The worktree was removed and pruned, the directory removed. No probe is kept: finding 1 is shown by the skill's own command and finding 2 by the committed picture.

**Unread material:** none

**Searches not found or unclear:** none
