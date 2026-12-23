# Report: executor of slice 32 — frost and specks over everything the canvas draws

- **Status:** done
- **Commit:** 79ad381d on `task/scena-na-three-js`, base 359f0454

## Files

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/stage-overlay.ts` (new) | 164 | 0 |
| `src/browser/view/stage.ts` | 4 | 0 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

## How it works

After the finish, `stage-overlay.ts` draws one opaque-or-empty picture of 336 × 152, sampled without smoothing, over the whole canvas. The frost is a pure rule of pixel, thickness and edge with the teeth and crystals of the deleted CSS; the specks are stamped over it in their tokens' colours. The frost is repainted only when its thickness changes, the picture only when the thickness or the specks change.

## Checks

Run on the committed content, after `git add`:

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view` | 0 |
| `npx prettier --check` over the three files of *Change* | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |

- `python -B .the-way/elements/common/foundation_check.py`: one error, `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`, the one the reports of slices 29 to 31 give. Not measured on my base; this slice touches neither file.
- Not run: the full gate and `progression` (handoff). No check ran over 15 minutes.
- No test written. The D-372 sentence "The frost lies over the layer of the tint" can be held by no test here: the drawing side has none (D-554) and jsdom draws no WebGL. The walk checked it.

## Own-work check

The requirement most likely to fail: the frost keeps today's shape and growth. Check: the game of this branch and the game at 32172129 side by side on the same composed states, the pixels of the three frost colours compared one by one in screenshots of `.scene`. The base draws them a few levels of 255 off the tokens, so both sides were matched within 4 levels; the new game draws them exactly.

| Thickness, state | 672 × 304 | 336 × 152 | cropped sides (window 320 px) |
| --- | --- | --- | --- |
| 0 | no frost, 0 differ | 0 differ | 0 differ |
| 1 | 0 differ, outline alone (1148 px) | 0 differ (287) | 0 differ (172) |
| 8 | 0 differ (fill 22412, outline 3692, crystals 412) | 0 differ | 0 differ |
| 16, cool and streak 540 | 0 differ (50432, 3444, 1056) | 0 differ | 0 differ |
| 16, after a death of cold | 0 differ in the outer 16 px | not looked at | not looked at |

After the death, 800 pixels in the middle of the frame "differ": near-white pixels of the two different landscapes within the tolerance, none in the frost's ring.

## The walk

Windows 11, Chrome through playwright-cli, two local starts on `https://127.0.0.1` (this branch and 32172129), made-up account `walk32@example.test`, states composed with the simulation and sent by the save request.

- **Renderer**, from the game's own canvas, still picture absent, at 672 × 304, 336 × 152 and cropped: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`.

| Case | By what | Verdict |
| --- | --- | --- |
| Frost at 1, 8, 16 px, both sizes and cropped, as at 32172129 | pixel comparison above | right |
| Frost over the tint (D-372) and over the cold layer | exact token colours and counts at the cool tint, at streak 540 and after a death of cold | right, identical counts |
| Specks through a completion, both sizes | held clock, six instants; the speck pixels set against the data of `SCENE_MOMENTS` | right: 3, 13, 24, 24, 14 (11 at the small size) specks, each set exactly that of one instant, whole blocks, none after the effect |
| Speck colours | screenshot pixels | exact `#b21818` and `#985a3b`, sharp |
| Return to a completed run, and after a reload | screenshot after the end window is closed | no speck, frost stays |
| Paused map run before the completion | screenshot | no speck |
| Frost under the player's pause | with the page's filter on, beside 32172129 | greyed with the scene, same shape; seen, grey values not set against each other pixel by pixel |
| Loss and regain of the context | still picture while lost; screenshot before and after | the same picture byte for byte |
| Side observation | console of both sessions | the one game line is the `context-lost` I caused |

The one-row difference of the small size's screenshot (executor 31) holds: the specks there match the data one row lower.

- **Colours of effects:** the frost and speck tokens are unchanged; `tokens.css` is not in *Change*. Reckoned against the snow at completion as executor 31 measured it (luminance 0.593): bright speck 4.2:1, faint 3.3:1. The frost's contrast is slice 33's.
- **What fell wrong and was corrected:** nothing in the product. Faults of my probe scripts only (the pause filter left on the first comparison, element screenshots of the cropped size).

### What I did not check

