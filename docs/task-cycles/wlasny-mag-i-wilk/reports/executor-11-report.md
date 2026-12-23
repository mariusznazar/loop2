# Report — executor of slice 3 of plan-2.md (the chosen mage in the game)

**Commit: `edabba82` (`edabba8228fe95ca3fafa3a8ef7633ae1550ecee`)**, `feat: :sparkles: draw the mage of the game from the chosen parts`, on `task/wlasny-mag-i-wilk`, base `e1ea397b`. Not pushed.

For the other cycle: nothing it imports changed. `readFigure(directory)`, `joinFigure(figure, worn)` returning `{ sheets, hands }`, `PARTS` and the form of `parts.json`, `frames.json` and the layers body, start, kaftan are as before. Removed export: `makeVariants`.

- **Status:** done

## Files changed (added / removed lines)

- `scripts/mage-sprites.mjs` 16 / 84
- `scripts/mage-materials.mjs` 2 / 2 (header)
- `tests/mage-sprites.test.mjs` 109 / 83
- `tests/craftsman-sprites.test.mjs` 1 / 1
- `tests/view/scene-timeline-moments.test.mjs` 49 / 18
- `src/browser/styles.css` 1 / 1 (comment: column 317; no rule changed)
- `assets/sprites/mage-{idle,run,bend,death}.png`: written by the script, not edited
- `assets/sprite-sources/mage-2/` moved to `assets/sprite-sources/mage/` (5 files, content unchanged, kaftan included)
- removed: `assets/sprite-sources/mage-1/`, `mage-3/`, everything under `assets/sprite-variants/characters/`; `assets/sprite-variants/README.md` stays

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-name-pattern="worn item" tests/mage-sprites.test.mjs`, join broken for a moment (worn item compared with the torso's place) | 1 | 3 of 3 fail |
| the same, join restored | 0 | 3 of 3 pass |
| `npm test -- tests/mage-sprites.test.mjs` | 0 | 33 / 33 |
| `npm test -- tests/craftsman-sprites.test.mjs` | 0 | 18 / 18 |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 83 / 83 |
| `npm test -- tests/view/character-parts.test.mjs` | 0 | 10 / 10 |
| `npm test -- tests/png-check.test.mjs` | 0 | 6 / 6 |
| `npm test -- tests/drawing-variants.test.mjs` | 0 | 16 / 16 |
| `npm test -- tests/view/scene-timeline-moments.test.mjs` | 1 | 24 pass, 2 fail: the mage's two glow cases, as announced (Slice 5); the craftsman's case passes |
| `sheet-frames.mjs compare` of each variant 2 sheet at `8bc47261` with `assets/sprites/mage-<motion>.png` | 0 (x4) | `differing pixels: 0` for idle (4), run (6), bend (4), death (6) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | OK (1 expected failure) |
| `npm test -- tests/invariants/test_application_build_drawings.py` | 0 | OK |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 | OK |
| `npm test -- tests/drawings-server.test.mjs` | 0 | 4 / 4 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK |
| `npm test -- tests/view/icons.test.mjs` | 0 | 51 / 51 |
| `node --test --test-concurrency=3` over `tests/view/{camp-picture,drawings-list,scene-host,scene-pictures,scene-timeline-effects,scene-timeline,send-card}.test.mjs` after `npm run build` | 0 | 201 / 201 |
| `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py` | 1 | 1 of 9 fails (the box of today's mage), as announced (Slice 4) |
| `npx prettier --check` and `npx eslint` on the changed `.mjs` files | 0 | clean |

The full suite was not run (handoff). The two announced failures were not run on the base: the slice's *Goal* names both and the slices that repair them.

## Own-work check

Requirement most likely unmet: "nothing is cut off, shifted or covered" on the small pictures, since the new figure is 2 rows taller (rows 30–63 against 32–63). Check: measured the opaque box of every frame and set it against the windows of the three portraits and the figure box of Postać, then looked at them in the browser. Columns 21–42 and rows 30–63 of the standing frame lie inside the 32 × 34 figure box (no spare row now) and inside the portraits' columns and top edge; see observation 1 for the bottom edge of the card portrait.

## Walk

Windows 11, Chromium of Playwright CLI, local start `https://127.0.0.1:52079`, renderer `ANGLE (NVIDIA ... RTX 3070 Ti ... Direct3D11)`, sizes 1440×900 and 360×740. Free memory before the browser: 11.5 GB. States composed with `reports/executor-11-compose.mjs` (built simulation and the tests' scene fixture, all loading with `ok: true`), sent by the save request. The scene is a canvas, so the verdicts rest on my reading of screenshots, not on a measurement.

| Case | By what | Verdict |
|---|---|---|
| Standing, at the right edge (explore) | scene, both sizes | pass: whole, badge above the hat |
| Standing in the clearing (waiting) | scene, both sizes | pass |
| Walking | scene, live frames, both sizes | pass |
| Bending at sticks, bush, moss (facing left) | scene paused and live, both sizes | pass: whole; lies over the prop while bending |
| At the fire | scene, both sizes | pass: does not cover the fire |
| Fight with the wolf | scene paused and live, both sizes | pass: no overlap |
| Meeting the craftsman | scene, both sizes | pass: figures apart; his running off not watched |
| Dying, falling each way | scene, live frames, both sizes | pass: the lying mage at the right edge stays inside the frame |
| Craftsman stands and looks as before | scene: standing, at sticks, dying | pass as far as seen; his files and the view code are unchanged, no before-and-after screenshot |
| Siedziba: picture band and card | screen, both sizes | pass |
| Postać: header and figure | screen, both sizes | pass |
| Tile of „Wyślij na wyprawę” | map page, both sizes | pass |
| Tutorial window that opens a new part (skills) | Postać, both sizes | pass |
| Side observation | all of the above | see below |

