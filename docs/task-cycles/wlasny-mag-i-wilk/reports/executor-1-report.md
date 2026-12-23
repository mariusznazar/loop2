# Report — executor of slice 1, wolves 1 and 2

**Status:** done

## Files and commit

Commit 84ad7d09, "feat: :sparkles: add wolves 1 and 2 of our own as variants of the wolf", on 706b2019. Ten new files, 16 lines added, 0 removed (8 in each `variant.json`; the PNG files are binary):

- `assets/sprite-variants/creatures/wolf/1/` — `idle.png`, `run.png`, `bite.png`, `death.png`, `variant.json`
- `assets/sprite-variants/creatures/wolf/2/` — the same five

## What was drawn

Both wolves are drawn by code written for this slice: outlines given as curves, legs and tails as tapering strokes, a pose for each frame, turned into a letter grid and then into PNG by `grid.mjs to-png`. The drawing code opens no picture. Today's files were opened only to measure, to compare and to look at them side by side.

- **1:** slate-grey, low, large head, thick neck, short legs. Closed one-pixel outline in `#15161d`. Two shades of each material (fur, pale fur). Large plain areas.
- **2:** brown, long thin legs, narrow muzzle, tucked belly, hanging tail. One-pixel outline in a dark shade of what it encloses (fur `#45312a`, pale fur `#6b5442`, back line `#30221f`, far legs `#34251f`). Three shades of the fur and of the pale fur. Accents: the dark line of fur along the back, the dark tail tip, pale legs.
- **run:** a gallop: gathered, push-off, stretched, landing in front, hind legs swinging in. A paw stands on the bottom row in each frame, as the bound on the lowest pixel asks, so no frame is wholly in the air.
- **bite:** idle, crouch with ears back, lunge with the jaw open and a paw raised, jaws shut low, recovery with teeth shown.
- **death:** head thrown up, front collapses, down, lies flat. Eyes closed throughout.

## Measured numbers (`sheet-frames.mjs measure`; columns and rows are half-open)

| Frame | 1: width × height, x, y | 2: width × height, x, y |
|---|---|---|
| idle 0 | 63 × 32, 0–63, 0–32 | 63 × 32, 0–63, 0–32 |
| run 0 | 62 × 30, 1–63, 2–32 | 62 × 29, 1–63, 3–32 |
| run 1 | 63 × 32, 0–63, 0–32 | 62 × 31, 1–63, 1–32 |
| run 2 | 63 × 32, 0–63, 0–32 | 64 × 29, 0–64, 3–32 |
| run 3 | 63 × 30, 0–63, 2–32 | 64 × 28, 0–64, 4–32 |
| run 4 | 63 × 29, 0–63, 3–32 | 63 × 28, 1–64, 4–32 |
| bite 0 | 63 × 32, 0–63, 0–32 | 63 × 32, 0–63, 0–32 |
| bite 1 | 61 × 26, 2–63, 6–32 | 63 × 27, 1–64, 5–32 |
| bite 2 | 63 × 31, 0–63, 1–32 | 63 × 28, 0–63, 4–32 |
| bite 3 | 63 × 27, 0–63, 5–32 | 64 × 30, 0–64, 2–32 |
| bite 4 | 63 × 29, 0–63, 3–32 | 63 × 27, 0–63, 5–32 |
| death 0 | 59 × 30, 3–62, 2–32 | 57 × 28, 4–61, 4–32 |
| death 1 | 63 × 24, 0–63, 8–32 | 63 × 22, 0–63, 10–32 |
| death 2 | 63 × 20, 0–63, 12–32 | 64 × 16, 0–64, 16–32 |
| death 3 | 63 × 18, 0–63, 14–32 | 64 × 13, 0–64, 19–32 |

Against spec decision 6: the lower edge is 32 in all 30 frames; standing 63 × 32 lies in 57–64 × 27–32, at the upper limit of the height; the left edge in `idle` and `bite` is 0 to 2; the first frame of `bite` equals `idle` pixel for pixel in both.

## Compared with today's wolf, the bear and the fox

Standing figures filled with one colour, side by side (`executor-1/sil.png`):

