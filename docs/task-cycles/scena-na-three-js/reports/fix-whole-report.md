# Fix of the findings of the review of the whole change

**Status:** done

## Commits (base ca785791, not pushed)

- 2dfd8775 fix: keep the run screen standing where the scene's description cannot be computed
- b1b01200 test: one fixture for the stand-in of the scene host's surroundings
- 934a76ba fix: draw an uncovered scene at once and hear the context with no stage standing
- 97b545e2 fix: clear the mark of a drawing also where the drawing throws
- 1f4838f6 fix: blur read at a named level, loud failure on a changed shader, shadow under a dead fire
- c7b1a5c1 docs: source of --scene-sky, chunks of the still picture, margin in the frost comment
- 65548c12 fix: one way out of the blur

## Files (added/removed lines)

src/browser/tokens.css 1/1; view/run-screen.tsx 21/17; view/scene-host.ts 26/3; view/scene-view.tsx 24/8;
view/stage-finish.ts 18/12; view/stage-light.ts 19/1; view/stage-things.ts 20/18;
tests/forest-scene.test.mjs 15/0; tests/view: end-window-game 8/12, run-screen 9/13,
scene-frost-contrast 3/3, scene-host-failures 84/56, scene-host-page 66/11, scene-host 41/57,
scene-view 2/10, scene-stage-shader (new) 17/0, scene-surroundings-fixture (new) 70/0.

## Findings

**Blocking 1 (description computed in render) — fixed.** `scene-view.tsx` computes the description under
a guard (`drawingOf`); where it throws, the still picture stands and the host, which reads the same state
in the layout effect under its own guard, ends in `scene-error` with its console line. `data-standing`
comes from `standingOf`. Test at the run screen in `scene-host-page.test.mjs`: failed first
(`npm test -- tests/view/scene-host-page.test.mjs`, exit 1, TypeError thrown out of SceneView), then exit 0.
The reviewer's probe after the fix: `not-drawn`, 2 children, nothing thrown (on ca785791: 0 children).
The probe's two run-screen cases are reported failed by node on the base and on the fix alike
("update not wrapped in act"), so read its printed lines, not its verdict.

**Minor 1 (no frame at the uncovering) — fixed.** `setCovered` watches the place anew when the cover goes;
a repeated `cover(false)` changes nothing. New case in `scene-host.test.mjs`, seen failing first. Probe:
1 frame at the uncovering (0 on the base).

**Minor 2 (loss with no listener) — fixed.** The host listens on the canvas while no stage stands (and
prevents the default, without which the browser never restores). A stage that found its context lost at
opening no longer adds `webgl-unavailable`, which would have held after the return. New cases in
`scene-host-failures.test.mjs`; three seen failing first ("restored after a fault" passed already with
the stand-in). Not reproduced in a real browser.

**Minor 3 (X3595) — fixed, reproduced first.** Seen in the console of the base with the card. `textureLod`
removed it and then X4000 ("potentially uninitialized variable (f_blurred)") showed, so `blurred()` now has
one way out. Final console: no shader message.

**Minor 4 (`beingDrawn`) — fixed** with `try`/`finally`. No test: no path I found makes `flushSync` throw
here without a stand-in of React.

**Minor 5 (dead fire throws no shadow) — fixed in behaviour, not only in the comment:** a grey fire now
throws a shadow as the other props do. Visible change, for the human to know.

**Minor 6 (silent text replace) — fixed.** `replacedIn` in `stage-light.ts` throws `StageShaderTextError`
where the mark is missing, so the scene ends in `scene-error`. `scene-stage-shader.test.mjs` runs
`lightFromGround` on the installed library's Lambert shader and on a text without the mark. The two marks of
`stage-things.ts` are guarded at run time only.

**Minor 7 (source of `--scene-sky`) — fixed.** Cites the screenshots of slice 30 (commit fab464e0); I opened
slice-30-light.png and the sky stands there. Value unchanged.

**Minor 8 (chunks of forest-scene.png) — fixed.** Case in `forest-scene.test.mjs`; seen failing with a tEXt
chunk added to the file (exit 1), passing with the file restored (exit 0).

**Minor 9 (margin) — fixed** in the comment.

**Minor 10 (six stand-ins) — fixed.** `tests/view/scene-surroundings-fixture.mjs` gives `SceneSurroundings`
once (and `watched`, `emptyPlace`, `fakeCanvas`); the six files use it. The host's other arguments (stage,
pictures, canvas) stay each file's own.

## Checks

- `npm test -- <file>`, one at a time, all exit 0 at the end: scene-host, scene-host-failures,
  scene-host-page, scene-view, run-screen, end-window-game, scene-frost-contrast, scene-stage-shader
  (all under tests/view), tests/forest-scene.test.mjs, tests/quality/test_function_and_file_size.py.
  The last change (65548c12, shader text only) was checked by build and the browser.
- `npm run typecheck` 0; `npx eslint src tests` 0; `npx prettier --check src tests` 0;
  `python -B .the-way/elements/common/foundation_check.py` 0 (0 errors).
- Not run, by the handoff: the full gate and `progression`.

## Browser (RTX 3070 Ti, ANGLE Direct3D11, read from the game's canvas; still picture absent)

Paused scene at 672 x 304, pause filter and badge hidden, base against fix: burning fire equal pixel for
pixel; extinguished fire differs in 308 pixels in the box 199,253-281,263 (the new shadow). After
65548c12 both equal to the earlier pictures of the fix. Console: base had X3595; final has only the 401 of
the signed-out account request. Loss and regain on the drawn scene (at 1f4838f6; no host code changed
since): still picture and sentence while lost, canvas back after. Not checked: 336 x 152, a moving scene.
No screenshot published.

## Own-work check

Requirement most at risk: D-551, no error of the scene's code takes the screen down. Searched the render
paths for calls into the scene's code: `sceneDrawing` is called in render only by `scene-view.tsx`
(elsewhere in the host and its memory, both guarded); `standingOf` in render reads plain fields. Test and
probe show the screen standing.

## Reach beyond the dispatch

`.claude/skills/loop2-play/SKILL.md`, `compose-state.mjs` (browser check); report executor-30 and its
screenshot (source of the sky); `tests/view/*` of the six stand-ins.

## Working copies

`.runs/fix-whole/` and `.playwright-cli/` removed. `src/browser` was checked out at ca785791 twice for the
"before" pictures and probe and restored; tree clean, dist built at HEAD. Local starts stopped; their
database stays under `.runs/local-start/` until the next start. A downloaded screenshot lies in the session
scratchpad.

## Other places that state what changed

Searched "throws no shadow"/"shadowless" (only `stage-things.ts`), `scene-surroundings`, `texture2D`,
"uncovered" over tracked files: nothing left saying the old thing. No repeat added.

## Defects left uncorrected

none

## Unread material

- `guidelines/styleguide-browser-view.md`: only "No value in place of a design token", "Every value with its
  source", "A change is checked in both layouts" and "The screen of a map run", and after the changes, not before;
  nothing in them went against a change.
- `.claude/skills/loop2-scene-art/SKILL.md`: whole, but after the change of the shaders, not before. Its three
  checks were not run for the new shadow of the dead fire.
- `guidelines/testing.md`: the trust-boundary and permission tables skimmed.
- `task.md`, `spec.md` (decisions 1 to 4 read) and `plan.md`: in part.

## Searches not found or unclear

none
