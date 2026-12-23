FAIL ca78579169372b36420584a8090de10e48e25d35

# Review of the whole change — Scena na three.js

Range: `git diff fd2272d1..ca785791`, 103 files, +10919/-6696. Reviewed worktree: ``.

Blocking: 1 (Important). Minor within the task: 10. Out of scope: 1. Contradictions: 1.

## Blocking findings

### 1. Important — an error in the scene's own code takes down the whole screen of the map run

- **Where:** `src/browser/view/scene-view.tsx:203`, `const drawing = sceneDrawing(state);`
- **Slice:** 17 (commit 0e916070); slice 20 (f2d6a36c) put the component on the run screen.
- **What:** the component computes the description of the scene during React's render, outside the host. The host guards its own call of the same code, the component does not. When `sceneDrawing` or a function it calls throws, React unmounts the whole root: the player loses the program, the rows, the header and the pause button. No still picture and no sentence stands, and the host stays `drawn`, so no `scene-not-drawn` line is written.
- **Why it blocks:** To do 11 of the task and D-551 ask the opposite: "An error in the scene's own code ends the same way and leaves the rest of the screen working". The spec, decisions 4 and 6, names computing the description among the guarded calls and says that an error of the scene's code cannot reach React.
- **Evidence:** `reports/review-whole-probe/probe.test.mjs` draws the whole run screen with a real host, then takes away `SCENE_FIRE.place` and gives a state with a campfire on the tile. Before: 2 children, 411 characters. After: 0 children, 0 characters, and `Cannot read properties of undefined (reading 'x')` thrown out of `screen.update`. The same state without the fault: 2 children, 405 characters. The fault is injected; I know of no game state that sets it off today.
- **Why the tests pass:** the case of a description that cannot be computed in `tests/view/scene-host-failures.test.mjs` runs the host alone, never the component.
- **Way out:** let the component take what it draws from the host's guarded reading, or guard its call and end in the same `scene-error` state, with a test at the run screen.
- **Contradiction: yes — D-551**

## Minor findings within the task

1. `src/browser/view/scene-host.ts:580` (`cover`; slices 15, 16) — after the end-of-run window goes, the host still holds the scene as out of sight until the browser's observer reports, so no frame is drawn at once and the old one (the dead character after „Restart”) can show for a moment. Probe: 0 frames at the uncovering, 1 after the observer's word. The entry to the screen handles this case (`setEntered`), `setCovered` does not. Seen in the probe, not on a screen.
2. `src/browser/view/scene-host.ts` (slices 16, 27) — a context lost before the stage is opened (while pictures load) or after a `scene-error` has no listener, so the scene comes back only at a later entry, where D-551 says it comes back by itself. Found by reading, not reproduced; the window is narrow.
3. `src/browser/view/stage-finish.ts:112-130` (slice 31) — the `texture2D` calls inside the loop of the blur give the shader warning X3595 in the player's console, as the report of executor 36 says. I did not reproduce it. A read at an explicit level avoids it.
4. `src/browser/view/run-screen.tsx:504-521` (slice 20) — `beingDrawn` stays true when the drawing between throws, so every later end of an effect is only noted. A `try`/`finally` closes it.
5. `src/browser/view/stage-things.ts:50-54` (slice 30, review 30) — the extinguished fire throws no shadow and the comment gives an untrue reason.
6. `src/browser/view/stage-light.ts:76`, `src/browser/view/stage-things.ts:109,113` (slice 30, review 30) — replacing text in the shader of three.js does nothing, silently, when an update of the library changes that text.
7. `src/browser/tokens.css:218` (slice 8, review 8) — the source of `--scene-sky` names "the pictures of the forest shown with the design of this task" with no address; a reader of the repository cannot find them.
8. `tests/forest-scene.test.mjs` (slice 8, review 8) — nothing checks that `forest-scene.png` holds pixels alone. I read its chunks: IHDR, IDAT, IEND.
9. `tests/view/scene-frost-contrast.test.mjs:43-49` (slice 33, review 33) — the comment says trees are left out of the measurement, but not that a margin of one pixel around them is too.
10. `tests/view/scene-host.test.mjs`, `scene-host-failures.test.mjs`, `scene-host-page.test.mjs`, `scene-view.test.mjs`, `run-screen.test.mjs`, `end-window-game.test.mjs` (slices 15-22) — six files build their own stand-in of the host's surroundings, so a new field of `SceneSurroundings` is changed in six places. A shared fixture would hold it; the report of executor 16 names part of it.

