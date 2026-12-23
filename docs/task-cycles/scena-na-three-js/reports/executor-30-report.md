# Report: executor of slice 30 — the light of the scene: day, fire, shadows and fog

- **Status:** done with concerns (two notes for Slice 31, see "For the next slices"; the foundation check has an error that was there before)
- **Commit:** 435e07cc on `task/scena-na-three-js`, base 92ffb59b

## Files

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/stage-light.ts` (new) | 180 | 0 |
| `src/browser/view/stage-things.ts` | 38 | 6 |
| `src/browser/view/stage-landscape.ts` | 15 | 8 |
| `src/browser/view/stage.ts` | 5 | 0 |
| `src/browser/tokens.css` | 9 | 9 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

`assets/sprites/forest-scene.png` is unchanged: neither `--scene-sky` nor the forest changed, so the script was not run. Its test passes.

## How the light falls

- **Day.** Light from above from all sides alike, and a sun from the right, on the side of the camera. Snow in the open is rgb 198, 201, 229 where its file has 188, 202, 229.
- **Upright pictures** take the light of the snow right under each of their columns, at ground height, not that of their own face. So feet count, not the edge of the sheet, and a figure in front of the fire is warmed.
- **Fire.** A light 32 pixels above the fire, none beyond 256 pixels. It is found in the description by the fire's two sheets and its grey. An extinguished fire leaves the light in place at strength 0, because taking it out would make every shader compile again.
- **Shadows** fall on the snow alone, to the left and away. Trees, figures, creatures and still props throw them; flames, dust and the glow of Otulina do not.
- **Fog** starts at the depth of line 122, the least of the lines of `SCENE_PROPS` and `SCENE_FIRE`, and mixes towards `--scene-sky`. Things have none.

## Tokens

| Token | Before | Now |
| --- | --- | --- |
| `--scene-daylight-above` / `-strength` | `#d8c4e0` / 2.19 | `#dce6ff` / 2.45 |
| `--scene-daylight-side` / `-strength` | `#ffd6a8` / 2.47 | kept / 3.3 |
| `--scene-firelight` / `-strength` | `#ff8a3a` / 8.5 | `#ff9440` / 7.5 |
| `--scene-firelight-small-share` | 0.55 | kept |
| `--scene-fog-strength` | 0.02 | 0.03 |
| `--scene-shadow-strength` | 1 | kept |

The source of all nine now names the screenshots below. `--scene-sky`, `--scene-glow-strength` and `--scene-blur-strength` are untouched.

**The fog's strength has a new meaning.** It was the density of the trial's exponential fog. It is now the share of the whole fog that each 16 pixels of distance add behind its start; the token's comment says so.

## Checks

Run on the final code, one at a time:

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view` | 0 |
| `npx prettier --check` over the six files | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/view/scene-look.test.mjs` | 0 |
| `npm test -- tests/forest-scene.test.mjs` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| beyond the section: `tests/invariants/test_browser_view_framework.py`, `tests/view/scene-host.test.mjs` | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | 1 |

The one error of the foundation check is `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`, the same as in the report of slice 29. I did not measure it again on my base; this slice touches neither file.

I also called `npm test -- tests/invariants/test_content_identifiers.py`, a name I guessed: exit 2, there is no such file, so nothing ran.

Not run: the full gate and `progression`, which the handoff forbids. No test was written: the drawing side has no automatic test (D-554). No check ran over 15 minutes.

## Own-work check

The requirements most likely to fail were "without moving a pixel" and "the picture of the burning fire does not darken". Both were measured on screenshots at a held clock.

| Check | Result |
| --- | --- |
| In daylight, each colour of a picture's file gives exactly one colour on the canvas, at the file's place: the mage bending at two places and standing, bush, sticks, moss, extinguished fire at 672 × 304; the mage again at density 2 | 0 extra colours in each |
| No channel of any of the 411 pixels of the burning fire is below its file: full flame in 4 pictures at 672 × 304, 1 at density 2, 1 at *equal*, 1 at 336 × 152 | none darker |
| The same for the small flame at 672 × 304 | none darker |

- The scripts are `pixels.py` and `fire.py` in `reports/executor-30-probe/`; their paths point at my removed directory. `fire.py` tries the four frames, and the frame shown is the one that fits.
- At 336 × 152 the screenshot is one row taller than the scene, so `fire.py` reports false differences there. The full flame was checked with that row taken off; the small flame was not checked again and stays unmeasured at that size.

## The walk

Windows 11, Chrome through playwright-cli 0.1.22, a local start on `https://127.0.0.1`, made-up accounts at `example.test`. States were made by playing the simulation in Node and sent by the ordinary save request. Verdicts without a number are my reading of screenshots.

- **Renderer**, from the game's own canvas, with the still picture absent, at both sizes: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`.

| Case | Verdict | What was seen |
| --- | --- | --- |
| Day, no fire | right | open snow 198, 201, 229; far trees paler; shadows of the side trees, the bush and the mage on the snow |
| Full flame | right | brightest snow at it 255, 226, 234, fading with distance; no numbers of the fade were taken with the final strength |
| Small flame | right | weaker: brightest snow 236, 215, 232 |
| Extinguished, and going out in the picture | right | snow at eight sampled points equal to that of a scene with no fire (measured before the last change of the strength of the fire, which an extinguished one does not use) |
| Figure near and far from the fire | right | the mage at the sticks beside it, at the bush far from it |
| A walk | right | the shadow goes with the mage |
| Wolf, fox, bear at the right edge, met craftsman, dead mage | right | lit, each shadow starts at the feet, the bear's and the fox's too |
| Glow of Otulina | right | lit with the rest, throws no shadow, both bands show |
| 336 × 152 (360 × 740, touch) | right | day, three states of the fire, bush, wolf, glow |
| *Equal* scale, tried and restored | right | both sizes; three states of the fire and the bush at the large one, full flame at the small one; fog and shadows hold |
| Density 2 | right | full flame and sticks |
| Held clock, two pictures 700 ms apart | right | equal byte for byte |
| Loss of the context, then regain | right | still picture while lost, then the same picture byte for byte, shadows included |
| Darkened corners | none | the stage adds none |
| Side observation | outside the slice | one 404 for `/icons/wood-stick.svg`; the file exists. A guess: I rebuilt the game under the running start |

