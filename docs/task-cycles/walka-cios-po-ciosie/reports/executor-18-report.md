# Report - executor of slice 18

**Status:** done

## Commit and files

`544423a5` feat: :sparkles: let the stage draw a given rectangle of the scene on its whole canvas

| File | + | - |
|---|---|---|
| src/browser/view/scene-closer-view.ts (outside *Change*) | 4 | 3 |
| src/browser/view/stage-camera.ts | 13 | 8 |
| src/browser/view/stage-finish.ts | 10 | 4 |
| src/browser/view/stage-things.ts | 31 | 9 |
| src/browser/view/stage-weather.ts | 34 | 16 |
| src/browser/view/stage.ts | 12 | 7 |
| tests/view/scene-stage-figure.test.mjs | 57 | 3 |
| tests/view/scene-stage-weather.test.mjs | 44 | 0 |

## What was made

- `Stage.draw(shown, size, view?)`; without `view` the whole frame.
- `frameCamera(camera, view)` in `stage-camera.ts` sets the view offset; the camera does not move.
- Cards are rounded to whole pixels of the canvas through the view (`onWholePixel`, from `placeInFrame` / `placeInScene`).
- The blur is told the line of the scene at the top of the canvas and the number of lines on it (`seenLines`). The heat shader is told the rectangle (`heatSeen`): its line, its side edges and the size of its shift are counted in the scene.
- Frost, specks, grains and bands are unchanged.

## Choices

- `USUAL` of `scene-closer-view.ts` is renamed `USUAL_VIEW` and exported, so the whole frame is written once. Rejected: a second constant in the stage (a repeat). Outside my *Change*.
- The blur's radius and the spread of the glow stay counted in pixels of the frame, so under the closer view they do not grow with the picture. The section names only the line of the blur. Rejected: divide the radius by the size of the view (`--scene-blur-strength` is told in "pixels of the scene" in `src/browser/tokens.css`, so this reading is possible too). Cost if wrong: the blurred top looks slightly sharper relative to the enlarged things; one line in `stage-finish.ts`.
- Grains are not rounded through the view: the section says they follow by themselves. Under the closer view their edges are not on whole pixels of the canvas (D-349 allows uneven pixels in a fight).
- Under a view, a figure on the ground line may round to a line just above it (135.98 in the test case), so its card stands in a plane a hair farther than that of the characters. Seen in the arithmetic; no visible effect in the probe.

## Checks

| Command | Result |
|---|---|
| `npm run build` then `node --test --test-concurrency=2 tests/view/scene-stage-figure.test.mjs tests/view/scene-stage-weather.test.mjs`, with tests written and an empty `frameCamera` (first failing run) | build exit 0; 35 pass, 3 fail: the figure through the view (assertion `199.96875 67.96`), the heat (TypeError, uniform absent), the blur (assertion). Exit code not captured (piped) |
| `node --test --test-concurrency=2 tests/view/scene-stage-weather.test.mjs`, after the heat test was changed to fail by assertion | exit 1; 21 pass, 2 fail, both assertions |
| `npm run typecheck` | exit 0 |
| `npm run build` | exit 0 |
| `npm run drawings -- --build-only` | exit 0 |
| `node --test --test-concurrency=2` on scene-stage-figure, scene-stage-weather, scene-stage-landscape, scene-stage-shader, scene-depth, drawings-unit, scene-closer-view, scene-marks, scene-picture (all `tests/view/`) | exit 0; 198 pass, 0 fail |
| `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx prettier --check src/browser/view` and the two test files; `npx eslint src/browser/view` | exit 0, exit 0 |
| `node .runs/executor-18/probe.mjs` (browser probe, below) | exit 0 |

- The test "a camera given the whole frame again shows it as one given no view" is a guard of the present numbers; it was not a failing case first.
- `typecheck` and `build` ran in the foreground, not in the background as the handoff says; each ended within the call. Free memory read before the first build and before the browser: 8.5 to 9.0 GB.
- Not run: the full gate (forbidden); the simulation isolation test (nothing written in `src/browser/sim/`).

## Own-work check

Requirement most at risk: with a rectangle the real stage draws that part on the whole canvas, its changed shaders compiling. No unit test draws through `openStage`, and no test reads the GLSL.

Check: `drawing-unit.ts` was changed for one build to pass `globalThis.probeView` to `draw` (restored before the commit; `dist/drawings` rebuilt after), and the drawings page was opened in headless Chromium (Windows, served on 127.0.0.1) with no view and with `{x: 36.75, y: 33.25, width: 262.5, height: 118.75}`, on the first map and on `deadZone` (heat). Result: no "cannot draw" sentence and no shader error in the console in either run (the whole-frame run had only GPU ReadPixels performance warnings); the screenshots of `deadZone` show figures and landscape enlarged, the ground line near the lower edge, shadows following. The probe is kept as `reports/executor-18-probe.mjs`; it needs the temporary edit of `drawing-unit.ts` named above and `npm run drawings -- --build-only`.

Not checked: the heat's side edges and lines under a view by eye in motion (only that the shader compiles and draws); the blur line by eye; the blizzard under a view.

## Walk

The slice alters no behaviour a player sees: nothing in the game or on the drawings page gives the stage a rectangle. No walk. To do 7 is left to Slice 24, as the section gives.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md` (AGENTS.md asks for it before a change of browser-view): lines 1-60 and a search for the camera, blur and frost sentences; the file is about 90k tokens and was not read whole.
- `.claude/skills/loop2-scene-art/SKILL.md` (AGENTS.md), whole.
- `stage-light.ts`, parts of `stage-overlay.ts`, `scene-host.ts`, `drawing-unit.ts`, `drawings-page.tsx`, `scripts/drawings.mjs`, `tokens.css` line 231, the `deadZone` row of `maps.ts`: to see who calls the stage and for the probe.

## Working copies

`.runs/executor-18/` (probe, screenshots, a saved copy of `drawing-unit.ts`): removed. The log files `.runs/*18.log`: removed. `dist/drawings` rebuilt from the committed source.

## Other places that state what changed

Searched (git-tracked files without `.the-way`, `assets`, `foundations`): "line of the frame", "pixels stay equal", "draws the whole frame", "whole pixels of the canvas", `USUAL`, `createStageCamera`.

- Changed: the comment of `heatShift` in `stage-weather.ts`; the head comment of `stage-things.ts`; the comments of `heatBend`, `BLUR_LINE` and the `show`/`draw` types.
- Named only, outside my *Change*: `src/browser/sim/data/figure-parts.ts:14` says a part's "pixels stay equal (D-349)", which under the closer view no longer holds.
- Left as true: the head of `src/browser/drawings/drawing-unit.ts` (the drawings page draws the whole frame).
- No repeat of code was taken over.

## Unread material

- `docs/task-cycles/walka-cios-po-ciosie/task.md:59-66` and `spec.md:148-166`: read as the handoff copies them.
- Everything else of *Read* was read whole.

## Searches not found or unclear

- "the line and edges by which heat bends": the edges were read as the two sides of the scene at which a corner is not moved.
- "In pixels of the scene" for the blur's radius under a closer view is not settled by the section or the spec (see Choices).
