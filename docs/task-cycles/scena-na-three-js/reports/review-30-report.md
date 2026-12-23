PASS 435e07ccbb2889f9a26633cfecd8a6bfb8b914a7

Slice 30, range 92ffb59b..435e07cc. No blocking finding.

## Findings

### Critical

none

### Important

none

### Minor

1. **The extinguished campfire throws no shadow, and the comment gives a reason that does not fit it.** `src/browser/view/stage-things.ts:43-48`. `SHADOWLESS_HREFS` holds the sheet of the full flame by its address, and the extinguished fire is the same sheet drawn grey. The comment says "flames and dust, which let the light through", but grey stones and logs let none through. The sticks, the moss and the bush beside it do throw shadows, so the cold fire alone looks laid on the snow. The task names only trees and figures, so no requirement is missed. The executor's report ("still props throw them") does not name the exception. Evidence: the address is the only thing `thingCard` tests (`throwsShadow = !SHADOWLESS_HREFS.has(href)`), and `scene-timeline.ts` gives the extinguished fire `SCENE_FIRE.picture` with `grey: true`; seen on the author's `slice-30-light.png`, first picture.
2. **The change of the shader fails silently.** `src/browser/view/stage-light.ts`, `lightFromGround`. `String.replace` on `#include <fog_vertex>` does nothing where the text is absent, and the lines also rely on `vViewPosition` and `vNormal`. After an upgrade of three.js that renames the first, no error comes: pictures are again lit by their own face, a figure before the fire turns cold, and no test sees it (D-554). A thrown error where the text is not found would show it. It works with the installed 0.187.0. The same pattern stood in `materialOf` before this slice.
3. **The styleguide's list of values judged by eye is behind the token file.** `guidelines/styleguide-browser-view.md`, rule "Every value with its source", the item on the look of an effect that no place settles. It says such values are "today" the two opacities of the glow of Otulina, accepted by the human in a remark on the request. Nine tokens of the light now carry this form of source ("read from no place; judged by eye ..."), before any such remark. D-415 and D-553 allow the maker's choice, and the plan's section asks for this source, so the tokens are right and the sentence is stale. It may be the work of a later slice, whose text I did not have.

## Out of scope

- **Each opening and release of a stage leaves 4 textures and 3 framebuffers on the shared context.** Measured the same on the base 92ffb59b and on the head, so this slice does not bring it. The textures have no storage from `texStorage2D`; I take them for the library's own placeholders. The shadow picture, 2048 x 1024, is given back.

## Declined to judge

- The first use of a picture, or a frame's time with the shadow picture, on a weak device: the author names it as unchecked, and I had one computer with a strong card.
- Glow of bright places, blur, tint, cold layer, frost, specks, and the numbers of luminance and contrast: later slices.
- Whether the chosen colours please: the maker picks and judges them (D-415).

## The trust boundary: `assets/sprites/**`

The range changes no file under `assets/` (`git diff --stat 92ffb59b..435e07cc -- assets` is empty). `--scene-sky` and `scene-landscape.ts` are unchanged too, so the still picture has nothing to be made anew from, and `tests/forest-scene.test.mjs` passes. No new input from outside comes in: the light reads the tokens through `scene-look.ts`, unchanged, which throws on a missing or malformed value, and the constants of the scene's data. A fog strength of 0 divides by zero in `fogOf` and gives a fog with an endless end, which is no fog; no such value is set.

## What I verified of the author's claims

Own page over `openStage` of the head, drawn in Chrome by `ANGLE (NVIDIA GeForce RTX 3070 Ti Laptop GPU ... D3D11)`, with the real tokens and sprites:

| Claim | Result |
| --- | --- |
| The burning fire does not darken | No channel of any pixel below its file: all 4 frames, full and small flame, at canvas scales 1, 2, 3 and 4 (411 pixels of the picture). This also closes the small flame at 336 x 152, which the author left unmeasured. |
| No pixel moves | The standing mage in daylight: each of its 12 colours gives exactly one colour on the canvas, at the file's place, at scales 1, 2, 3 and 4. 1 level darker at most. |
| Fire warms what is near, the small one less, an extinguished one nothing | Snow under the fire 224, 210, 231 full, 212, 206, 230 small, 197, 200, 229 without; it fades to both sides. With an extinguished fire all 8 squares equal those with no fire. |
| A figure is warmed by nearness | Mean colour of the mage 155, 84, 110 near the full flame, 140, 80, 109 far from it. |
| Shadows | Mage, wolf, dead wolf, bear and fox darken snow outside their own picture (74, 150, 74, 340 and 154 pixels of the scene). |
| A stage opened again draws the same | Byte for byte, 4 times on one context; no GL error, no shader failure. |

The dead mage in its last frame darkens only 2 pixels of snow outside its picture. It does throw a shadow, but it lies low and covers it: the fall's first frames show 74, 66, 35 and 15. I hold this for right by the geometry and for no finding; the author's "each shadow starts at the feet" says more for that case than can be seen.

By reading: the fog starts at the least line of `SCENE_PROPS` and `SCENE_FIRE` (122), uses the depth along the straight camera, and gives about 54 % at the farthest tree (line 102); things have it off, and all stand at line 122 or nearer. The normal, the place for light and the depth for fog are set apart in the shader, so lighting from the ground does not move the fog. Nothing darkens the corners. Colours and strengths stand in tokens, geometry in code, none in the game's data (D-553, D-315, D-415). The table of the coding guidelines got its row. No branch made for a test, no reserved choice, no screenshot among the commits, no invariant test changed.

The author's walk agrees with the change: it says the look alters, its cases follow from the section, and each unchecked case has a reason. I looked at the four published screenshots. No test was written; D-554 leaves the drawing side without an automatic one.

## Checks

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view` | 0 |
| `npx prettier --check` over `stage*.ts`, `tokens.css`, `coding-browser-module.md` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/view/scene-look.test.mjs` | 0 |
| `npm test -- tests/forest-scene.test.mjs` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |

Manual: the page above, `reports/review-30-probe/` (`probe.ts` bundled with esbuild, `index.html`, `run.js` for the light, `live.js` for what stays on the context and for shadows, the latter also against the base). To run it again, put the files in a directory directly under `.runs/`, with copies of `tokens.css` and `assets/sprites` as `sprites`, and serve it. `live.js` also opens `base.html`, the same page over a copy of the base's `src/browser`.

Not run: the full gate and `progression`, forbidden by the handoff; the walk in the whole game, which I did not repeat. No check ran over 15 minutes.

## Reaches beyond the dispatch

- `stage-camera.ts`, `scene-depth.ts`, `scene-look.ts`, `scene-sprite.ts`, parts of `scene-timeline.ts`, `sim/data/scene.ts` and `sim/data/scene-landscape.ts`: what the light is built on.
- Shader chunks, `WebGLShadowMap.js`, `DirectionalLight.js`, `LightShadow.js` and parts of `WebGLRenderer.js` of three.js 0.187.0: whether the added lines and the release are right.
- D-38: what it says of the source of a value.
- The author's four screenshots at commit fab464e0, and `executor-30-probe/shoot.mjs`.

## Working copies

`.runs/review-30/` (the page, a copy of the base's `src/browser`, sprites, screenshots, the browser tool's files): removed. The browser and the page's server that I started: ended.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 105-181, 702-786, 1702-1743 and the headings, not the whole.
- `.claude/skills/loop2-play/SKILL.md`: not read; I did not run the game itself.

## Searches not found or unclear

none
