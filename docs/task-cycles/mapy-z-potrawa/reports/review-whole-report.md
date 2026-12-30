FAIL 82adf9b75d6a561a5dd663a5ee6c5806798dffd8

Reviewed: `git diff a146ca244...HEAD`, with the unreviewed fix 4d46006e1 and the merge of main in 82adf9b75.
Counts: 1 blocking (Important), 3 Minor, 1 out of scope.

## Findings

### Critical

None.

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

### Out of scope

5. **Older layouts may lose trees to the fog too.** `FOREST_AT_CROSSROADS` has trees on lines 88-99. Even in clear weather, line 93 and farther is at full fog. I did not look at that map in the game.

## What holds

- **Map row:** it is as the task asks, apart from the stick stock: 9 in place of 11, the one-number change the task allows, inside the bound 8-12.
- **Fix 4d46006e1:** correct. It changes one number and the literal of that number in one test. Recorded result, seeds 1-500: 62.6 % with the soup against 30.6 % without, ratio 2.05; the map can be solved and is harder than its opener.
- **Dishes in the balance instrument:** the code follows To do 5 and D-1292. I found no caller that misses the dish handling.
- **The two merged sides:** they hold together. Both new programs take 15 pieces, the capacity of a new character, and none buys "Mocne plecy". The selected tests pass on the merged head.

Two things to keep in view, neither a finding:

- The ratio 2.05 is close to the required 2 and was measured before the merge. The comparison run ordered on the merged head decides it; it was in progress when I looked.
- 9 was picked from a probe of 8, 9 and 10, which the author says openly. The request has to state the change from 11 to 9.

## Declined to judge

- The answers of the day adviser that wait for the human's confirmation: that is the task's own state.
- The ratio on the merged head: the run had not ended.

## Parts neither checked nor named

none

## Checks the product gives this review

- **Mutation testing (Stryker):** not run. `guidelines/testing.md` asks for it for a change of simulation rules; this change is data, balance-instrument code and tests.
- **Short check of the new map:** run by the author on e85ad8c9a (stick stock 11; 64 %, solvable), not repeated on the stock of 9 nor by me. The comparison on 4d46006e1, seeds 1-500, also reports the map as solvable.
- **Full gate and `tests/browser/`:** not run, left to CI as the handoff says. The list of CI runs of the branch showed only `measure-progression` runs, no run of the gate.

## Checks run

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings, 154 info |
| `python -B .the-way/task-cycle/change_file_sizes.py a146ca244 HEAD` | exit 0, 30 files, +438 lines |
| `git -C .the-way rev-parse HEAD` against the gitlink | same commit, d1746f451 |
| `diff` of the two copies of the skill `loop2-balance` | same |
| `npm ci` (through the queue) and `npm run build` in my copy of the head | both finished and the built files were used; exit codes not recorded |
| `node --test --test-concurrency=2` on the files named below | exit 0, 450 passed, 0 failed, 33 s |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, 0 over a threshold |
| `node scripts/scene-stills.mjs --layout forest5` | wrote the picture; the full row is in it |
| `review-whole-fog.mjs <root of a built checkout>` | the fog table of finding 1 |
| Pixels of `entry-computer.png` | no tree in the middle of the background |
| Break: `driedBerry` out of `keepsOut` of the new map | 2 tests of `kept-out-items` fail, as they should |
| Break: `<` for `<=` in `staysUncooked` | 4 tests of `dishes` fail, as they should |

Test files run: in `tests/sim` data, former-names, kept-out-items, order-data, map-run-tiles, content-identifiers, and those matching land-bounds, map-landscapes and rule-faults-reference; in `tests/balance` dishes, fingerprint, craftwork, craftsman-start; in `tests/view` scene-landscape, map-lines, end-window-lines, region-strips, strip-lines, scene-frost-contrast, drawings-list.

Not run: the game in a browser. I judged the scene from the author's screenshots and the computation. Free memory was read before the test run (14.98 GB), but not before each build and break run.

Commands over 15 minutes: none.

## Reaches beyond the dispatch

- `.claude/skills/loop2-scene-art/SKILL.md`, section on landscapes, `src/browser/view/stage-light.ts`, `scene-depth.ts` and the fog tokens in `tokens.css`: to judge the new layout.
- The author's four screenshots, downloaded from the public repository of screenshots, and the mock-up the task names: the same reason.

## Working copies

- `.runs/review-whole/head`, a worktree of the head: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole`: removed.
- Kept beside this report: `review-whole-fog.mjs`, `the reviewer's still picture of the layout with the full row (kept beside the working record only)`, `the screenshot of the scene with no row of saplings (computer layout, kept beside the working record only)`.

The reviewed worktree is clean and on the same head.

## Unread material

- **Decisions:** the index of my selection gave 67 decisions in full and 309 by heading. Opened as entries besides: D-187, 449, 466, 468, 542, 553, 621, 622, 1023, 1092, 1161, 1164, and the new D-1290, D-1291, D-1292.
- Read in part: D-448 and D-477, their long rationale and Rejected lines cut off.
- Bearing on the change and read only as the index gives them: D-64, 133, 136, 314, 327, 379, 427, 428, 429, 438, 495, 496, 982, 1029.
- **Invariants:** 82 of 162 selected; a short stretch of that selection, around `former-identifiers`, may have gone unread between two readings.
- **Glossary:** not read.
- **Guideline files:** none unread of coding, coding-balance-instrument, coding-content-data, testing and styleguide-browser-view.

## Searches not found or unclear

- No test and no rule of the layouts that takes the fog into account.
- No CI run of the gate on this branch in the list of runs I read.
