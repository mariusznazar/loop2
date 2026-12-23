PASS 6aa75d70356c04982d4d3288dd98bf4eb3793959

Review of slice 7, range `8853bbae..6aa75d70` (one commit, 15 new files, exactly those of the plan's *Change*). HEAD was the head given and the tree was clean.

## Findings

### Critical

None.

### Important

None.

### Minor

**1. One pixel of the bare torso shows below the kaftan in the stooped drawing.** `assets/sprite-sources/mage-3/kaftan.png`, cell [2,3], pixel 18,32.
- What: the body layer fills that pixel with the loincloth's edge shade `#83735f`, and the kaftan's bottom row starts one pixel further right. The pixel shows in `3-kaftan` in `bend` frame 1 (23,59), `death` frame 4 (23,59) and `death` frame 5 (23,62). The robe covers it in `3`.
- Why it matters: a worn thing should cover the body there. The grey-brown pixel stands beside the kaftan's own brown edge, so it is hard to see and no player would misread the figure. It would matter more if a later garment were drawn to the kaftan's outline.
- Fix: one more pixel of the kaftan's edge shade in that cell, then the script again.
- Evidence: `reports/reviewer-7-bare-probe.mjs`, run on a tree of the head, lists exactly these three places.

**2. In the last frame of the fall the head stands well above the body.** `assets/sprite-sources/mage-3/frames.json`, `death`, frame 6.
- What: the frame is 22 rows high. The head in its hood takes all of that height, while the body beside it is lower and the far arm is hidden entirely. The figure reads as lying, but as propped on its beard. The executor names the same thing.
- Why it matters: the scene stands on this frame after a death. It meets decision 6 (falls to the right, lies, stays inside the frame), so this is polish.
- Evidence: `sheet-frames.mjs measure` on `3/death.png`, and the sheet enlarged. Judged by eye.

## Declined to judge

- Whether the look convinces beside mages 1 and 2: the human chooses.
- Boots drawn in the `body` layer, so that no gear place hides them: settled by the drafts of slice 3.
- D-271, which names the packs the game's mage comes from: the variants are not in the game, and the entry matters when a chosen one enters.

## Checked and found right

- **Output:** the committed sheets and `variant.json` of `3` and `3-kaftan` equal what the script joins from the committed materials, pixel by pixel. So do those of mages 1 and 2, which the range does not touch.
- **Bounds of decision 6,** by a count of my own: standing 22 wide plain and 21 in the kaftan, 32-33 high, columns 21-42, rows 31-63; middle within one column of 32; running and bending no higher than row 30; lowest pixel on row 63 in all 40 frames; counts 4, 6, 4, 6. The executor's table agrees. Every frame is one connected figure.
- **Rows of each leg in every idle frame** (at least 5 required): 7 for both legs in all four frames, plain and in the kaftan. Trouser colour shows on both legs in each of them (at least 8 pixels), so nothing blinks out of sight.
- **Single frames:** `bend` is full, half, standing, half, with both hands near the ground in the first, and its height goes 28, 31, 33, 31. The first four `run` frames are a whole step with opposite arms and legs, and 5 and 6 lead back to 1. `death` falls to the right and stays inside columns 15-52.
- **Parts:** six, no arm on the torso; four drawings for a limb, three for torso and head, all under names of 79135d51 and matching its descriptions. Every hand point lies on a skin pixel of the fist. The first standing frame shifts nothing and no shift is over 2.
- **Room:** at least 4 pixels round each bare head and 8 behind each bare torso, from the box of each drawing in its 48 x 48 cell.
- **Layers:** the kaftan holds pixels in the torso's and arms' cells only; no robe or fur mantle shows in the kaftan. Bare torso shows only as finding 1.
- **Style 3:** no outline; the executor's edge script, repeated, finds 4322 edge pixels and none that is not the darkest shade of a material. Five shades to a material in the palette, folds, fur and trim are visible. No shadow, glow or time of day.
- **Not traced:** no colour is shared with the standing sheet of today's mage or craftsman. The best overlap of standing silhouettes over small offsets is 0.71 with today's mage, 0.64 with the craftsman, 0.73 with mage 1 and 0.70 with mage 2.
- **Styleguide:** compared with the whole file, since the executor read it in part. Only "The screen of a map run" reaches this change, with the first bend frame being the full bend, and it holds. The change has no control, colour token or screen, so the partial reading left no fault.
- **Tests:** the slice changes no test and no invariant test, and writes no code. No screenshot is among the commits.
- **Reserved choices:** none taken.
- **Executor's own-work check and walk:** the requirement it names, how the movements read, is the weakest place. "Walk: none" agrees with the change, since no build of the game reads these directories.

## Checks

| Check | Result |
|---|---|
| Joining the committed materials in a copy of the head and comparing with the committed sheets | exit 0, 0 differing bytes in the sheets of mages 1, 2 and 3 |
| Count of leg rows, frame boxes, connected parts, drawing boxes and hand pixels | exit 0, results above |
| `node docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-7-bare-probe.mjs <copy of the head>` | exit 0, three pixels, finding 1 |
| `readDrawingVariants` on the committed variants | accepted, `3` and `3-kaftan` among them |
| Trust boundary: the same reader on crafted input in a copy | refused each of seven: a `tEXt` chunk, bytes after `IEND`, a cut file, an HTML file named `.png`, an extra `.svg`, a wrong frame count, an unknown key in `variant.json` |
| Chunks of the 8 sheets and the 3 layers | `IHDR`, `IDAT`, `IEND` only |
| `sheet-frames.mjs measure` on `3/death.png` | exit 0, agrees with the executor's table |
| `reports/executor-7-edge.mjs` | exit 0 |
| Pictures looked at: the executor's hand points, all eight sheets and the three layers enlarged | findings 1 and 2 |

Not run, as the handoff says: the full gate, any browser, any Node test; `tests/mage-sprites.test.mjs` stands on the executor's run. I did not repeat Prettier or `foundation_check.py`. The motion was judged from still frames, not seen moving.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `scripts/mage-sprites.mjs` and `scripts/mage-materials.mjs`: how the parts are read, joined and turned.
- Commit 79135d51, `src/browser/sim/data/figure-parts.ts`: the names and descriptions of the drawings.
- `.runs/mage-drafts/looks.md`: the look and palette of mage 3.
- `reports/reviewer-6-report.md` and `reports/reviewer-5-idle-legs-probe.mjs`: to check the same faults here.

## Working copies

All stood in `.runs/reviewer-7/`: a worktree of 6aa75d70 in `copy/`, scripts, enlarged pictures, and a copy of the styleguide with its table padding squeezed. The worktree was removed and pruned, and the directory removed. The probe of finding 1 is kept in `reports/`.

**Unread material:** none

**Searches not found or unclear:** none