**What fell wrong and was corrected on the way**, with no test (D-554): with the light of the fire in front of the fire, the lit place on the snow lay apart from it. That is why the light now hangs above the fire and pictures are lit from the ground.

### What I did not check

- Another browser, card, system or a real phone, and the time a frame takes with shadows. The shadow picture is 2048 × 1024 and is drawn in each frame.
- A fractional density.
- The bear and the fox on the small size.
- The first use of the glow, dust or a sheet for a hitch.
- Left to later slices: glow of bright places, blur, tint, cold layer, frost, specks, and the numbers of the luminance bound and of the frost's contrast.

### Screenshots, looked at before the push

Repository `github.com/mariusznazar/screenshots`, branch `loop2/scena-na-three-js`. The badge over the head is hidden in all.

![Extinguished fire, full flame, small flame, and the mage far from any fire](https://github.com/mariusznazar/screenshots/blob/fab464e0056bdd60cbc6da43241824c65b682ad9/loop2/scena-na-three-js/slice-30-light.png?raw=true)

![Wolf, glow of Otulina, bear, dead mage](https://github.com/mariusznazar/screenshots/blob/fab464e0056bdd60cbc6da43241824c65b682ad9/loop2/scena-na-three-js/slice-30-things.png?raw=true)

![The small size: extinguished, full flame, small flame, at the bush](https://github.com/mariusznazar/screenshots/blob/fab464e0056bdd60cbc6da43241824c65b682ad9/loop2/scena-na-three-js/slice-30-phone.png?raw=true)

![Equal scale: extinguished, full flame, small flame, at the bush](https://github.com/mariusznazar/screenshots/blob/fab464e0056bdd60cbc6da43241824c65b682ad9/loop2/scena-na-three-js/slice-30-equal.png?raw=true)

Console: `.runs/checks/slice-30-console.txt` and `slice-30-console-files.txt` (ignored by git). The game's only line is the `context-lost` I caused; the rest are failed requests: 401 while signed out, one 429 because I made too many accounts, and the 404 above. The chronicle was not saved: no error of the game was seen.

## For the next slices

- **Slice 31, glow of bright places.** The snow at the full flame reaches the top of the red channel (255, 226, 234), so it is brighter than snow in daylight alone. A threshold set just above daylight snow would make the snow at the fire glow. Few pixels of the flame are brighter than white in linear light, by my reckoning only the lightest orange, so the flame may need more light of its own to glow.
- **Slice 31, glow of Otulina.** It is still mixed in the canvas's own colour values. The note of slice 29 stands.
- **The luminance square.** Snow around x 230, line 134, is in no shadow in the scene with the mage at the sticks and lies over 64 pixels from the fire.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| Pictures lit as the snow under them, by four lines added to the library's shader | lit by their own face: a figure in front of the fire stays cold, and figures part from the snow | the four lines depend on names in three.js 0.187.0 |
| The snow alone takes shadows | pictures too: a flat picture shades itself and others in hard stripes | a tree in another's shadow looks lit |
| Still props throw shadows too, though the task names trees and figures | only those two: the bush would look pasted on | one set of names in `stage-things.ts` |
| The library's linear fog with a start | the trial's exponential fog, which has no start | the strength has a new meaning |
| Daylight near the brightness of the files | the trial's darker day | less room above it for the fire |
| No flicker of the fire's light | the trial's flicker | none; it can be added from the frame |
| Soft shadow edges at the pixels of the canvas | edges on the grid of the scene's pixels | looks only |

## Reaches beyond the dispatch

- `scene-look.ts`, `scene-depth.ts`, `scene-timeline.ts`, `stage-camera.ts`, part of `scene-host.ts`, `sim/data/scene.ts`, `sim/data/scene-landscape.ts`, `scripts/forest-scene.mjs`, `tests/view/scene-look.test.mjs`: what the light is built on.
- `.claude/skills/loop2-scene-art/SKILL.md`: the root instructions ask for it before a change of an effect.
- `reports/executor-29-probe/`: its scripts, reused.
- `task.md`, the lines that name the trial, found by a search: the list of what not to carry over.
- Shader sources of three.js in `node_modules`.

## Working copies

- `.runs/executor-30/` with scripts and pictures, `.runs/screenshots/` and `.playwright-cli/`: removed. The start and the browser: ended.
- `src/browser/view/scene-depth.ts` was changed for the trial of *equal* and restored; it has no difference from the base.
- The trial was only read.

## Other places that state what changed

Searched the files git tracks, outside the submodule, for the names of the changed tokens, `stage-landscape`, `MeshBasic` and Polish words for the light and shadows of the scene. The table of `guidelines/coding-browser-module.md` got the new file. No other place states a changed value. My change took no code over.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 105–181, 702–786 and 1702–1743 and the headings, not the whole.

## Searches not found or unclear

none
