# Executor report: slice 4 (the game draws the same pixels as before)

**Status:** `done`

No file of the product was changed, so there is no commit and no diff. The branch stays at `a8600d7f`; the working tree is clean. The measurement of pixels is the slice's whole result: it shows that the drawing is unchanged by slices 2 and 3.

## Result

- Scene harness, base `80866e7c` against the branch: in the second full branch run, all 10 compared states (5 states at 336 × 152 and at 672 × 304) differ by 0 pixels from the base. In the first full branch run, 9 of 10 were 0 and one, `672x304-dust`, differed by 1 pixel (one blue unit, 86 against 85, at x=335, y=89). Two further dust runs per side were identical to each other and across sides, and the second full branch run was 0 everywhere; the single 1-unit pixel was not reproduced and its cause is not verified.
- Real game, forest alone (map run of `forestEdge` at minute 0, no campfire, clock held, computer layout): the screenshot of the scene canvas, 672 × 304, is byte-identical on base and branch (0 differing pixels).
- No picture is kept in any test or in the repository (D-554). The screenshots are in `.runs/executor-4/shots/` (ignored by git).

## What was compared, and how

**Harness (scratch, in `.runs/executor-4/`, not in the repository).** For each side, `npm run build` was run in that side's own tree (`base` is the copy at `80866e7c` with its own `npm ci`, exit 0; the branch is the worktree). `make-harness.mjs` bundles the side's built view code: `dist/browser/view/scene-view.js` (the component the page mounts), `scene-host.js` (`createSceneHost` with `pageSurroundings(window)`, `openStage`, `loadPicture` and `later` made as `src/browser/view/app.ts` `pageSceneHost` makes them), so the real host and the real stage run. The side's own React is used (an alias bug mixing two copies was fixed). The page stylesheets of the game's `index.html` are linked. `make-scenes.mjs` writes the states once, with the fixtures of the tests (`tests/view/scene-timeline-fixture.mjs`: `sent`, `withRun`, `doing`) and the gather-and-miss events of `tests/view/scene-timeline-effects.test.mjs`. The same `scenes.json` is used for both sides.

States:
- `campfire-full`: `run.campfires` has one fire on the character's tile with 60 minutes left.
- `campfire-small`: 10 minutes left.
- `campfire-out`: 0 minutes left (extinguished).
- `dust`: a gathering of sticks read with 2 pieces carried, then the same map run read at scene time 1000 with the end-of-gathering event (dust shows from 1000 to 1300 ms).
- `forest-alone`: `sent()` with `campfires: []`, no events. This is my reading of "the forest alone"; the handoff did not define it.

Sizes: the scene's place is forced by a style on `#place .scene, .scene-picture, .scene-canvas-place` to 336 × 152 or 672 × 304 CSS px at device pixel ratio 1. The probe showed the canvas at 336 × 152 for the small size; the 672 × 304 canvas is the same drawing at the larger size. (An earlier run without the forced size gave 672 × 304 canvases for both, so those were not the small size and were discarded.)

Clock: held by an init script that replaces `performance.now` and `requestAnimationFrame`; the driver moves time with `__tick(ms)`. Playwright's own clock (`page.clock`) hung on the first runs, so it is not used. Before each tick the driver waits 2 s of real time, so that the pictures finish loading; without the waits the first runs were not repeatable on either side (in the first unwaited run, `campfire-full` at 336 × 152 differed by 527 pixels, but base repeat runs and branch repeat runs disagreed among themselves on that state, so the difference was a loading race and not a code difference). With the waits, base repeats and branch repeats agree exactly.

Browser: Playwright CLI 0.1.22, Chromium, WebGL2 available; the renderer of this browser was `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU ... Direct3D11 ...)`, so the scene is drawn by the card, not in software. Free memory before each browser: between 7.8 and 10.5 GB (the rule is 6 GB); one browser at a time, closed after each run.

**Real game.** `npm run local` in each side (branch: `https://127.0.0.1:56756`; base: `https://127.0.0.1:57588`). Account made through the login card with `agent@example.test` (made up); character "Agent"; „Mapy” → „Skraj lasu” → „Wejdź jako Agent →”; „Pomiń samouczek” (the tutorial of the map run). Then the held clock of `loop2-play` (install, reload, pauseAt at now+60 s, back, Wznów, runFor 2300 ms, wait 400 ms) and the screenshot of `.scene canvas`. Both sides gave `[672, 304, true]` (canvas size and WebGL2). The renderer name was not read in the game session (the probe line was not in the script), so for the game the card is shown only by the harness browser above; both game sides ran in the same browser setup.

