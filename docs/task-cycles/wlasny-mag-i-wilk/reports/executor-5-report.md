# Report — executor of slice 5: mage 1 in parts, plain and in the kaftan

**Status:** done

**Commit:** `2244c2fe` feat: :sparkles: add mage 1 of our own, plain and in the kaftan (base `45970759`). Not pushed.

## Files

| File | Lines |
|---|---|
| `assets/sprite-sources/mage-1/body.png`, `start.png`, `kaftan.png` | new, 192 × 288 px, cells of 48 × 48: one row for each part, one column for each drawing |
| `assets/sprite-sources/mage-1/parts.json` | +216 |
| `assets/sprite-sources/mage-1/frames.json` | +522 |
| `assets/sprite-variants/characters/elementalMage/1/` and `1-kaftan/`: `idle.png`, `run.png`, `bend.png`, `death.png` | new, written by the script |
| the same directories: `variant.json` | +8 each, written by the script |

No obsolete output stood in the variants' directories.

Pictures for the review, beside this report:
- `a picture of the frames, kept only in the working record`: every frame, idle, run, bend, death plain and then the same in the kaftan, near hand point magenta, far hand point green;
- `a picture of the frames, kept only in the working record`: the same without the marks.

The far hand point falls behind another part in `run` 3 (behind the near arm: both points fall on 33,57) and in `death` 4, 5 and 6 (behind the head). The marks are drawn on top all the same.

## Drawings

Names as commit 79135d51 gives them: torso upright, leaning, stooped; head level, bowed, raised; both arms straight, slanted, bent, folded; both legs straight, ahead, behind, bent. No drawing was needed that the commit has no name for. The four sheets use every drawing but the far arm's `folded`.

## Measured

Rows and columns count from 0, both ends inclusive. "Kaftan" stands only where the kaftan's figure differs.

| Frame | Size | Columns | Rows | Near hand | Far hand |
|---|---|---|---|---|---|
| idle 1 | 25 × 31 | 20–44 | 33–63 | 25,57 | 39,57 |
| idle 2 | 25 × 31 | 20–44 | 33–63 | 25,58 | 39,58 |
| idle 3 | 25 × 30 | 20–44 | 34–63 | 25,58 | 39,58 |
| idle 4 | 25 × 30 | 20–44 | 34–63 | 25,57 | 39,57 |
| run 1 | 26 × 30 | 21–46 | 34–63 | 23,57 | 43,57 |
| run 2 | 25 × 32 | 22–46 | 32–63 | 26,56 | 44,54 |
| run 3 | 29 × 30 | 18–46 | 34–63 | 33,57 | 33,57 |
| run 4 | 25 × 32 | 22–46 | 32–63 | 34,54 | 40,56 |
| run 5 | 25 × 31 | 22–46 | 33–63 | 26,57 | 44,55 |
| run 6 | 26 × 32 | 21–46 | 32–63 | 23,55 | 43,55 |
| bend 1 | 34 × 30, kaftan 33 × 30 | 21–54, kaftan 22–54 | 34–63 | 33,59 | 41,60 |
| bend 2 and 4 | 27 × 31, kaftan 26 × 31 | 23–49, kaftan 24–49 | 33–63 | 33,58 | 43,58 |
| bend 3 | 25 × 31 | 20–44 | 33–63 | 25,57 | 39,57 |
| death 1 | 28 × 29 | 15–42 | 35–63 | 30,50 | 40,56 |
| death 2 | 27 × 32, kaftan 26 × 32 | 22–48, kaftan 23–48 | 32–63 | 32,51 | 43,56 |
| death 3 | 28 × 29 | 22–49 | 35–63 | 26,61 | 43,60 |
| death 4 | 34 × 27 | 22–55 | 37–63 | 42,58 | 46,55 |
| death 5 | 37 × 25 | 18–54 | 39–63 | 42,57 | 46,54 |
| death 6 | 37 × 24 | 18–54 | 40–63 | 30,53 | 46,54 |

