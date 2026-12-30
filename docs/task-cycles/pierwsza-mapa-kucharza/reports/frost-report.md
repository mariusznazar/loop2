# The measured frost ground of „Las — rozstaje” (open part of slice 23)

**Status:** done

**Commit:** 7f806f1cf `test: :white_check_mark: hold the frost on the measured ground of Las — rozstaje` (on 71c7e7616)

**File changed:** `tests/view/scene-frost-contrast.test.mjs`, +3 -1: the row `forestCrossroads` and the date 2026-12-30 in the header comment.

## Row and contrast

| State | Colour | Better of outline and fill |
|---|---|---|
| streak 0 | `#968e87` | 3.09 |
| full streak | `#af8671` | 3.10 |
| completion | `#b68736` | 3.09 |
| after a death of cold | `#7b8ec3` | 3.09 |

All four pass 3:1. No token or drawing changed. All four worst pixels are in the computer layout; the phone layout gave 3.20 to 3.28.

## Method

- Script: `.runs/frost/measure.mjs <address of the local start> forestGlade forestCrossroads`; output in `.runs/frost/glade.log`, every frame's value in `.runs/frost/results-forestGlade-forestCrossroads.json`.
- Headless Chromium of `playwright-core` 1.66 with `--use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist`; renderer `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, no still picture (the script stops otherwise).
- The browser is served `/main.js`, the minified bundle, not `scene-picture.js` by itself. The script therefore bundles `dist/browser/` as `scripts/build.mjs` does (checked byte for byte equal to `dist/public/main.js`), with only `scene-picture.js` changed in memory, and serves that by a Playwright route. In it `frostOf` returns 0, and the run the drawing reads has the forced streak, completion or death, the character on the tile of those fed (on `forestGlade` where it entered), that tile's resources in sight, and a full-flame campfire or none.
- Held clock, 5 s run before the first frame, 5 frames per case, density 1; 1280 × 720 (scene 672 × 304) and 360 × 740 touch (336 × 152); 4 states, with and without fire. A local account at `example.test`; the saved game is built by the simulation and checked with `loadSavedGame`; later saves of the page are aborted.
- "The outer 16 pixels of the scene" is 16 pixels of the scene's grid: 32 screenshot pixels in the computer layout, 16 in the phone layout. 16 screenshot pixels in the computer layout do not reproduce the recorded rows.
- All hints of the tutorial are marked shown. In an earlier run a hint window dimmed and covered the scene and gave a false `#968e83`.

## Proof of the method

`forestGlade`, computer layout:

| | streak 0 | full streak | completion | death of cold |
|---|---|---|---|---|
| recorded | `#87919d` | `#a18c87` | `#b4893d` | `#718dcb` |
| measured | `#87919d` | `#a18c87` | `#b4893d` | `#718dcb` |

Exact in all four. With fire one frame set read `#88919d` at streak 0 (one step of one channel). The phone layout gives other, higher-contrast colours, so the computer layout decides the row.

## Checks

| Check | Command | Exit |
|---|---|---|
| Build | `python <the shared queue's script> -- npm run build` | 0 |
| The test | `node --test --test-concurrency=2 tests/view/scene-frost-contrast.test.mjs` | 0 (4 of 4) |
| Format | `node node_modules/prettier/bin/prettier.cjs --check tests/view/scene-frost-contrast.test.mjs` | 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |

The failing run before the change is that of `executor-23-report.md` (exit 1, `every map on which a body cools has its measured ground`). Not run: other test files and the full gate, by the rules of this computer.

**Own-work check:** the requirement most at risk was that the numbers come from the same method as the other rows; the `forestGlade` reproduction above is the check. `slope3` was not measured.

**Walk:** the change alters no behaviour a user sees; it is a test literal and its comment.

**Other places that state what changed:** none; the date and the row stand only in the changed file.

**Choices:** the bundle served in place of a single module (rejected: intercepting `scene-picture.js`, which the browser never requests); `forestGlade` as the reference map. Cost if wrong: the row is re-measured with the kept script.

**Reaches beyond the dispatch:** `src/browser/view/scene-picture.ts`, `scene-timeline.ts`, `scene-moments.ts`, `src/browser/sim/data/scene.ts`, `map-rows-cook.ts`, `run.ts` and `scripts/build.mjs`, read in the parts needed to force the states and serve the script.

**Unread material:** `ui_check.md` and `walkthrough.md` (no screen or behaviour changes); `guidelines/coding.md` whole (no product code changed); `guidelines/testing.md` only its first 80 lines.

**Searches not found or unclear:** the header of the test does not say that the 16 pixels are pixels of the scene's grid, nor which frames or hint state the earlier measures used.

**Working copies:** `.runs/frost/shots/` (screenshots) and a helper `.runs/frost/edit.py`, both removed. Kept in `.runs/frost/` as the handoff asks: the script, its results and logs. The local start is stopped; its database under `.runs/local-start/` is removed by the next start.