- **Today's wolf** (63 × 31): its outline has a humped shoulder and rump and a thin level tail. Wolf 1 has a bigger head, a lower and flatter body, shorter legs and a thick short tail. Wolf 2 has a long narrow muzzle, a rising belly line, thinner legs and a tail hanging towards the ground. Of the pixels either figure covers, 371 of 1245 (wolf 1) and 405 of 1189 (wolf 2) belong to only one of the two. No pixel of either `idle` has today's colour at the same place.
- **Bear:** much taller, a block with a high back, no visible tail and round ears; both wolves are long and low with pointed ears and a tail.
- **Fox:** smaller, with a long tail level with its back; wolf 1 is far heavier, and wolf 2 is larger with a tail that hangs.

My judgement: both read as wolves and differ from each other, today's wolf, the bear and the fox by outline alone. Wolf 1 and today's wolf are the closest pair. The human judges the look.

## Checks

| Command | Exit code | Result |
|---|---|---|
| the slice's `readDrawingVariants` command | 0 | labels `1` and `2`, four files each, 64 × 32, counts idle 1, run 5, bite 5, death 4 |
| `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprite-variants/creatures/wolf/1/idle.png#64 assets/sprite-variants/creatures/wolf/1/run.png#64 assets/sprite-variants/creatures/wolf/1/bite.png#64 assets/sprite-variants/creatures/wolf/1/death.png#64` | 0 | the numbers of wolf 1 in the table above |
| `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprite-variants/creatures/wolf/2/idle.png#64 assets/sprite-variants/creatures/wolf/2/run.png#64 assets/sprite-variants/creatures/wolf/2/bite.png#64 assets/sprite-variants/creatures/wolf/2/death.png#64` | 0 | the numbers of wolf 2 in the table above |
| `node .claude/skills/loop2-scene-art/preview.mjs --scale 3 --out .runs/executor-1/scene-idle.png --put assets/sprites/wolf-idle.png@4,6#0/64 --put assets/sprite-variants/creatures/wolf/1/idle.png@4,50#0/64 --put assets/sprite-variants/creatures/wolf/2/idle.png@4,96#0/64` | 0 | today's wolf, 1 and 2 one under another; the same bytes as the `executor-1/scene-idle.png` I looked at; the directory was made again for this run and removed |
| `node .claude/skills/loop2-scene-art/preview.mjs --scale 3 --out .runs/executor-1/scene-run.png --put assets/sprites/wolf-run.png@4,6#0/64 --put assets/sprite-variants/creatures/wolf/1/run.png@4,50#0/64 --put assets/sprite-variants/creatures/wolf/2/run.png@4,96#0/64 --put assets/sprites/wolf-run.png@70,6#1/64 --put assets/sprite-variants/creatures/wolf/1/run.png@70,50#1/64 --put assets/sprite-variants/creatures/wolf/2/run.png@70,96#1/64 --put assets/sprites/wolf-run.png@136,6#2/64 --put assets/sprite-variants/creatures/wolf/1/run.png@136,50#2/64 --put assets/sprite-variants/creatures/wolf/2/run.png@136,96#2/64 --put assets/sprites/wolf-run.png@202,6#3/64 --put assets/sprite-variants/creatures/wolf/1/run.png@202,50#3/64 --put assets/sprite-variants/creatures/wolf/2/run.png@202,96#3/64 --put assets/sprites/wolf-run.png@268,6#4/64 --put assets/sprite-variants/creatures/wolf/1/run.png@268,50#4/64 --put assets/sprite-variants/creatures/wolf/2/run.png@268,96#4/64` | 0 | today's wolf, 1 and 2 one under another; the same bytes as the `executor-1/scene-run.png` I looked at; the directory was made again for this run and removed |
| `node .claude/skills/loop2-scene-art/preview.mjs --scale 3 --out .runs/executor-1/scene-bite.png --put assets/sprites/wolf-bite.png@4,6#0/64 --put assets/sprite-variants/creatures/wolf/1/bite.png@4,50#0/64 --put assets/sprite-variants/creatures/wolf/2/bite.png@4,96#0/64 --put assets/sprites/wolf-bite.png@70,6#1/64 --put assets/sprite-variants/creatures/wolf/1/bite.png@70,50#1/64 --put assets/sprite-variants/creatures/wolf/2/bite.png@70,96#1/64 --put assets/sprites/wolf-bite.png@136,6#2/64 --put assets/sprite-variants/creatures/wolf/1/bite.png@136,50#2/64 --put assets/sprite-variants/creatures/wolf/2/bite.png@136,96#2/64 --put assets/sprites/wolf-bite.png@202,6#3/64 --put assets/sprite-variants/creatures/wolf/1/bite.png@202,50#3/64 --put assets/sprite-variants/creatures/wolf/2/bite.png@202,96#3/64 --put assets/sprites/wolf-bite.png@268,6#4/64 --put assets/sprite-variants/creatures/wolf/1/bite.png@268,50#4/64 --put assets/sprite-variants/creatures/wolf/2/bite.png@268,96#4/64` | 0 | today's wolf, 1 and 2 one under another; the same bytes as the `executor-1/scene-bite.png` I looked at; the directory was made again for this run and removed |
| `node .claude/skills/loop2-scene-art/preview.mjs --scale 3 --out .runs/executor-1/scene-death.png --put assets/sprites/wolf-death.png@4,6#0/64 --put assets/sprite-variants/creatures/wolf/1/death.png@4,50#0/64 --put assets/sprite-variants/creatures/wolf/2/death.png@4,96#0/64 --put assets/sprites/wolf-death.png@70,6#1/64 --put assets/sprite-variants/creatures/wolf/1/death.png@70,50#1/64 --put assets/sprite-variants/creatures/wolf/2/death.png@70,96#1/64 --put assets/sprites/wolf-death.png@136,6#2/64 --put assets/sprite-variants/creatures/wolf/1/death.png@136,50#2/64 --put assets/sprite-variants/creatures/wolf/2/death.png@136,96#2/64 --put assets/sprites/wolf-death.png@202,6#3/64 --put assets/sprite-variants/creatures/wolf/1/death.png@202,50#3/64 --put assets/sprite-variants/creatures/wolf/2/death.png@202,96#3/64` | 0 | today's wolf, 1 and 2 one under another; the same bytes as the `executor-1/scene-death.png` I looked at; the directory was made again for this run and removed |
| `git status --short` | 0 | run again after the commit: prints nothing, the worktree is clean. The run before the commit, `git status --short -uall`, listed the ten files alone; its exit code was not recorded and it cannot be repeated without undoing the commit |
| `node --test tests/drawing-variants.test.mjs` | 0 | 16 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | 1 | 2 errors: `application-build-drawings` and `drawings-server-access` are cited by no test |

