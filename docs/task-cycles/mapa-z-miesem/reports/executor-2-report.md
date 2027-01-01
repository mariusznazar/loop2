# Report — executor of Slice 2

## Status

done with concerns (two colours the icon files did not hold before; no look at the running game, see below).

## For Slice 3 (the data)

| File | Frame (w x h) | Sheet | Column (`place.x`) | Rows under the feet |
|---|---|---|---|---|
| `assets/sprites/fed-lynx.png` | 27 x 28 | 54 x 28, 2 frames, fed then hungry | 210 | 1 |
| `assets/sprites/fed-lynx-kitten.png` | 16 x 17 | 32 x 17, 2 frames, fed then hungry | 192 | 0 |

- `place.y` is `SCENE.groundLine` for both, `frames: 2`, no log.
- The fed lynx starts at column 2 of her frame, so she stands at 212, 20 columns right of the kitten (192). The hungry one starts at 210, 18 columns right, as the sketch lays it (x 64 against 46).
- The kitten reaches one row lower than the grown lynx, as in the sketch.
- The two take columns 192 to 237, inside those of the wanderers and their log (192 to 241). The campfire (124 to 156), sticks (80 to 102), berry bush (252 to 281), moss (39 to 53) and fibre (17 to 35) do not reach them; the herb (from 192) and the mushroom (from 233) do, and the new map holds neither. `mageAt` 144 stays clear (144 + 47 <= 192).

## Files and commit

Commit `f180135f696d31f7490198216dab112f2d42a1ce` (slice base `4c1995800`).

| File | Lines |
|---|---|
| `assets/sprites/fed-lynx.png` | new, binary |
| `assets/sprites/fed-lynx-kitten.png` | new, binary |
| `assets/icons/stew.svg` | +1 |
| `assets/icons/lynx.svg` | +1 |
| `assets/icons/walk-to-wanderers.svg` | +1 -1 |
| `README.md` | +1 -1 |
| `tests/view/icons.test.mjs` | +2 |

## Checks

Free memory before each test run: 17.4 to 18.2 GB. `LOOP2_INVARIANT_PROCESSES=2`.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/icons.test.mjs` | 1 | 46 of 47 pass; the one failing case is "each icon the data and the interface name exists as a file, and each file is named by one of them", for `stew` alone, as the Goal names (until Slice 4) |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 | 6 tests, 71 s |
| `npm test -- tests/png-check.test.mjs` | 0 | |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 | 3 tests (added by me: sprite files and README) |
| `npx prettier --check tests/view/icons.test.mjs` / `npx eslint` on it | 0 / 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .runs/executor-2/sketch.py compare` | 0 | 0 differing pixels in all four grids of the lynxes and all three icons |

No test was written first: the change is picture files given pixel for pixel; the existing tests hold them.

## Looked at

- The two frames laid on `lair-scene.png` at the columns above, at 1x and 2x (not on the landscape of the new map, which Slice 5 makes; no light or weather). Both states are visible on the snow and the litter; neither picture covers the other (frames 192 to 208 and 210 to 237).
- The icons at 96, 32 and 16 px, the walk one on the green `#47702a`.
- Scale against the standing mage (22 x 34): fed lynx 24 x 27 (height 0.79, width 1.09 times), hungry 26 x 14; fed kitten 15 x 17 (0.50, 0.68), hungry 15 x 10.
- Check 2 of the scene skill (colour of an effect) does not apply: no effect.

## Own-work check

Requirement most likely to be missed: "copied pixel for pixel from the sketches", together with the layout of the two frames (offsets between fed and hungry, the one-row difference of the feet). Check: `executor-2-sketch.py compare` (kept beside this report; run it from the worktree root) parses the grids and palettes of the sketch files without running them and compares each frame's drawn pixels, cut to their box, and each icon. Result: 0 differences. It does not compare the placement; the offsets are read from `zwierzeta.py` `group()` (x 66 and 64 against 46, feet at `f` and `f + 1`) and set in the script's `SHEETS`; the printed boxes agree with the table above.

