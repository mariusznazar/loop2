# Report — executor of slice 2, wolf 3

**Status:** done

## Files and commit

Commit 30ab62b6, "feat: :sparkles: add wolf 3 of our own as a variant of the wolf", on 84ad7d09. Five new files in `assets/sprite-variants/creatures/wolf/3/`: `idle.png`, `run.png`, `bite.png`, `death.png` (binary) and `variant.json` (8 lines added, 0 removed).

## What was drawn

The wolf is drawn by code: outlines as curves, legs and tail as tapering strokes, pointed tufts along the edges, a pose for each frame. A letter grid then becomes PNG through `grid.mjs to-png`. The drawing code opens no picture. Today's files were opened only to measure and compare.

- **Proportions:** between 1 and 2, broadened by fur: a high mane from the nape over the withers, a deep shaggy chest, a fringe of fur under the belly, a full hanging tail with a dark tip.
- **Outline:** none. Every edge pixel takes the darkest shade of its own material.
- **Shades:** fur, mane and pale fur have five each, the far legs four.
- **Detail:** tufts of fur shade the body, mane and tail; they move with the body from frame to frame.
- **Colour:** warm ash-grey with a violet-grey mane and a cream muzzle, chest and paws.
- **run:** a gallop: gathered, push-off, stretched, landing in front, hind legs swinging in. A paw stands on the bottom row in each frame, as the bound on the lowest pixel asks, so no frame is wholly in the air.
- **bite:** idle, crouch with ears back, lunge with the jaw open and a paw raised, jaws shut low, recovery with teeth shown.
- **death:** head thrown up, front collapses, down, lies flat; eyes closed throughout.

## Measured numbers (`sheet-frames.mjs measure`; columns and rows are half-open)

| Frame | width × height | x | y |
|---|---|---|---|
| idle 0 | 62 × 32 | 1–63 | 0–32 |
| run 0 | 62 × 29 | 2–64 | 3–32 |
| run 1 | 62 × 31 | 2–64 | 1–32 |
| run 2 | 63 × 30 | 1–64 | 2–32 |
| run 3 | 64 × 29 | 0–64 | 3–32 |
| run 4 | 63 × 29 | 1–64 | 3–32 |
| bite 0 | 62 × 32 | 1–63 | 0–32 |
| bite 1 | 63 × 26 | 1–64 | 6–32 |
| bite 2 | 63 × 30 | 0–63 | 2–32 |
| bite 3 | 64 × 29 | 0–64 | 3–32 |
| bite 4 | 63 × 28 | 1–64 | 4–32 |
| death 0 | 60 × 30 | 4–64 | 2–32 |
| death 1 | 64 × 23 | 0–64 | 9–32 |
| death 2 | 63 × 19 | 1–64 | 13–32 |
| death 3 | 63 × 14 | 1–64 | 18–32 |

Against spec decision 6: the lower edge is 32 in all 15 frames; standing 62 × 32 lies in 57–64 × 27–32, at the upper limit of the height; the left edge in `idle` and `bite` is 0 or 1; the first frame of `bite` equals `idle` pixel for pixel; `sink` is left out.

## What was compared

Standing figures filled with one colour, side by side (`.runs/drawing-code/wolf-3/sil.png`), and the pixels only one of two standing figures covers:

| Against | Covered by either | By one only | Same colour at the same place |
|---|---|---|---|
| today's wolf | 1265 | 394 | 0 |
| wolf 1 | 1254 | 291 | 0 |
| wolf 2 | 1185 | 299 | 0 |