The two foundation errors name `foundations/invariants.md` and missing test lines, which this slice does not touch. I did not run the check on the base, so that they were there before is an inference.

Not run: the full tests, `npm run drawings`, `npm run build` and any browser (the handoff rules out the full gate and the browser). No test was written: the slice adds pictures and no behaviour, and the reader's tests exist.

**Own-work check.** The requirement most likely to be missed was the bounds of every frame together with `bite` starting on `idle`. The measure and a pixel comparison (`executor-1/own.mjs`) showed both kept.

**Walk through the product:** none. The game does not take these files, and the handoff says the drawings page does not work on this branch yet.

## Choices

- **Colours**, which the spec leaves open: slate-grey for 1 and brown for 2, so that they tell apart at a glance and neither is the fox's orange. Rejected: one colour for both, which would show the style alone. Cost if wrong: the colour table at the head of each drawing script.
- **Death lies on the belly**, as today's does, with the hind leg stretched back. Rejected: lying on the side, which needs a separate drawing of the body. Cost if wrong: one or two frames per wolf.
- **The drawing code is kept** in the ignored `reports/executor-1/`, since a correction or wolf 3 can start from it. Rejected: deleting it, which leaves only the finished pixels to edit. It is not committed. To run it, copy it to a directory directly under `.runs/`, then `node build.mjs 1` or `node build.mjs 2` from there; it writes over the committed files.

## Other sections

- **Reaches beyond the dispatch:** `src/browser/sim/data/scene.ts` (`SCENE_CREATURES`, `SCENE_FIGHT`), to see how a creature's frame stands at the mage; `assets/sprite-variants/README.md`; the names of the tests that mention the variants.
- **Working copies:** `.runs/executor-1/` in the worktree, removed. The drawing scripts and previews were copied to `reports/executor-1/` first; the letter grids were not kept, as `build.mjs` writes them again.
- **Other places that state what changed:** none. I listed the tracked files that name `sprite-variants` (two tests, `scripts/drawing-variants.mjs`, the part map, the invariants, the decisions) and did not reread each for a statement that no variant exists; the passages of them I had read state none.
- **Unread material:** `guidelines/styleguide-browser-view.md` — read only its list of headings and the section "The screen of a map run"; the rest covers controls, layouts and other screens. Everything else named was read whole.
- **Searches not found or unclear:** none
- **Problems observed:** none beyond the foundation check above.