## Concerns

- The skill of the scene art says an icon takes "the colours those the icon files already hold". Two colours of the chosen sketches were in no icon before: `#f2c14e` (eyes of the lynx) and `#6f9a3c` (green in the stew). I kept them, as the Goal asks for a pixel-for-pixel copy of what the human chose.

## Walk and UI check

What a player sees now: only the icon of „Idź — podopieczni” changes (the bowl with an arrow). The stew is named by no data until Slice 4; the lynx icon is named by the data of Slice 1 but no map has lynxes until Slice 5; the sheets are named from Slice 3.

| Case | By what | Verdict |
|---|---|---|
| „Idź — podopieczni” shows the bowl with an arrow on the green plate in the editor of rules on „Las — rozstaje” | browser | unchecked |
| side observation | | none |

Not checked, and why: the running game and a screenshot of it. I did not start the game or a browser; reaching the action needs a composed game, and Slice 17 composes one and walks that editor on both maps. The orchestrator should carry this case there, with the icons of the lynx and the stew and the drawings on the scene (Slices 3 to 9 bring them on screen).

## Other places that state what changed

Searched with `git ls-files | xargs rg -U` (without `.the-way`): `fed-old-man|fed-girl|fed-log|walk-to-wanderers`; `blizzard|zamie[cć]|sitting on a log|a log and|na pniu` (for what the old walk icon showed and for "those fed sit on a log"); "those fed and their".

- Changed: `README.md` point 2 (the list of own drawings), `tests/view/icons.test.mjs` `PACK_OF_SPRITE`.
- Named only, outside my *Change*: `src/browser/sim/data/scene.ts:307` (comment of `SCENE_FED`: "a log and, sitting on it, the two of them", "All three pictures"), `tests/view/fed-pictures.test.mjs` and `tests/view/scene-pictures.test.mjs:10,36-38` (the common set of pictures gets the two lynx files when the data name them). Slice 3 or later.
- No place states that the walk icon shows a figure in the blizzard.

## Reaches beyond the dispatch

- `tests/view/icons.test.mjs` (parts), `tests/view/fed-pictures.test.mjs`, `tests/view/scene-pictures.test.mjs` (start), `tests/view/scene-figure.test.mjs` (lines 630-665): what tests read the sprite files.
- `src/browser/sim/data/scene.ts:240-292, 420-500`: the columns of the campfire and the props, needed to choose the lynxes' columns.
- `.runs/project-refinement/pierwsza-mapa-kucharza/wedrowcy.py` in the main checkout (read only): the `put` and `high` that the sketch files use to lay a grid.
- `assets/icons/walk-to-wanderers.svg`, `wolf.svg`: the pattern of an own drawing.
- `.claude/skills/loop2-scene-art/reserved_icons.md` (nothing reserved), `grid.mjs` head, `.claude/skills/loop2-play/SKILL.md:1-130`, `ui_check.md`, `walkthrough.md`, `plan.md` (lines matching the walk, to see which slice walks).

## Working copies

`.runs/executor-2/` (scripts, previews, the standing mage, test logs) — removed. `executor-2-sketch.py` is kept beside this report; its `look` command writes into `.runs/executor-2/`, which has to be made again first. The sketch files were only read.

## Unread material

- `guidelines/styleguide-browser-view.md`: lines 1-800 of 1428 read; the rest only searched for the pictures of those fed.
- Files I changed and read only in part: `README.md` (point 2 and the lines found by search), `tests/view/icons.test.mjs` (the reading of an own drawing, `PACK_OF_SPRITE` and the lines found by search).
- All other material of the dispatch: read in the current ranges.

## Searches not found or unclear

- The handoff's section of the plan says the report gives "the column at which each has to stand" but no rule fixes the absolute column; I chose 192 and 210, the columns the wanderers already keep clear. Rejected: the sketch's own place relative to its cook, which has no counterpart in the game's columns. Cost if wrong: two numbers in the data.
