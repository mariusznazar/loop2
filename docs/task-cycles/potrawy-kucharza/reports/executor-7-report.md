# executor-7 — Slice 7, the drawings of the pot and the ladle

**Status:** done

## Files and commits

Commit `d2e0a6e99` — feat: :sparkles: draw the cooking pot and the ladle of the cook

- `assets/sprites/held-pot.png` — new, 15 x 13 px, 1 frame, 8 colours taken from the pictures of the furnace, the hearth stone and the bowl.
- `assets/sprites/held-ladle.png` — new, 26 x 15 px, 2 frames of 13 x 15 (frame 0 straight, frame 1 slanted down and forward), 4 colours of wood.
- `README.md` — +1 -1, both names in point 2, own drawings.
- `tests/view/icons.test.mjs` — +2, both in `PACK_OF_SPRITE` as own drawings.

No row in `held-things.ts` or `things-doings.ts`; no movement uses the pictures (outside this slice).

For Slice 8, grips in cell pixels (each checked opaque): pot `{cell: 0, grip: {x: 7, y: 0}}` for both `straight` and `slanted` (the top of the bail; it looks the same both ways); ladle `straight {cell: 0, grip: {x: 6, y: 1}}`, `slanted {cell: 1, grip: {x: 2, y: 2}}`.

## The three checks of the skill

Images (in `reports/`): `a screenshot of the pot on the scene, kept in the task's working directory`, `a screenshot of the pot on the scene, kept in the task's working directory`, `a screenshot of the pot on the scene, kept in the task's working directory`. The pot there is hung over the fire of the campfire by a place chosen for the preview only; where it stands in the game is Slice 8's and Slice 22's.

1. **Scale**, figure boxes of `sheet-frames.mjs measure`: standing cook 20 x 33, standing mage 22 x 34, pot 15 x 13, ladle straight 5 x 15, ladle slanted 12 x 14, bowl (existing) 12 x 8, campfire 31 x 23 to 27. Judged: the pot is a small pot beside the fire and the cook, the ladle is a little under half his height.
2. **Colours**, `contrast.mjs` on both files, against forest snow `#bccae5`, forest trees `#0c4448`, dead zone ground `#77706c`, and campfire stone, flame `#ffd65c` and `#a81614` (`fire.png@4,22`, `@16,18`, `@10,16`). Highest ratio of the pot's colours per sample: 11.19, 4.27, 3.80, 7.14, 13.22, 2.76; lowest 1.54, 1.10, 1.01, 1.02, 1.82, 1.01. Ladle highest: 8.81, 4.27, 2.99, 7.14, 10.41, 2.96; lowest 1.54, 1.26, 1.01, 1.25, 1.82, 1.15. Judged from the previews: each sample has a colour of the shape that stands out (the dark outline on snow and at the flame, the light rim or wood against trees and stones); the bail of the pot is faint against the dark trees and the red of the flame is the weakest ground for both.
3. **Cover:** the pot lies over the upper part of the flame; hung as in the preview the lower flame and the ring of stones stay seen. The ladle's bowl reaches just past the pot's rim on the right and does not hide the pot's shape. The cloud of dust beside it covers nothing of them.

## Checks

