# Report — fix of the review of the whole change, krajobrazy-map

**Status:** done

**Commits**, on 97afd0d5, not pushed: 19109540 (D-271), 004d2847 (names and comments), 10c9aca7 (pictures, layouts, frost). 23 files; line counts: `git diff --numstat 97afd0d5 10c9aca7`.

**Screenshot** (running game, graphics card, computer layout, streak 0; from the top left: „Las — jar", II, III, „Las — wyręb", „Las — wataha", II, „Martwa strefa II", „Pustkowie", „Zbocze — grań II"; joined by a script; „Las — jar", III and „Las — wyręb" were shot with the frost taken out for the measure; Martwa strefa has none):

![Nine landscapes after the fix](https://github.com/mariusznazar/screenshots/blob/34a1e05aa47244b98cde0680e7d2c401c2c47c2b/loop2/krajobrazy-map/fix-whole.png?raw=true)

## Findings

| Finding | Result |
|---|---|
| Important 1, D-271 | **Fixed.** The clause `tests:` says that the outline or the fill stands out by 3:1 or more from the worst colour measured under the frost on each map that cools, at streak 0, the full streak, a completion and after a death of cold. Binding sentences, fields, rationale and *Rejected* unchanged. Foundation check: 0 errors |
| 1, stand-in in the comment of `drawnMaps` | **Fixed.** It says the game's tables hold every kind and layout, and only tables made up for a test leave a map out. The `Partial` types and the branch stay, since tests reach them |
| 2, comment in `scene-picture.test.mjs` | **Fixed.** The name is written out there and not read from the data |
| 3, names | **Fixed.** `SceneThing`, `thingSize`, `groundPoint`; the private `TREE_GROWTH` became `THING_GROWTH`, being the same untruth. Comments and titles of tests with them |
| 4, unwrapped comments | **Fixed**, all three |
| 5, the stream | **Fixed.** `near: 152` on all three ravines; `ravine-scene.png` drawn anew. Seen to run out of the picture |
| 6, right side of jar and jar II | **Fixed.** The second has one long wall, line 112, its rim of snow along the whole right side, and the two slides in front of it. The near wall is gone from that layout |
| 7, bones | **Fixed.** Three bones with broad double heads, same size of file and same colours. They read as bones on all three pack maps at both widths |
| 8, the fibre before the stack | **Fixed.** A drift of snow in `clearcut-stack.png` covers the lowest faces where the fibre stands; its top now stands before snow. The drift shows on „Las — wyręb II" too |
| 9, far strip and comment of the dead zone | **Fixed.** The poles of `dead-zone-far.png` have one shade, so mirroring turns no light; the comment says "over a wide gap" |
| 10, limb of the broad tree | **Fixed.** Its light lies on the upper side |
| 11, the drop of „Zbocze — grań II" | **Improved as far as the drawing allows.** The rock of `ridge-edge-right.png` is darker for some 10 px under the edge. Relative luminance in the blizzard: sky of the drop 0.41 to 0.45, the rock right under the edge 0.36 to 0.40 on four stripes of six (the review gave 0.43 to 0.45 on its stripe). On the two others, columns 160 and 190 of the scene, and more than about 8 px (of the scene) below the edge the haze still makes them equal; only a weaker haze of the blizzard would change that, and I left it |

Contested: none.

**The frost** was measured again on the maps whose picture near the edge changed or could have: the three ravines, both clearcuts, „Zbocze — grań II", four states, with and without a fire, both widths. Worst: 3.085:1. Two rows of `scene-frost-contrast.test.mjs` changed (`forestRavine2`, `slopeRidge2`). Not measured: the pack's maps and Pustkowie, whose changes lie outside the outer 16 pixels; Martwa strefa has no frost.

## Checks

Exit 0 each: `npm run build`, `npm run typecheck`, ESLint and Prettier on the changed files; `npm test --` with `tests/view/` `scene-landscape`, `scene-depth`, `scene-stage-landscape`, `scene-picture`, `scene-frost-contrast`, `drawings-list`, `drawings-page`, `icons`; `tests/scene-stills`, `tests/drawing-variants`, `tests/sim/map-landscapes`, `tests/sim/content-revision` (`.test.mjs`); `tests/invariants/test_sprite_file_content.py`, `tests/quality/test_function_and_file_size.py`; `foundation_check.py` (0 errors), `check_instructions.py` (0 error, 0 warn).
After the last commit, exit 0 each: `scene-stills`, `scene-frost-contrast`, `drawing-variants`, `tests/invariants/test_application_build_output.py`, `test_browser_view_token_values.py`, ESLint, Prettier, `foundation_check.py`.

`scene-landscape.test.mjs` failed once on my first place of a slide in „jar II" (it touched the paths of the specks); the slide moved and the test passes.

Not run: the full `npm test` (CI's), mutation tests. No new test: no rule changed. No check ran longer than 15 minutes.

**Own-work check.** Most likely unmet: that the mended pictures read so in the light and weather of their maps, not on the still alone. Shots of the running game: Windows 11, headless Chrome through Playwright CLI, `npm run local`, 1280 and 360 px, clock held; renderer read from the game's canvas `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. Looked at by eye at both widths: the three pack maps, the three of Pustkowie, „Martwa strefa II", „Las — jar II", „Zbocze — grań II". At 1280 px alone: „Las — jar" and III, both clearcuts. Not shot: „Martwa strefa" and III, where only the shade of the far poles changed. No console error but one 401 before signing in. Another session's browser ran from 09:25 to before 09:35; I waited for it.

## Choices

- The poles of one shade instead of a second far strip. Cost if wrong: the nearer poles lose one lighter column on all three maps.
- A drift in the picture of the stack instead of moving the stack, which would change the layout.
- The slides of „jar II" stand at the right edge, one partly behind the bush; elsewhere they touch the specks or hide behind the wall.
- Pixels were changed by a script over the grids of `grid.mjs`, kept as `fix-whole-edit.py`; the states of the measure as `fix-whole-states.mjs`. Their paths point at the removed directory.

## Defects left uncorrected

- **In the fog of „Las — jar" and „Las — jar III" the far walls vanish and cut the bend behind them.** `src/browser/sim/data/landscape-ravine.ts`, `ravine1` (`wallFarLeft` line 102, `wallFarRight` line 100) and `ravine3` (`wallFarLeft` line 104). The fog gives these walls the colour of the sky, while the farther strip `ravine-bend.png` takes less haze and stays seen, so it shows as a floating piece with the outline of invisible walls, and the ravine looks much wider than its still picture. Seen in the screenshot, first row, first and third picture. The walls and the fog were not changed by this fix.

## Other places that state what changed

Searched over the tracked files without `.the-way`: `treeSize`, `snowPoint`, `SceneTree`, `TREE_GROWTH`, "snow's pattern", "outline of the frost", "stands in for it", and frost near outline in both languages. Changed: the files of commit 004d2847, `scripts/scene-stills.mjs` and `tests/view/scene-depth.test.mjs` among them. None is left. No code was taken over.

## The rest

- **Reaches beyond the dispatch:** reports and scripts of slices 10, 17, 18, 20 and 23 and the slice reviews of 10, 17 to 20 (the origin of the Minor findings, the harness of the frost); D-314 and D-622 (what a layout may change); `layout-rules.mjs`.
- **Working copies:** `.runs/fix-whole/` (scripts, shots, a Python environment, a clone of the screenshots repository) and `.playwright-cli/`: removed. Browser closed, local start stopped.
- **Unread material:** `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`, `coding-content-data.md` and `coding-node-script.md` not read; `loop2-play` in part; the last part of the rationale and *Rejected* of D-271; `spec.md` and `plan.md` not read, `task.md` in part; `README.md`, `run-screen.css`, `maps.ts` and `scene-picture.test.mjs` only around the changed places.
- **Searches not found or unclear:** none.
- **Questions:** none.