What I did not check: the glow of Otulina (left to Slice 5); a completion; the drawings page in the browser (its build test and list test pass); the running off of the met craftsman; scrollbar-narrowed layout (headless browser shows none).

Nothing fell wrong, so nothing was corrected after the walk.

Observations, outside this slice:
1. By calculation from `tokens.css` and `character-portrait.css`, not by a zoomed look: the card portrait (56 px field with a frame) shows the sheet down to about row 62.5, so the frame covers the lowest row or so of the boots. The mage's and the craftsman's feet ended on the same row 63 before this slice, so it is not a change of this slice.
2. The console holds two 401 before sign-up and two 409 `save-conflict`, which my sending of saves under an open page caused. Console: `.runs/checks/executor-11-console.txt` and `-console-files.txt`.

## Screenshots

- `![Scena z wybranym magiem, pauza, szeroki układ](https://github.com/mariusznazar/screenshots/blob/a5c7048c25274ee826fbe9e9e97c336c09e8c8bd/loop2/wlasny-mag-i-wilk/slice3-scene.png?raw=true)` (the last two panels are the craftsman; grey is the pause)
- `![Małe obrazki maga w układzie telefonu](https://github.com/mariusznazar/screenshots/blob/a5c7048c25274ee826fbe9e9e97c336c09e8c8bd/loop2/wlasny-mag-i-wilk/slice3-small-pictures-phone.png?raw=true)`

They show only made-up characters of the local start. The push went to branch `loop2/wlasny-mag-i-wilk` of the screenshots repository (D-418, D-419); the branch of the task was not pushed.

## Other places that state what changed

Searched with `rg` over tracked files (without `.the-way` and `assets`) for the old directory names, the variants, "mage of Pixel Crawler", "columns 20 to 44", "25 pixels wide", "column 319", the mage file names.

Changed: the headers of the two scripts, the comment of `styles.css`. `.claude/skills/loop2-scene-art/SKILL.md` and its `.agents` copy already speak of `mage/`.

Named only, all outside my *Change*:
- `README.md:40`, section "The mage made of parts": still gives `mage-<label>/` and the variant directories.
- `README.md:32`: still says the mage, its death sheet and its bend are of the Pixel Crawler pack.
- `tests/view/icons.test.mjs:755-758`: still lists `mage-*.png` under the Pixel Crawler pack; it passes.
- `guidelines/testing.md:435`: says `tests/mage-sprites.test.mjs` compares the mage's variants.
- `src/browser/sim/data/scene.ts:30, 54, 62, 70, 144, 379`: comments of the pack's mage (Slice 5 by the *Goal*). Line 379 also gives a reason that changed: the figure box of Postać now holds the mage with no spare row, not two.
- `tests/view/scene-picture.test.mjs:872`, `tests/view/scene-archetype.test.mjs:12`: "columns 20 to 44".

## Choices

- The committed-equality test runs the command on a copy of the materials. Rejected: an export that returns the committed sheets, needed only by the test. Cost if wrong: one more exported function.
- `makeVariants` is gone; `makeSprites` is the one entry. The script still makes `assets/sprites/` where it is missing, which a scratch repository needs.
- Tests of labels and of "no directory `mage-<label>`" removed: the requirement removes labels. A missing file is still refused.
- The colour test of the outfit leaves out `mage-*` and `wolf-*` as the *Goal* says.
- `scene-timeline-moments.test.mjs`: the `craftsman` helper moved to file scope, the facing-left test renamed, the craftsman's glow case added.

## Reach beyond the dispatch

`.the-way/task-cycle/change/slice.md` (the method's row for a slice); `src/browser/view/character-portrait.tsx`, `character-portrait.css`, `tokens.css`, `tutorial-layer.tsx`, `tutorial-picture.tsx`, `scene.ts`, `saved-game.ts` and the scene fixtures of the tests, to compose states and judge the small pictures.

## Working copies

`.runs/executor-11/` (variant sheets for the comparison, probe scripts, states, screenshots, browser files, the clone of the screenshots repository) and `.runs/executor-11-edit.py`: removed. Kept: `reports/executor-11-compose.mjs`. During the walk a line of `dist/browser/sim/saved-game.js` was patched to trace a refused state and restored; `dist/` was rebuilt afterwards. Browser closed, local start stopped. `.runs/local-start/` and `.runs/checks/` stay, as the play skill gives.

## Unread material

none. The foundation passages (D-550, D-539, `sprite-file-content`, `application-build-drawings`, `node-script-rules`) were read after the commit and the walk; nothing in them asked for a change. Foundation entries rows 1 and 5 were read in the handoff's copy.

## Searches not found or unclear

The handoff was not there at dispatch and appeared shortly after.