- Test first: `node --test --test-concurrency=2 tests/view/icons.test.mjs` with the two files added and not yet listed — exit 1, the sprite-credits assignment test naming `held-ladle.png` and `held-pot.png`.
- `python the shared test queue script -- npm run build` — exit 0 (14 GB free before it).
- `node --test --test-concurrency=2 tests/view/icons.test.mjs` — exit 0, 58 of 58.
- `python -B tests/invariants/test_sprite_file_content.py` — exit 0, 6 tests.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (run with all files added to git).
- `npx prettier --check tests/view/icons.test.mjs README.md` — exit 0; `npx eslint tests/view/icons.test.mjs` — exit 0.
- `node .claude/skills/loop2-scene-art/contrast.mjs` — exit 0 on both files; a first call with a wholly transparent sample (`fire.png@2,26`) ended with exit 1 and was repeated without that sample.
- `grid.mjs to-png`: the first pot grid gave a warning of two pixels with no neighbour (the bail); the grid was corrected and the final one gives none.
- Full suite: not run (the cycle's).

## Own-work check

Requirement most likely unmet: "each in the drawings a held thing needs" — a held thing needs `straight` and `slanted`, each a cell and a grip on a drawn pixel. Check: the alpha of the three grip pixels above read with `image.mjs` — 255, 255, 255. The turns of a movement are not checked here; no movement exists yet.

## Walk

The slice alters no behaviour a user sees: the two pictures are not loaded or drawn by the game or the drawings page while no data names them; `npm run build` copies both into `dist/`. No cases walked. Left to later slices: task item 10 (the cook stands at the fire and stirs in the pot) — Slice 8 (movement) and Slice 22 (shown at the campfire, and its walk).

## Choices

- Iron pot with a bail and two small feet, so it reads both hung and standing; rejected: a copper pot (lost against flame and logs). Cost if wrong: one picture redrawn (D-415).
- Wooden ladle; rejected: an iron one (merges with the iron pot). Same cost.
- One frame for the pot, two for the ladle; rejected: a tilted second pot frame that no movement asks for. Cost if wrong: a second cell appended.
- A band of broth colour inside the pot's mouth, neutral for both dishes; rejected: a colour per dish (two pictures).

## Reaches beyond the dispatch

- `.claude/skills/loop2-scene-art/*.mjs`, `scripts/mage-sprites.mjs`, `scripts/cook-sprites.mjs` — to compose the standing cook for the scale check (the skill gives `--standing` for the mage only).
- `src/browser/sim/data/held-things.ts`, `things-doings.ts`, `scene.ts` (campfire, dust) — to match the shape of held things and place the previews.
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md` — as the method asks.

## Working copies

`.runs/executor-7/` (grids, a compose script, previews, logs) — removed; three preview images kept in `reports/`.

## Other places that state what changed

Searched the list of sprite files and of held things: `README.md` point 2 and `tests/view/icons.test.mjs` `PACK_OF_SPRITE`, both changed. A search for "held thing(s)", "things a hand holds" and `DOING_THINGS` over tracked files found only texts on how held things work, none listing the pictures or counting them. Nothing else to change; no code taken over.

## Unread material

none

## Searches not found or unclear

- The skill `loop2-scene-art` gives no command that writes a standing cook for the scale check (`--standing` exists for the mage alone).

## Follow-up: a second variant for the human's choice

The human picks the drawings of things. The committed `held-pot.png` and `held-ladle.png` are variant 1. No tracked file changed, no commit, no build; the existing `dist/` was only read.

All under `.runs/show/`:

- `cook-stirring-variants.png` — variants 1 and 2 side by side, each at twice the frame (the computer layout's scale) and six times, with the pot and both ladle drawings alone.
- `held-pot-variant-2.png` — copper bucket-shaped pot with a pointed bail, 15 x 13, grip (7,0).
- `held-ladle-variant-2.png` — metal ladle with a hooked handle and a deeper bowl, 26 x 15, two frames of 13, grips (6,1) and (2,2) of frame 1.
- `pot-2.txt`, `ladle-2.txt`, `make.mjs` — the grids and the script of the picture. They are kept because the picture is to be shown.

Same canvases and grips as variant 1 (alpha 255 at each grip), so swapping one in replaces the PNG alone (copy it over `assets/sprites/held-pot.png` or `held-ladle.png`).

The pose in the picture is a mock-up put together from the cook's parts, on the forest still picture without the scene's light; the movement and the place of the pot at the fire are Slice 8's and Slice 22's. `grid.mjs` warns of one lone pixel in the ladle's hook (10,1) and of the pot's one-pixel diagonal bail; both are meant.

**Recommendation: variant 1.** Its round dark belly with two feet and a thick bail reads as a cooking pot and stands apart from the flame and the snow. Variant 2's copper is close to the flame's colours, its thin bail nearly vanishes and its straight sides read more like a bowl or a bucket.