Against spec decision 6, plain and in the kaftan: standing 30–31 rows high and 25 columns wide (asked 29–34 and 21–29), inside columns 16–47 and rows 30–63, the middle at 32.5 (asked within one column of 32); running and bending no higher than row 32 (asked 29); the lowest pixel on row 63 in all 40 frames; counts 4, 6, 4, 6; the figure falls to the right and lies inside the frame.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `node scripts/mage-sprites.mjs` | 0 | ten files written; `git status --short` then listed only the files of *Change* |
| `npm test -- tests/mage-sprites.test.mjs` | 0 | 31 pass, 0 fail, the case of the committed variants among them |
| the `readDrawingVariants` command of the slice's *Checks*, word for word | 0 | `1` and `1-kaftan`: bend 64 64 4, death 64 64 6, idle 64 64 4, run 64 64 6 |
| `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure` on the four sheets of `1` | 0 | the table above |
| the same on the four sheets of `1-kaftan` | 0 | the table above |
| `node docs/task-cycles/wlasny-mag-i-wilk/reports/executor-5-probe.mjs` | 0 | see below |
| `node_modules/.bin/prettier --check assets/sprite-sources/mage-1/parts.json assets/sprite-sources/mage-1/frames.json assets/sprite-variants/characters/elementalMage/1/variant.json assets/sprite-variants/characters/elementalMage/1-kaftan/variant.json` | 0 | all formatted |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | 1 | 2 errors: `application-build-drawings` and `drawings-server-access` are cited by no test. The reports of executors 1 and 2 give the same two; I did not run it on this slice's base |

Previews of every sheet, plain and in the kaftan, were looked at as strips at 4 and 6 times the size, and the drawings changed after each look. No animated preview was watched: the motion is judged from the strips.

Not run, as the handoff says: the whole test set and any browser. No test was written: the slice adds drawings alone, and the case of the committed variants, left failing by slice 4, now passes. Its failing run is slice 4's; I did not repeat it.

## Own-work check

The requirement most likely missed: room for the other clothes and at least 5 rows of each leg seen while standing (spec decision 2). The script does not check it. `executor-5-probe.mjs` counts it on the committed materials:
- rows seen while standing, plain and in the kaftan alike: near leg 5 (59–63), far leg 6 (58–63). The near leg stands exactly on the limit, and the count includes the boots and the outline;
- space around the bare head at least 11 pixels on every side in all three drawings (asked 4); space behind the bare torso at least 17 (asked 8);
- every edge pixel of all 40 frames is in the outline colour `#15161d`;
- no pixel equals the pixel at the same place of today's mage.

**Walk:** none. The change alters no behaviour in the running game: the variants show only on the drawings page, which does not work on this branch yet.

## Choices

- **Lying figure:** the torso is `stooped` without a turn, the head `raised` turned three times, the legs `straight` turned three times. Rejected: the torso `upright` turned three times, which the split commit describes for lying on the front. On this wide body it gave a block 15 rows thick with both boots one above the other. If wrong, two frames of the recipe change and no drawing.
- **Kneeling** is `bent` turned three times, as the split commit says.
- **Run:** frames 1 to 4 hold both steps, so the four the game shows close into a loop; frames 5 and 6 are a second push off the far leg that leads back to frame 1.
- **Feet stay in place** while bending and in the first frame of dying: the base moves back and the legs are shifted forward by up to 2 pixels.
- **Eyes** are closed in the head `bowed`, which serves both looking down and dying, and open in `raised`. The final death frame therefore shows open eyes, one pixel each.
- **One set of drawings for both arms and both legs,** except `straight`, which the draft had drawn for each side; the far one is in the dark shade.
- **`folded` drawn for the far arm too,** though no frame uses it, because the split commit names it for both arms.
- The committed `parts.json` replaces the draft's form with the one the script reads.

## Reach beyond the dispatch

- `README.md`, section "The mage made of parts": whether it states anything the new files change. It already describes them.

**Working copies:** previews and helper scripts stood in `.runs/executor-5/`, removed. The drawing code is kept in `.runs/drawing-code/mage-1/` (`parts.mjs`, `heads.mjs`, `frames.mjs`, `shapes.mjs`, `build.mjs`); it reads `.runs/mage-drafts/mage-1/drawing.mjs` and `.runs/drawing-code/mages/lib.mjs`. `node .runs/drawing-code/mage-1/build.mjs` writes the materials again; `parts.json` then needs prettier. It draws its previews into `.runs/executor-5/` unless another folder is named.

**Other places that state what changed:** none. Searched `sprite-sources` and `elementalMage/` outside the foundation, the scripts and the tests: only `README.md` lines 32 and 40, both still right.

**Unread material:** `guidelines/styleguide-browser-view.md`, read in part: the list of headings and the section "The screen of a map run"; the rest is about controls and screens.

**Searches not found or unclear:** none
