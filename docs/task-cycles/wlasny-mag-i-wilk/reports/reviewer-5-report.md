FAIL 2244c2fee274b8ef218a5e97ddfaa9eaeaae7abc

Review of slice 5, range `45970759..2244c2fe` (one commit, 15 files).

## Findings

### Critical

None.

### Important

**1. In two of the four standing frames the near leg shows 4 rows, not 5, and the trousers disappear.**

- Place: `assets/sprite-sources/mage-1/frames.json`, `idle`, frames 2 and 3 (`base` [32,57] with both legs shifted [0,-1]); so also `idle.png` of `1` and of `1-kaftan`.
- What is wrong: these frames breathe by lowering the torso by one row while the feet stay. The hem then covers the only row in which trouser colour shows. Spec decision 2 asks that while standing at least 5 rows of each leg stay visible below the starting clothes and below the kaftan, "so that leggings can be seen".

  | Idle frame | Near leg | Far leg |
  |---|---|---|
  | 1 and 4 | 5 rows, 5 trouser pixels | 6 rows, 5 trouser pixels |
  | 2 and 3 | 4 rows, 0 trouser pixels | 5 rows, 0 trouser pixels |

  The numbers are the same plain and in the kaftan. In frames 2 and 3 only outline and boot are left of either leg.
- Why it matters: the standing sheet is what Siedziba, Postać and the scene show most. The trousers blink out for half of its loop, and leggings, which take the trousers' place, would do the same. That is the case the rule exists for.
- The report's claim does not show it: "rows seen while standing" comes from `executor-5-probe.mjs`, which reads columns 0-63 of the sheet, that is frame 1 alone.
- Reading of the rule: the spec says "in the standing frame". I read it as every frame of standing, because decision 2 itself calls frame 1 "the first standing frame" and decision 6 measures "standing" over the sheet. On the narrower reading, frame 1 alone, the count passes at exactly 5; the blinking trousers remain.
- Evidence: `reports/reviewer-5-idle-legs-probe.mjs`, run as `node reviewer-5-idle-legs-probe.mjs <root of a tree of 2244c2fe>`. Its second half tries one repair that draws nothing: keep the base at [32,56] with unshifted legs in frames 2 and 3, and lower the arms (and in frame 3 the head) by a shift of 1. Every idle frame then has at least 5 rows and 4 trouser pixels on each leg. I counted rows only and did not judge how that motion looks.
- Contradiction: no

### Minor

**2. The two steps of the run differ in length.** `frames.json`, `run`, frames 1 and 3. In frame 1 the legs cross under the robe and the figure is 26 px wide; in frame 3 they spread and it is 29 px wide, with the back boot well behind the robe. The cause is that the near hip lies behind the far hip, and the shifts of 2 px do not make up for it. The four frames still read as a whole step with opposite arms and legs, so nothing is missed, but the gait may look like a slight limp. Judged from still frames.

**3. The full bend hardly lowers the figure.** `bend`, frame 1 against frames 2 and 3. The hat's top is on row 34 in the full bend and row 33 both in the half bend and standing, because the base is at row 56 in the full bend and 58 in the half bend: the hips drop, then rise again. The bend reads through the lean and the bowed head, which is enough to recognise it. A lower full bend would read better in the gathering loop.

## Declined to judge

- Whether the look convinces, beside mages 2 and 3: the human chooses.
- Boots drawn in the `body` layer, so that no gear place hides them: settled by the drafts of slice 3.
- D-271, which names the packs the game's mage comes from: the variants are not in the game, and the entry matters when a chosen one enters.

## Checked and found right

- **Output:** the committed sheets and both `variant.json` equal, pixel by pixel, what the script joins from the committed materials. No obsolete file stands in the two directories.
- **Bounds of decision 6,** measured again: standing 25 px wide and 30-31 high, columns 20-44, rows 33-63; running and bending no higher than row 32; lowest pixel on row 63 in every frame; counts 4, 6, 4, 6. The executor's table of sizes agrees.
- **Single frames:** bend is full, half, standing, half; the figure falls to the right, stays inside the frame and lies in the last one.
- **Parts:** six, each drawn whole, no arm on the torso. At most four drawings for a limb and three for torso and head. All names are those of 79135d51, and the shapes fit its descriptions. Each hand point lies inside the closed fist.
- **Layers:** the kaftan holds pixels in the torso's and arms' cells only. In the kaftan no robe shows and no loincloth shows in either variant.
- **Style 1:** two shades to a material, one-pixel near-black outline, no shadow, glow or time of day.
- **Not traced:** none of the 19 colours is in a sheet of today's mage or craftsman. The silhouette overlaps the craftsman's by at most 0.61 and today's mage's by at most 0.78, over small offsets.
- **Styleguide:** compared with the whole file. Only "The screen of a map run" reaches this change, with the first bend frame being the full bend, and it holds. The change has no control, colour token or screen.
- **Tests:** the slice changes no test and no invariant test. No code was written, so there is none made for a test.
- **Reserved choices:** none taken.
- **Executor's walk:** "none" agrees with the change, since no build of the game reads these directories.

## Checks

| Check | Result |
|---|---|
| `node probe.mjs` (kept as `reports/reviewer-5-figure-probe.mjs`; its imports expect the tree of 2244c2fe in `copy/` beside it) | exit 0: 0 differing pixels in 8 sheets; colours, hand points and leg rows as above |
| `node idle-legs-probe.mjs copy` | exit 0: finding 1 |
| `readDrawingVariants` on the committed variants | accepted, 64 x 64, idle 4, run 6, bend 4, death 6 for `1` and `1-kaftan` |
| Trust boundary: the same reader on crafted input in the copy | refused each: a `tEXt` chunk, bytes after `IEND`, a cut file, an extra `.svg`, a wrong frame count |
| Chunks of the 8 sheets and 3 layers | `IHDR`, `IDAT`, `IEND` only, nothing after |
| `sheet-frames.mjs measure` on the eight sheets | exit 0, numbers above |
| Pictures looked at: the executor's two, and my own of the materials, idle, run and death | findings 1 to 3 |

Not run, as the handoff says: the full gate, any browser, any Node test; `tests/mage-sprites.test.mjs` stands on the executor's run. The motion was not seen moving. `foundation_check.py` was not run; the executor's result stands.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `scripts/mage-sprites.mjs` and `scripts/mage-materials.mjs`: to know what the script already refuses.
- Commit 79135d51, `figure-parts.ts`: the names and descriptions of the drawings.
- `.runs/mage-drafts/looks.md`, first 80 lines: the look of mage 1.

## Working copies

All stood in `.runs/reviewer-5/` (a tree of 2244c2fe in `copy/`, scripts, pictures, a copy of the styleguide with its table padding squeezed) and were removed. Kept in `reports/`: the two probes.

The reviewed worktree was not changed by me. During the review `git status` once showed `assets/sprite-sources/mage-1/parts.json` as modified and later clean, which I take to be the other agent; I judged the commit.

**Unread material:** none

**Searches not found or unclear:** "in the standing frame" of spec decision 2 does not say whether it means the first frame or all four; see finding 1.
