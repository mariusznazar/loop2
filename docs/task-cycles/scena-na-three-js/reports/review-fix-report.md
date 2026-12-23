PASS 65548c121ff280729f55d0eefbd093be2c9b86fb

# Review of the fix — Scena na three.js

Range: `git diff ca785791..65548c12`, 7 commits, 14 files. Findings file: `reports/review-whole-report.md`.

The one blocking finding is fixed. All 10 Minor findings are fixed. New: 0 blocking, 1 Minor.

## Findings of the review of the whole change

| Finding | State | Evidence |
|---|---|---|
| Blocking 1, an error of the scene's code empties the run screen | fixed | `scene-view.tsx` computes the description in `drawingOf`, which catches; the host meets the same fault under its guard and ends in `scene-error`. My probe: host `not-drawn`, 2 children, 452 characters, nothing thrown; on ca785791: 0 children. What stays outside the guard is `standingOf`, which compares plain fields of the state. The new test draws the whole run screen with the real host and checks the still picture, the sentence, the canvas gone and the console line, so it holds D-551 and not only the absence of a throw |
| Minor 1, no frame at the uncovering | fixed | `setCovered` watches the place anew; my probe: 1 frame at the uncovering, was 0. A repeated `cover(false)`, which the screen sends at each drawing, changes nothing |
| Minor 2, context lost with no stage | fixed | the host listens on the canvas and prevents the default. Only the current canvas counts, and only while no stage stands, so the stage's own listeners are not doubled. A scene error still holds until the next entry. By reading and by the new tests; not reproduced in a browser |
| Minor 3, shader warning | fixed | `textureLod` and one way out of `blurred()`, the same arithmetic. My look in the browser: no message of the shader |
| Minor 4, `beingDrawn` | fixed | `try`/`finally`. No test, and the author gives a fair reason |
| Minor 5, dead fire without a shadow | fixed | see below |
| Minor 6, silent replace | fixed | `replacedIn` throws where the mark is missing, inside the guarded drawing. The two marks of `stage-things.ts` are caught at run time only |
| Minor 7, source of `--scene-sky` | fixed | the source has an address; the four files stand in the named commit. I checked their names and opened none. See the new Minor |
| Minor 8, chunks of the still picture | fixed | a case reads each chunk type |
| Minor 9, margin around the trees | fixed | the comment names it |
| Minor 10, six stand-ins | fixed | `tests/view/scene-surroundings-fixture.mjs`; the six files keep only what each drives. No expectation was weakened |

## The visible change of Minor 5

I compared the burning and the extinguished fire in the built game, 672 × 304, drawn by the graphics card, the pause filter taken off. The dead fire has a small shadow on the snow at its foot, as the props beside it do, and it no longer looks laid on top of the snow. It is quiet and covers nothing. D-315 and D-316 say nothing against it, and D-415 leaves the choice to the maker. I hold it for right. The request should name it, since the player sees it.

## New findings in the fix

1. Minor — `src/browser/tokens.css:218`: the source of `--scene-sky` now says "read from no place". The report of executor 8 says the value was taken from the sky of the designer's picture, and the old comment said so too. The new comment gains an address and loses that true origin. It blocks nothing: the value is an agent's choice either way.

## Declined to judge

None.

## The author's browser check

It left out 336 × 152 and a moving scene. My look does not cover them either. The risk is small: the fix changes no size and no time, and the changed shader works on shares of the frame.

## Checks

| Command | Exit |
|---|---|
| `git rev-parse HEAD`, `git status --short` | 65548c12, clean |
| `npm run build` | 0 |
| `node --test`, one file at a time: `tests/forest-scene.test.mjs` and in `tests/view/`: scene-host, scene-host-failures, scene-host-page, scene-view, run-screen, end-window-game, scene-stage-shader, scene-frost-contrast, world-area | 0 each |
| `python -B -m unittest`: tests/quality/test_function_and_file_size.py, tests/invariants/test_browser_view_token_values.py | OK both |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `npm run typecheck` | 0 |
| `npx eslint src tests` | 0 |
| `npx prettier --check src tests` | all files match |
| the probe of the review of the whole change | results above; I read its printed lines, since its verdict is spoiled by React's "act" message |
| the game in Chromium on an RTX 3070 Ti (ANGLE, Direct3D11), paused scene with a burning and with an extinguished fire, then a context lost and restored | scene drawn, no still picture; while lost no canvas, the sentence and the line `context-lost`; after it the canvas back and no sentence; no other line in the console after the last load |

**Not run:** the full gate and `progression`, as the dispatch forbids; `test_application_build_output.py` and the other test files.

No check ran longer than 15 minutes.

## Reaches

- `src/browser/view/stage.ts`, its listeners and release: whether the host's new listeners double them.
- `src/browser/view/scene-picture.ts`, `standingOf` and `sceneDrawing`: what the component still runs outside the guard.
- `reports/executor-8-report.md`: where the colour of the sky came from.
- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`: the browser look.
- The public repository of screenshots: the names of the files the token's source gives.

## Working copies

`.runs/review-fix/` and `.playwright-cli/`, removed. The local start is stopped; its database, with one made-up account, stays under `.runs/local-start/` until the next start. The ignored `dist/` is rebuilt. No tracked file changed.

## Unread material

The dispatch names no passages, entries or guidelines, so I leaned on my reading for the review of the whole change, with the gaps that report gives. `loop2-play/SKILL.md`: the parts I used.

## Searches not found or unclear

Other places that state what the fix changed (a shadow of the fire, in `src`, `guidelines`, `foundations` and `.claude`): none left stale.