## Checks

| Check | Command or method | Exit or result |
|---|---|---|
| Base install | `npm ci` in `.runs/executor-4/base` | exit 0 |
| Builds | `npm run build` in both sides | exit 0 both (`.runs/executor-4/branch-build.log`, `base-build.log`) |
| States, first set | `make-scenes.mjs`, 5 states | ok, JSON round-trip checked |
| Harness set 1 (with waits) | `driver-base.js`, `driver-branch.js` via `playwright-cli run-code` | exit 0 both |
| Pixel comparison, run 1 | `compare.py` (PIL) | 9 × 0; `672x304-dust` 1 pixel |
| Pixel comparison, run 2 | `driver-branch.js` again, `compare.py` | 10 × 0 |
| Dust repeats | `dust-base.js` and `dust-branch.js`, 2 reps each | all four identical; identical to base driver file |
| Campfire repeats | `rep-base*.js`, `rep-branch*.js` | repeats identical per side after waits |
| Game forest alone | `game-held-base.js`, `game-held-branch.js` | 0 differing pixels |
| Tests `npm test -- tests/view/scene-marks.test.mjs`, `scene-stage-landscape.test.mjs` | not run: no file changed | n/a |
| Full gate `npm test` | not run (as the handoff asks) | n/a |

## Working copies

- Base copy `.runs/executor-4/base` (detached at `80866e7c`, with `npm ci` and `dist/`): removed with `git worktree remove --force` and `git worktree prune`. It no longer appears in `git worktree list`.
- Harness page copies `.runs/executor-4/www-base` and `www-branch` (copies of `dist/public` with the bundle): removed after the static servers on ports 8801 and 8802 were stopped.
- Local game starts of both sides stopped with `npm run local:stop` (in the worktree and in the base copy).
- `.playwright-cli/` in the worktree removed (it held the console of the game session, with the made-up account).
- Kept in `.runs/executor-4/` (ignored by git): the harness scripts (`make-scenes.mjs`, `make-harness.mjs`, `driver-*.js`, `dust-*.js`, `rep-*.js`, `game-held-*.js`, `compare.py`), `scenes.json`, `harness.html`, the screenshots in `shots/` and `shots-run1/`, `compare.json`, and the logs (`base-npm-ci.log`, `*-build.log`, `local-*.log`, `result-*.json`, `err-*.txt`). These are inputs of this report; the cycle may delete them with `.runs/`.

## Choices made

- Harness instead of play: as the coordinator decided (option 1 of my earlier question). The harness uses the side's real view code and host, not the game page; the game page was compared once, for forest alone, as the coordinator asked.
- Held clock by an init script instead of Playwright's clock: Playwright's clock hung twice on the scene's frames; way rejected: `page.clock`, cost: the page's own timers are not held (the harness has no timers of its own in the drawing, and the `later` timers of the host are real).
- Real waits of 2 s before and after each tick instead of waiting for a condition: the picture loads are real-time promises; way rejected: a wait for the canvas only, which still raced (the canvas appears before every picture the next frame needs); cost: the run takes about 10 minutes per side.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-browser-module.md` and the rest of the handoff's *Read* list: not needed, since no file changed.
- `src/browser/view/stage-*.ts` and `scene-timeline.ts`: read only where named earlier (`scene-timeline.ts` lines ~255-292, `scene-picture.ts` ~167-188, `scene-host.ts` ~190-260, ~370-520, ~660-730, `stage.ts` ~112-140).

## Searches not found or unclear

- The exact renderer name in the game session: not read (the probe was not in the game script). Covered only by the harness browser's probe.
- The cause of the single 1-unit pixel in `672x304-dust` in the first branch run: not verified; not reproduced in the second branch run (0) or in two dust repeats per side. Guess, not checked: a rounding or timing race of the dust frame in one run.
- The meaning of "the forest alone" in the handoff: not defined there; I used the state described above.

## Other places that state what changed

None: no file of the product was changed.

## Defects left uncorrected

None observed in the drawing code. The 1-pixel difference above is recorded, not attributed.
