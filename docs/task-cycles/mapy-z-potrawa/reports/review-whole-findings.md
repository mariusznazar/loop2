# Findings of the review of the whole change (round 1)

From reports/review-whole-report.md, in the reviewer's words. Reviewed head 82adf9b75.

### Important

**1. The row of saplings in the background cannot be seen in the game.** Blocking, within the task. Slice: none (the task has no slices); it comes from commit 84fc92c47.

- **Place:** `src/browser/sim/data/scene-landscape.ts:174`, `FOREST_OF_SAPLINGS`, the layout `forest5`.
- **What the task asks:** To do 4 wants a dense young forest: a row of low young trees in the background, a few nearer at the sides, and an empty clearing in the middle. The mood follows variant a) of `the main checkout's .runs/refine/mapa-z-potrawa/makiety/pora_i_pogoda.png`, where the row runs across the whole frame.
- **What the player sees:** two groups of trees at the sides, and bare sky and snow between them.
- **Why:** the fog has the colour of the sky. It starts at the farthest prop line, 122, and thickens with distance (`fogOf`, `src/browser/view/stage-light.ts:182`). The map's weather, `lightSnow`, has a fog strength of 0.045. The share of fog on each line of the layout, computed from the built data and `depthOfLine`:

  | Line | Trees | Fog, light snow | Fog, clear weather |
  |---|---|---|---|
  | 92 | 7 | 1.00 | 1.00 |
  | 93 | 3 | 1.00 | 1.00 |
  | 99 | 8 | 1.00 | 0.73 |
  | 100 | 7 | 0.99 | 0.66 |
  | 109 | 2 | 0.40 | 0.27 |
  | 110 | 2 | 0.36 | 0.24 |
  | 111 | 1 | 0.32 | 0.21 |
  | 112 | 3 | 0.28 | 0.19 |

  So 25 of the 33 trees are drawn in the colour of the sky. The 8 that remain all stand at the sides (x 30-110 and 240-308).
- **Evidence in the running game:** the author's own screenshot `entry-computer.png`. In columns 135-215 of the scene, lines 60-100, the darkest pixel is (109, 104, 133): only sky and snow. In columns 30-120 of the same lines the darkest is (23, 27, 30), a tree. Eleven trees of the layout stand in columns 134-221. The layout has not changed since that screenshot.
- **Why it passed unseen:** `node scripts/scene-stills.mjs --layout forest5` shows the full row, because a still picture has no fog. No test of the layouts knows the fog: "at least a tenth of each standing thing shows" counts covered pixels only. The author's report marks the scene "an empty clearing with saplings on both sides: right" and does not say that the row is missing. The skill `loop2-scene-art` warns of fog on things farther than line 106 and asks for a look at a frame of the running game.
- **Weight:** the look is one of the task's listed deliverables, and it is what sets this map apart from the other maps of Las; the task itself names "z daleka przypomina inne mapy lasu" as the weak point of the choice.
- **Direction of a fix, not checked:** stand the row nearer, about lines 106-112, where the fog takes 0.28-0.55 in light snow. The layout rules leave room for that down to line 112 above the paths of the specks. Then take a new frame of the running game in both layouts, and look at the plaque points (30,72 and 264,72), the frost contrast and D-622 again. The fog tokens serve every map with light snow, so they are not the place to mend it.

### Minor

All within the task; none blocks.

2. **A count left behind.** `tests/view/map-lines.test.mjs:87`: the comment says "for all 43 maps of the data"; the data now hold 44.
3. **A comment over the wrong map.** `tests/sim/kept-out-items.test.mjs`, in `DATA_LISTS`: the new `forestSaplings` entry was put between the comment "Las — rozstaje lists only what can be eaten (D-1092) …" and the `forestCrossroads` entry it describes.
4. **Comment lines left unwrapped.** `balance/character.mjs:184` is 167 characters long and `balance/craftwork.mjs:244` is 129, where the comments around them wrap near 100-105.

