# Report: executor of slice 21 — the tests of the end-of-run window follow the new scene

## Status

done with concerns — the slice is made and its tests pass. The concern: the foundation check reports one error in a file outside this slice (see Checks and Problems).

## Files and commits

- `tests/view/end-window-game.test.mjs`: +179 / -59 (now 1352 lines; the file rule of size is off under `tests/`, D-425).
- Commit: `68c41e99` test: follow the new scene in the tests of the end-of-run window (base `f2d6a36c`).

No product code changed. No fault of the product showed.

## Checks

- `npm test -- tests/view/end-window-game.test.mjs` — exit 0, 28/28 (run again after the last edit of the header comment, 28/28).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, one error: `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`. It names no file of this slice's *Change*. That file is not touched by this slice (its last commit is `ef9891e6`), so the error stands on the slice's base; I did not run the check in a copy of the base.
- `npx prettier --check` and `npx eslint` on the changed file — exit 0.
- Beyond the section's checks: `npm test -- tests/quality/test_function_and_file_size.py` — exit 0; `npm test -- tests/view/scene-host-failures.test.mjs` — exit 0, 32/32.
- Not run: the full gate and `progression`, as the handoff forbids.
- No test was written to fail first: the cases hold behaviour that already exists. I did not break the product to see the new cases fail. None of them guards an invariant.

## Own-work check (WAY-164)

Requirement most likely unmet by this file: task item 14, "the window opens at once when the effect cannot end", in its branch "the pictures have not loaded yet". No case of `end-window-game.test.mjs` walks it. It is held at the host by `tests/view/scene-host-failures.test.mjs`, "where the pictures are still on their way as a death begins, the screen is told at once" (run, passes), and the passing of the host's word to the window is walked here (lost context, no WebGL) and in `scene-host-page.test.mjs`. The same file holds that the effect never plays again when it is cut (five "never plays again" cases, pass).

## Walk

The change alters no behaviour a user sees: it changes one test file.

## Choices

- "A host of the test's own that draws": the real `createSceneHost` over stand-ins for the browser (canvas, stage, pictures, clock, timers). Rejected: a recording host with an `end()` method — it would not show that the real host tells the end. Cost if wrong: about 60 lines of stand-ins in the test.
- The case of a hidden scene (it fired `animationcancel`) is now "a scene the browser stops drawing while its effect runs" (lost context). Its expectation is the same: the window stands. Reason: `left()` of the screen state ends the wait by itself, so leaving the screen (already walked by the return case) does not depend on the host's word; a background tab does not end the effect (held in `scene-host-failures`). Cost if wrong: the plan meant another kind of hiding and one case needs another trigger.
- Changed expectations, cause on the side of the new scene (D-550, the old scene's elements are gone): `data-moment` = `death`/`completion` and `data-moment-playing` are replaced by "the frame last drawn has a moment with an end" (`momentEnds`). The name of the moment is no longer asserted: the drawn frame does not carry it; that the character died or completed stays asserted as a precondition. "The scene stands on its last image" is read after „✕”, since a covered scene is not drawn.
- The case of the late end after „✕”: the new host has already told the end when the window covered the scene, and cannot tell it again, so the case now lets the time of the scene pass and expects no window. It no longer exercises the screen state ignoring a late word.
- The new real-path case builds the host from `pageSurroundings(window)`, as `app.ts` does, with `getContext` answering null. Rejected: `startApp` with a server stand-in — much more setup from `page-setup.mjs` for the same path from the run screen on. The sentence is matched by „gra działa dalej” (D-551: "that the game still works").
- Other cases keep the game view's default scene (`noScene()`): they build an ended map run and wait for nothing.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` — the method names it for a slice.
- `src/browser/view/scene-host.ts`, `scene-view.tsx` (whole); passages of `run-screen.tsx`, `run-screen-state.ts`, `run-entry.ts`, `game-view.ts`, `scene-timeline.ts`, `scene-moments.ts`, `app.ts` — to see how the end of an effect reaches the window.
- `tests/view/page-document.mjs`, `scene-view-fixture.mjs`, `scene-host-page.test.mjs` (whole); parts of `scene-host.test.mjs`, `scene-host-failures.test.mjs`, `scene-view.test.mjs` — for the stand-ins and for what already holds item 14.

## Other places that state what changed

Searched `tests`, `foundations`, `guidelines`, `scripts` for `end-window-game`: no hit. The change alters no count, name or path another file states.

Repeats (code taken over, files outside this slice's *Change*, named and not merged):

- `keepingLines` is a copy of the function in `tests/view/scene-host-page.test.mjs` (near line 130), word for word. A merge would put it into `tests/view/page-document.mjs`.
- `drawingScene` stands in for the same browser surroundings as `setUp` of `tests/view/scene-host.test.mjs` (line 85) and of `tests/view/scene-host-failures.test.mjs`, and the inline host of `tests/view/scene-view.test.mjs` (line 149). Differences: mine moves time and runs timers, has no frames and no faults, and reads reduced motion from the case's window. A shared fixture of the host's stand-ins is a possible merge.
- `steady` is close to `still` in `hostWithoutWebgl` of `scene-host-page.test.mjs`. The host of the new real-path case differs from `hostWithoutWebgl` on purpose: it takes the page's own surroundings.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-1323 of 1784; lines 1324-1784 (rules of single screens) not read — the read was refused for size and the slice changes no file of the product.
- `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, D-368, D-551, D-532, `src/browser/AGENTS.md`: read whole.

## Searches not found or unclear

- none

## Working copies

`.runs/executor-21/` in the worktree held my edit script and the output of the foundation check; both and the directory are removed. No worktree or clone was made. The trial `loop2-wt/proba-threejs` was not touched.

## Problems

- Foundation check error at `tests/view/scene-frost-contrast.test.mjs:41` (quotation not in a binding sentence of `D-271`), as under Checks. Cause not verified.
