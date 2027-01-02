# Report: executor-2, slice 2 (The two signs over a head are drawn)

## Status

done

## Files and commits

Commit `d4e417c52` "feat: :sparkles: draw the two signs over a head on the camp picture" (base `b21ac834f`):

- `assets/sprites/camp-signs.png`: new, 22 x 11 px, 136 bytes. Cell 1 (x 0-10): plate 9 x 11, dark `#1c1814`, edge amber `#e8a838` (the value of `accent`), amber exclamation mark 1 px wide (rows 2-6, dot row 8). Cell 2 (x 11-21): triangle pointing down 9 x 6 on the bottom row, fill `#fbf4ea`, edge `#1c1814`. Each centred (1 px clear at each side), ground fully clear.
- `README.md`: +1 -1 (point 2: the camp picture stands at the top of Siedziba, the band of the clearing is the picture of the tutorial's windows; `camp-signs.png` among the own drawings).
- `tests/view/icons.test.mjs`: +1 -0 (`"camp-signs.png": OWN_DRAWING`).

Nothing in the game asks for the file. No picture of a pack is added or changed.

## Checks

- `npm run build` (before the tests, which import `dist/`): the output was cut to its last lines and its own exit code was not recorded (the `exit 1` printed after it is that of the failing test run below); the tests that import `dist/` then ran and passed.
- `node --test tests/view/icons.test.mjs`, png added, no origin yet: exit 1, 46 pass, 1 fail, the failure naming `camp-signs.png` with no pack assigned (the expected first failure).
- the same after the README and test edit, and again before the commit: exit 0, 47 pass.
- `python -B tests/invariants/test_sprite_file_content.py`: exit 0, 6 tests OK.
- `node --test tests/png-check.test.mjs`: exit 0.
- `node_modules/.bin/prettier --check tests/view/icons.test.mjs`: exit 0; `node_modules/.bin/eslint tests/view/icons.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py` (not in this slice's Checks): exit 1, 27 errors; the lines read are "quotation stands in no binding sentence of `D-389`" in view tests; none names `README.md`, `icons.test.mjs` or `camp-signs`. I did not run it on the base. By my reading these come from the foundation step's rewrite of D-389 (guess), and belong to the slices that change those tests.
- Look at the two cells at 1x and 4x on snow and on dark trees (`preview.mjs` over `forest-scene.png`, with the standing mage and a fight sign beside): both read at 1x on both grounds.

The three checks of `loop2-scene-art`:

1. Scale (`sheet-frames.mjs measure`): mage 22 x 34 px; plate 9 x 11 px (0.32 of his height, 0.41 of his width); triangle 9 x 6 px.
2. Colour (`contrast.mjs`, `forest-scene.png` samples): snow `#bccae5` at 60,120: amber 1.26:1, dark 10.69:1, light 1.51:1. Dark trees `#281c0d` at 60,56: amber 7.99:1, dark 1.06:1, light 15.24:1. Sky `#bdacc2` at 150,40: amber 1.02:1, dark 8.27:1, light 1.95:1. Dark against amber inside the plate 8.48:1, light against the triangle's edge 16.16:1. Each sign holds a dark and a light part, so one of them stands out from every sampled ground. Samples are before any light; the camp picture is in full daylight (D-1690).
3. Covering: the signs are laid above the figure in the preview (plate over the mage's hat, triangle over the plate) with nothing covering them; the order of layers of the camp picture does not exist yet (later slice).

Numbers and previews for the request: the numbers are above; the preview files were working copies and are removed. Command to make one again: `node .claude/skills/loop2-scene-art/preview.mjs --scale 4 --crop 40,36,180,100 --out .runs/<dir>/look.png --put "assets/sprites/camp-signs.png@60,116#0/11" --put "assets/sprites/camp-signs.png@80,119#1/11" --put "assets/sprites/camp-signs.png@60,50#0/11" --put "assets/sprites/camp-signs.png@80,53#1/11"`.

## Own-work check

Requirement most likely missed: "legible at 1x on snow and over dark trees". Check: four variants of the mark (bar 3 px wide, two tapered forms, bar 1 px) previewed at 2x and 6x over both grounds, then the final one at 1x and 4x. The 3 px forms read as a block or a blot; the 1 px bar reads as "!" and was taken. Size, centring and bottom row confirmed by `measure` (x 1-10 in both cells, y 0-11 and y 5-11) and the file header (22 x 11).

## Walk and UI check

The slice alters no behaviour and no screen a user sees: nothing asks for the new file.

## Reaches beyond the dispatch

- The mockups named in `task.md` ("Context"), `4-stany-i-tlo.png`, `2-klikniecie-postaci.png` and the drawing code of `camp.py` beside them, read for the shape and colours of the two signs. The plate, its colours and the triangle follow the mockup.
- `guidelines/styleguide-browser-view.md` and `guidelines/testing.md`: see Unread material.

## Choices

- Mark 1 px wide, as the mockup; rejected: 3 px bar (reads as a block). Cost if wrong: one file redrawn.
- Colours of the mockup (`#1c1814`, `#e8a838`, `#fbf4ea`), square corners; rejected: colours taken from pack pictures. Cost if wrong: one file redrawn.
- In `README.md` I wrote only that the camp picture is put together from pictures the game has and own drawings, naming none of its parts: the code of the picture comes in later slices.

## Working copies

`.runs/executor-2/` of the worktree (grid files, variant PNGs, previews, the standing mage, an edit script, logs of checks): removed. No worktree or clone made.

## Other places that state what changed

Searched the tracked files outside `.the-way` for `picture\s+band`, `fight-signs` and `camp-signs`, foundation hits left out. In my Change: the paragraph of `README.md`, changed. Outside my Change, naming the picture band at the top of Siedziba, which the code still draws at this commit, so true of the code until the slices that replace it; named only: `src/browser/headquarters.css` (lines 2, 13, 88), `src/browser/view/camp.tsx` (line 2), `src/browser/view/headquarters.tsx` (lines 3, 291), `src/browser/view/tutorial-picture.tsx` (line 3), `src/browser/view/camp-picture.ts` (line 20), `tests/view/camp-picture.test.mjs` (line 1), `tests/view/headquarters-screen.test.mjs` (from line 247, `decision:` lines and test names of the band). `.claude/skills/loop2-scene-art/SKILL.md` and its `.agents` copy name no list that needs the new file.

## Unread material

- `guidelines/styleguide-browser-view.md`: read the Roles table and the rules down to "Every value with its source"; the rest (from "The kitchen-sink page") not read. No screen or style is changed by this slice.
- `guidelines/testing.md`: read only its start (scope and levels); the rest not read. The test change is one entry of a list of origins.
- `.claude/skills/loop2-scene-art/SKILL.md:6-194` and `750-760`: read whole.

## Searches not found or unclear

none

## Observations

- The session gave no attribution line for commits, so the commit has none.