Regraded from the slice reviews: the Minors above from reviews 8, 30 and 33 stay Minor. Closed at the head: the licence of three.js in the README's build list (review 4; slice 35) and the styleguide's stale list of values (review 30; slice 34). Dropped as no fault worth work: the line wrap in the docstring of `test_application_build_output.py` (review 4) and the rounding at equal scale in `scripts/forest-scene.mjs` (review 8), a scale no build uses. Review 6 had none.

## Out of scope

1. Each release of the stage leaves 4 textures and 3 framebuffers of three.js itself until the context goes (review 30). It is the library's own.

## Declined to judge

- Whether the light, the frost and the effects look good: D-415 gives this to the maker of the change. I saw no screenshots of it.
- Whether the human agreed to the new decisions as worded: the task file is my only source for that.

## Merge-conflict resolutions

D-04, D-532, the comment of `Page` in `src/browser/view/app.ts` and the line of `guidelines/testing.md`: both sides are kept and agree with the code. No finding.

## Trust boundary

- `assets/sprites/`: the 8 added or changed files are PNG files of IHDR, IDAT and IEND alone, with nothing after the end. The method of the invariant `sprite-file-content` is review; it holds. `forest-scene.png` also enters `main.js` as a data address, which D-552 gives.
- `package-lock.json`: 7 new packages, no other package changed, each from registry.npmjs.org with an integrity hash and without an install script; `three` and `@types/three` are pinned exactly.

## Invariant tests that changed

- `tests/invariants/test_application_build_output.py` — two cases added, none weakened.
- `tests/invariants/test_browser_view_token_values.py` — an element name given to `createElement` is no longer read as a colour. This narrows the check; two new controls hold that a colour elsewhere on such a line is still caught.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `python -B .the-way/task-cycle/change_file_sizes.py fd2272d1 ca785791` | 0 |
| `npm run build` | 0 |
| `node --test`, one file at a time: `tests/forest-scene.test.mjs` and in `tests/view/`: scene-host, scene-host-failures, scene-host-page, scene-view, scene-memory, scene-look, scene-pictures, scene-picture, scene-timeline, scene-landscape, scene-frost-contrast, run-screen, world-area, end-window-game, now-frame, uncaught-failure | 0 each |
| `python -B -m unittest` in `tests/invariants/`: test_browser_view_token_values, test_application_build_output | 0 each |
| `python -B -m unittest tests/quality/test_function_and_file_size.py` | 0 |
| `node --test .runs/review-whole/probe.test.mjs` (my probe) | 1 |

The probe exits 1 because the test page turns React's "not wrapped in act" message into a failure, in the control case too. The evidence is what it prints.

**Not run:** the full gate and `progression`, as the handoff forbids; the remaining test files, ESLint, Prettier and the type check on their own; the browser look. I leaned on the browser walk in the report of executor 36, which leaves out another browser, card and system, a real phone and a density other than 1.

## Reaches

The screen of a map run, the end-of-run window that waits for the scene's word, the start of the page (`app.ts`, `game-view.ts`), the build (`scripts/build.mjs`, `scripts/static-files.mjs`) and its bundle, the band of Siedziba and the figure of Postać through the shared sheet component.

## Working copies

`.runs/review-whole/` in the reviewed worktree, removed. The probe is kept as `reports/review-whole-probe/probe.test.mjs`; its imports are relative to a directory one level under `.runs/`, so copy it there to run it. I rebuilt the ignored `dist/`. No tracked file changed.

## Unread material

- Decisions: of the 367 the index gives for the part `browser-view`, I read 51 whole: all of the sections Scene (20) and Look of the browser view (29), and D-550 and D-554. Of D-04, D-349 and D-532 I read the changed text. The rest I did not read.
- `plan.md`: the foundation table and the first slices; the rest by its headings. Reports of executors other than 17, 27 and 36: by search or not at all.
- `guidelines/styleguide-browser-view.md`: the diff alone. `coding-browser-module.md`: the table and the passages on the page and the scene. `coding-content-data.md` and `coding-node-script.md`: the diff alone. `testing.md` lines 1-300: with long lines cut.
- Tests: scene-frost-contrast, scene-landscape and forest-scene almost whole; the rest by diff, titles or first part.

## Searches not found or unclear

- Leftovers of the old scene (`scene.tsx`, `scene.test.mjs`, `mix-blend-mode`, `data-moment-playing`, `walk-start`): outside `foundations/decisions.md` one comment in `stage-finish.ts`, which is true. In `foundations/` neither `scene.tsx` nor `mix-blend` stands; the other names I did not search there.
- "The human judges" in skills and guidelines: none left.
