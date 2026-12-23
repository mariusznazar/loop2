# Report: executor of slice 27 — three.js draws sky, snow and forest, and the held clock is tried

- **Status:** done with concerns (see "Problems as observed", points 1 and 2; neither blocks the slice)
- **Commit:** 810400e5 on `task/scena-na-three-js`, base 390e045c
- **The question of the clock:** holding the browser's clock holds the scene. No switch was added to the game.

## Files

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/stage.ts` | 93 | 2 |
| `src/browser/view/stage-camera.ts` (new) | 64 | 0 |
| `src/browser/view/stage-landscape.ts` (new) | 158 | 0 |
| `guidelines/coding-browser-module.md` | 2 | 0 |

## Checks

Run on the final code, one at a time:

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view` | 0 |
| `npx prettier --check` over the four files | 0 |
| `npm test -- tests/view/scene-host.test.mjs` | 0 |
| `npm test -- tests/view/scene-host-failures.test.mjs` | 0 |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| two pictures of one held moment, byte for byte, in the browser | equal at three moments, in two runs |

Beyond the section, each exit 0: `tests/view/scene-view.test.mjs`, `run-screen.test.mjs`, `run-screen-state.test.mjs`, `run-screen-phone.test.mjs`, `run-screen-phone-acts.test.mjs`, `run-screen-phone-look.test.mjs` (all under `tests/view/`), `tests/invariants/test_application_build_output.py`, `tests/invariants/test_cross_part_imports.py`, `tests/forest-scene.test.mjs`.

`python -B .the-way/elements/common/foundation_check.py`: exit 1, one error: `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`. It fails with the same error on the slice's base, measured in a worktree of 390e045c, so it is not this slice's. It will stop the full gate until somebody repairs it.

Not run: the full gate and `progression` (the handoff forbids them). No test was written: the spec gives the drawing side no automatic test (D-554), so there is no failing run to show. No check ran over 15 minutes.

## Own-work check

| Requirement | Check | What it showed |
| --- | --- | --- |
| `Stage.release` does not lose the context | an error thrown inside a draw, then a new entry | the same canvas, a new stage; the picture before and after is byte-equal (sha256 c0678062…) |
| release gives back everything | counted create and delete calls of WebGL over two rounds | all buffers, programs, shaders, vertex arrays and textures of the forest given back; 4 textures and 3 framebuffers remain per release (problem 2) |
| three.js only in `stage.ts` and `stage-*.ts` | search for `from "three` in `src` | only the three stage files |
| messages of level `log` dropped, warnings and errors kept | loss, regain, broken shader | no "Context Lost."; the shader's error text is there |
| canvas = CSS size × density | densities 1, 1.25, 2, 2.625 | 672×304, 840×380, 1344×608 at the large size; 336×152, 672×304, 882×399 at the small one |

## The walk

Windows 11, Chrome through playwright-cli 0.1.22, local start `https://127.0.0.1:53495`, a made-up account at `example.test`, a composed state in which the character explores.

- **Renderer name**, read from the game's own canvas, with the still picture absent: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. The browser was opened with the arguments `--use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist`, for the phone layout too.
- **Size of `main.js`:** 1,332,866 bytes (389,067 with gzip). With the `stage.ts` of the base it is 795,113 (254,185 with gzip): the library adds 537,753 bytes, 134,882 with gzip.

### Commands of the clock

In one `playwright-cli run-code` script:

```js
await page.clock.install();                                   // before the page loads
await page.reload();                                          // on the base screen, `#/`
await page.clock.pauseAt(new Date(Date.now() + 60000));       // held before entering the run screen
// click "Wróć do przejścia", wait for `.scene canvas`, click "Wznów"
await page.clock.runFor(2300);                                // on to the wanted moment
await page.waitForTimeout(400);                               // real time, for the CSS transition of the badge
await page.locator(".scene").screenshot({ path: "a.png" });
await page.waitForTimeout(1000);
await page.locator(".scene").screenshot({ path: "b.png" });   // a.png and b.png are byte-equal
await page.clock.resume();                                    // as the last line, else run-code did not return
```

Two things the next slices need:

- **The real-time wait after `runFor`.** The clock does not hold CSS transitions. My first run took the pictures at once and one pair of two differed; the width of the badge's bar read 3.31 and then 3.80 under a held clock. With the wait every pair was equal. The spec foresees this (200 ms after the last reading).
- **`resume()` at the end.** Without it `run-code` did not return although the script had finished. Cause guessed: the tool waits for a timer of the page.

### Cases

| Case | Verdict | What was seen |
| --- | --- | --- |
| Held clock, two pictures | right | moments 2300, 6300 and 6617 ms after „Wznów”: `performance.now()` stood still, each pair byte-equal; a second run on the final code gave the same three files |
| First entry: still picture gives way to the scene | right | the place was never empty at any change of the page or frame: still, then canvas |
| No shift of the forest | right | at 336×152, 153 of 51,072 pixels differ from the still picture; at 672×304 the best fit over shifts of ±2 px is 0,0 |
| Return from another screen | right | the canvas at once, no still picture in between |
| Frames drawn | right | none in a pause or on another screen; drawn while the scene goes on |
| Loss through `WEBGL_lose_context` | right | still picture and sentence, one line `code=context-lost`, the run goes on |
| Regain | right | the same canvas; the picture is byte-equal to the one before the loss |
| Lost and still lost at the next entry | right | a new canvas, the scene drawn |
| Pictures blocked once | right | still picture without the sentence, then the scene; no line in the console |
| Pictures blocked throughout | right | „Nie da się teraz pokazać animacji, ale gra działa dalej.”, one line `code=pictures-missing`, minutes pass; the next entry unblocked draws the scene |
| Shader that does not compile | right | the library's error text, one line `kind=StageShaderError code=scene-error`; the next entry draws |
| Error thrown while drawing | right | one line `kind=RangeError code=scene-error`; the next entry draws |
| No WebGL 2 | right | one line `code=webgl-unavailable`, still picture and sentence |
| Both sizes, densities 1 and 2 | right | the small scene at density 2 is the same picture as the large one at density 1 |
| Phone layout, 360×740 with touch | right | 336×152, drawn by the same card; the page does not scroll to the side |
| Setting *equal* | right after a correction | see below |
| Side observation | outside the slice | on entry in a pause the still picture is coloured and the scene that replaces it is grey, a visible change of colour. The stylesheet says so on purpose (D-322, `src/browser/run-screen.css:1263`), so I report it only |

**Setting equal.** Tried by changing `FAR_SCALE` in `scene-depth.ts`, a build, both sizes, and the still picture made by `scripts/forest-scene.mjs` into my directory. It was then restored and rebuilt; `scene-depth.ts` has no difference from the base. The first look showed uneven pixels in the snow: 1,515 pixels differed from the still picture at 336×152. I corrected the ground's mesh, which at *equal* now has a column for each pixel of the scene. After that 120 pixels differ, all in the eight columns of problem 1, none in the snow. No test guards this, as D-554 gives none for the drawing. At 672×304 many trees differ from the doubled still picture: a picture an odd number of pixels wide stands half a scene pixel off, which the large scene can show and the still picture cannot. All those differences lie in the rows of the trees (52 to 237), none in the snow below.

The blocked, shader, no-WebGL and first-entry cases ran before that correction of the mesh. After it the picture at *perspective* was equal pixel for pixel to the one before, and the clock, loss, regain, sizes and release were run on the final code.

### What I did not check

- Another browser, a real phone, another graphics card, macOS or Linux.
- A longer play, warmth of the device and battery.
- Flicker by eye: the watcher read the page at every change and frame, and the tool's recording gave only 4 and 2 frames, too few to prove more.
- Figures, props, light, glow and frost: Slices 29 to 32.

### Screenshots, looked at before the push

![The forest of the scene in perspective, 672×304](https://github.com/mariusznazar/screenshots/blob/500114c811ae94e27e1c406d4ce00155b0f1937f/loop2/scena-na-three-js/slice-27-forest-perspective.png?raw=true)

![The forest of the scene at equal scale, 672×304, a setting that is not committed](https://github.com/mariusznazar/screenshots/blob/500114c811ae94e27e1c406d4ce00155b0f1937f/loop2/scena-na-three-js/slice-27-forest-equal.png?raw=true)

The badge is hidden in both, so that only the landscape is seen.

The saved console of the walk: `.runs/checks/slice-27-console.txt` and `slice-27-console-files.txt` (ignored by git).

## Problems as observed

1. **`scripts/forest-scene.mjs` repeats a column in some trees.** At *equal*, in trees 45 and 26 pixels wide, a column of the picture is read twice, because `Math.floor((k / width) * width)` falls below `k` for k = 13 and 26 at width 45 and k = 15 at width 26. The eight columns this gives for the 45-wide trees (50, 63, 129, 142, 173, 186, 224, 237) are exactly the eight in which the scene and the still picture differ, so there the still picture is wrong and the scene right. The expression was reproduced in Node, not stepped through in the script. The script is outside my *Change*. Left as it is: at *equal* the forest changes in eight thin columns when the scene takes over; the committed *perspective* picture differs in 153 pixels, whose cause I did not trace.
2. **Four small textures and three framebuffers stay after each release.** They match what the library makes for itself in `WebGLState.js` (four empty 1×1 textures) and `WebGLRenderer.js` (three framebuffers) and does not delete in `dispose()`. A release without the loss of the context happens only after an error, at most once per entry, so the cost is small. The browser may free them once nothing refers to them; not measured.
3. **After a broken shader the browser writes its own warnings.** Up to about 20 lines `useProgram: program not valid` and `drawElements: no valid shader program in use` stand beside the game's one line, from the frame in which the shader failed. They come from the browser, not from the game.
4. `phone-measure.js` names `div.scene` as having content of 475 in a box of 336. The page does not scroll to the side. I did not compare it with the base.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| One unit of the world is one scene pixel | the trial's unit of 16 pixels | the trial's values for fog and light must be converted (fog 0.02 per unit there is per 16 pixels here) |
| No depth test in the landscape; order by `renderOrder`, all in one group | depth test | later things must be drawn after the landscape's group, in an order the slice gives |
| `MeshBasicMaterial` | a lit material now | Slice 30 changes the material when it adds the light; the ground already has normals |
| Trees stand 1/64 of a scene pixel to the left (`EDGE_SETTLED`) | the exact place | without it the card picks either neighbour at half-pixel edges in the small scene |
| The ground is a mesh with a row per line, at *equal* a column per pixel too | one plane | more triangles at *equal* only |
| Own text for a shader's error | the library's | setting `onShaderError` silences the library's text, so the stage writes it |
| A context lost while no stage stood on it is told as a loss at opening | an exception | none seen: the next entry takes a new canvas |

No adaptation of the plan was needed and no invariant test was changed.

## Reaches beyond the dispatch

- `spec.md` lines 1–84 and the headings of the slices in `plan.md`: how the later drawing slices lean on this one.
- `scene-host.ts`, `scene-pictures.ts`, `scene-view.tsx`, `scene-timeline.ts`, `scene-landscape.ts`, `scripts/forest-scene.mjs`, passages of `tokens.css` and `run-screen.css`: the interface, the data and the colours the stage draws from.
- The source of three.js 0.187.0 in `node_modules`: what release, loss and shader errors do.
- The trial's `trial/check.mjs`, read only: the arguments of the browser.
- `reports/executor-26-report.md`: the state left by the slice before.

## Working copies

- `.runs/executor-27/` with scripts and pictures: removed.
- `.runs/executor-27/base`, a worktree of 390e045c: removed with `git worktree remove --force`, then `git worktree prune`.
- `.runs/screenshots/`, a clone: removed after the push. `.playwright-cli/`, made by the tool: removed.
- The local start of the game and the browser: ended. The trial was only read.

## Other places that state what changed

Searched the files git tracks for `stage.ts`, `openStage` and `stage-*`, outside the submodule. `src/browser/view/app.ts:52` and `:384` only pass the opener on. The table of `guidelines/coding-browser-module.md` got the two new files. Tests use stand-ins and state nothing about the drawing. No place says any more that the stage draws nothing. My change took no code over from elsewhere.

## Unread material

none

## Searches not found or unclear

none