- Another browser, card, system or a real phone; a fractional density or density 2.
- The time a frame takes with the overlay.
- The badge and the plaques over the frost: they are elements of the page over the canvas, unchanged by this slice, and the badge was hidden for the comparison.
- A discovery and a death of cold at the small sizes.
- Left to slice 33: the luminance bound and the frost's contrast on the new snow.

### Screenshots

Repository `github.com/mariusznazar/screenshots`, branch `loop2/scena-na-three-js`. The badge and the end window are hidden. I looked at each picture before the push.

![Frost at 1, 8 and 16 pixels: left the game at 32172129, right this slice](https://github.com/mariusznazar/screenshots/blob/0e789dcdc9197014ac289c5c43f1f37e37798164/loop2/scena-na-three-js/slice-32-frost.png?raw=true)

![Frost at the warm tint and over the cold layer of a death; under the pause, new and base](https://github.com/mariusznazar/screenshots/blob/0e789dcdc9197014ac289c5c43f1f37e37798164/loop2/scena-na-three-js/slice-32-frost-light.png?raw=true)

![Specks at two instants of a completion; after the effect and on the return](https://github.com/mariusznazar/screenshots/blob/0e789dcdc9197014ac289c5c43f1f37e37798164/loop2/scena-na-three-js/slice-32-specks.png?raw=true)

![Small and cropped sizes: frost beside the base, specks, a paused run](https://github.com/mariusznazar/screenshots/blob/0e789dcdc9197014ac289c5c43f1f37e37798164/loop2/scena-na-three-js/slice-32-small.png?raw=true)

Console: `.runs/checks/slice-32-console.txt` (ignored by git). The chronicle was not saved: no error of the game beyond the one I caused.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| A picture painted in TypeScript and laid by the library's plain material | a shader of its own: it needs the full-screen triangle and vertex shader of `stage-finish.ts` a second time, or a change of that file outside *Change* | a repaint of 336 × 152 on each step of a speck, about 2 s per completion |
| The teeth written as strings, one period each | numbers of runs | looks of the code only |
| Frost colours and specks kept | new values for the new light: `tokens.css` is not in *Change* | slice 33 may have to change the frost's outline, as the spec's aim says |

## Reaches beyond the dispatch

- `scene-timeline.ts`, `scene-look.ts`, `sim/data/scene.ts`, `stage-finish.ts`, `stage-camera.ts`, `stage-things.ts`: what the overlay receives and how the stage draws.
- `executor-31-probe/` (`compose.mjs`, `shoot.mjs`, `probe.ts`) and `.claude/skills/loop2-play/compose-state.mjs`: the states of the walk.
- `guidelines/styleguide-browser-view.md`, lines 170–185, 735–755, 1705–1740: the places that state the frost.
- `.claude/skills/loop2-scene-art/png.mjs`: reading the screenshots.
- The deleted rules of `src/browser/run-screen.css` at 32172129 stand at lines 1750–1900 and 1970–2000, about where the plan says; the handoff's current ranges (1345–1366, 1428) do not hold them.

## Working copies

- `.runs/executor-32/` (with the worktree of 32172129 in `base/`, removed by `git worktree remove` and pruned, and the clone of the screenshots), `.runs/executor-32.log`, `.playwright-cli/`: removed. Both starts and both browsers ended.
- The scripts are in `reports/executor-32-probe/`; their paths point at the removed directory.
- The trial was not read.

## Other places that state what changed

Searched the files git tracks, outside the submodule, for `scene-frost`, `scene-speck(s)`, `stage-finish`, `stage-light.ts`, and read the styleguide's passages on the frost.

- Changed: the table of `guidelines/coding-browser-module.md` (row of `stage-overlay.ts`).
- Named, not changed: `guidelines/styleguide-browser-view.md` line 1731 (the frost is built by CSS), lines 176–179 (its geometry stands in TypeScript "as percentages of the frame" and its periods in the rules of the frost; the periods now stand in `stage-overlay.ts`) and line 1727 (the order of layers as HTML layers). Slice 34.
- Named, not changed: `foundations/decisions.md`, D-372 *Verification*, "tests: … the frost over the layer of the tint": no test holds that order since slice 18.

My change took no code over beyond the shape of the frost and specks from the deleted CSS.

## Unread material

- `guidelines/styleguide-browser-view.md`: read the three ranges above, not the whole.
- `foundations/decisions.md`: D-271, D-315 and D-372 read at the dispatch's ranges.

## Searches not found or unclear

- The handoff's current ranges for the frost and the specks in `run-screen.css` at 32172129 are wrong (see "Reaches").