- **Today's wolf** has a thin level tail and a smooth back; wolf 3 has a mane standing above the back, a ragged belly and a thick hanging tail.
- **Bear:** much taller, a block with round ears and no visible tail.
- **Fox:** smaller, with thin legs and a tail level with its back.
- **Wolves 1 and 2** (`three.png`, on the scene's forest): 1 has the black outline and plain areas, 2 the thin legs and slim tail, 3 the mane, fur texture and no outline.

My judgement: it reads as a wolf and differs from all five by outline alone. The bear and the fox were compared by eye, not by a pixel count. The human judges the look.

## Checks

Each was run on its own, with no pipe.

| Command | Exit code | Result |
|---|---|---|
| `node --input-type=module -e "import { readDrawingVariants } from './scripts/drawing-variants.mjs'; for (const v of readDrawingVariants('assets/sprite-variants', { characters: { elementalMage: ['idle', 'run', 'bend', 'death'] }, creatures: { wolf: ['idle', 'run', 'bite', 'death'] }, things: {}, props: [], landscapes: {} })) console.log(v.label, v.files.map((f) => [f.part, f.width, f.height, f.frames].join(' ')).join(', '))"` | 0 | labels `1`, `2`, `3`; the last with 64 × 32 and idle 1, run 5, bite 5, death 4 |
| `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprite-variants/creatures/wolf/3/idle.png#64 assets/sprite-variants/creatures/wolf/3/run.png#64 assets/sprite-variants/creatures/wolf/3/bite.png#64 assets/sprite-variants/creatures/wolf/3/death.png#64` | 0 | the table above |
| `node .claude/skills/loop2-scene-art/preview.mjs --scale 5 --crop 0,60,210,60 --out .runs/executor-2/three.png --put assets/sprite-variants/creatures/wolf/1/idle.png@4,80#0/64 --put assets/sprite-variants/creatures/wolf/2/idle.png@72,80#0/64 --put assets/sprite-variants/creatures/wolf/3/idle.png@140,80#0/64` | 0 | the three standing wolves side by side, looked at |
| `git status --short -uall`, before the commit | 0 | the five files alone |
| `git status --short`, after the commit | 0 | clean |
| `node --test --test-concurrency=3 tests/drawing-variants.test.mjs` | 0 | 16 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | 1 | 2 errors: `application-build-drawings` and `drawings-server-access` are cited by no test |
| the same command with the five files not staged, so that git tracks what the base tracks | 1 | the same 2 errors, so they are not this slice's |
| `node own.mjs`, from the directory of the drawing code | 0 | the comparison and edge numbers of this report |

Not run: the full tests, `npm run drawings`, `npm run build` and any browser, as the handoff rules. No test was written: the slice adds pictures and no behaviour.

**Own-work check.** The requirement most likely to be missed was "no outline, the edge being the darkest shade of its own material". `own.mjs` read every pixel with an empty neighbour in the 15 finished frames: of 2885, all but 58 hold the darkest shade of the fur, mane, pale fur or far legs, and those 58 hold the darkest shade of the nose (47) or the mouth (11). No pixel is half-transparent. An earlier run found 14 nose pixels in a lighter shade at the edge; they were corrected.

**Walk through the product:** none. The game does not take these files, and the drawings page does not work on this branch yet.

## Choices

- **Ash-grey with a violet-grey mane.** Rejected: a colour near wolf 1 or 2, which would blur the row. Cost if wrong: the colour table at the head of `wolf3.mjs`.
- **The mane and tail were enlarged after a first version**, whose outline stood closest to wolf 2 (235 of 1117 pixels by one only, now 299 of 1185). Cost if wrong: a few numbers in `wolf3.mjs`.
- **Death lies on the belly**, as wolves 1 and 2 do. Rejected: on the side, which needs a separate drawing of the body. Cost if wrong: one or two frames.
- **The dark edge along the back** is the mane's darkest shade, `#332f38`, which follows the spec but is dark enough to look like a line in places at high zoom. Cost if wrong: that one colour.

## Other sections

- **Reaches beyond the dispatch:** `src/browser/AGENTS.md`; the slice 1 report, `executor-1-report.md`, for its method and form.
- **Working copies:** `.runs/executor-2/` in the worktree, removed. The drawing code and three previews were moved first to `.runs/drawing-code/wolf-3/`; to run it, copy it to a directory directly under `.runs/` and run `node build.mjs 3` there, which writes over the committed files.
- **Other places that state what changed:** none. No new search was made: slice 1 searched the tracked files that name `sprite-variants`, and this slice adds one more label of the same kind.
- **Unread material:** `guidelines/styleguide-browser-view.md` — read lines 1–861 and the headings of the rest; the section "The screen of a map run" was not read. Everything else named was read whole.
- **Searches not found or unclear:** none
- **Problems observed:** none beyond the foundation check above.
