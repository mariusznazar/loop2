# Findings of the review of the whole change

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

