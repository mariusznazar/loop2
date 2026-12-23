# Executor report: slice 20, the run screen shows the new scene and the old one is deleted

- **Status:** done with concerns. The slice is made. Two files outside *Change* were edited (see Adaptations), and the announced test files fail as the *Goal* says.

## Files and commit

Commit `f2d6a36c` (base `2a1f2da8`), "feat: show the new scene on the run screen and delete the old one". Added / removed lines:

| File | + | - |
|---|---|---|
| `guidelines/coding-browser-module.md` | 0 | 1 |
| `src/browser/view/run-screen.tsx` | 21 | 10 |
| `src/browser/view/world-area.tsx` | 13 | 22 |
| `src/browser/view/scene-sheet.tsx` | 7 | 34 |
| `src/browser/view/scene-view.tsx` (outside *Change*) | 2 | 1 |
| `src/browser/view/scene.tsx` | 0 | 893 |
| `src/browser/view/scene-otulina.tsx` | 0 | 16 |
| `src/browser/view/scene-archetype-figure.tsx` | 0 | 65 |
| `tests/view/scene-host-page.test.mjs` | 49 | 11 |
| `tests/view/world-goods.test.mjs` (outside *Change*) | 2 | 1 |

## Checks

| Command | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view tests/view/scene-host-page.test.mjs`; `npx eslint tests/view/world-goods.test.mjs` | 0; 0 |
| `npx prettier --check` on the changed `.tsx`, the guideline file and the two test files | 0 |
| `npm test -- tests/view/scene-view.test.mjs` | 0, 10 pass |
| `npm test -- tests/view/camp-picture.test.mjs` | 0, 7 pass |
| `npm test -- tests/view/character-screen.test.mjs` | 0, 47 pass |
| `npm test -- tests/view/headquarters-screen.test.mjs` | 0, 66 pass |
| `npm test -- tests/view/tutorial-first-run-steps.test.mjs` | 0, 5 pass |
| `npm test -- tests/view/scene-host-page.test.mjs` | 0, 9 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |

Every view test file that touches the changed code was also run, one file at a time (44 files). The only failing ones:

| File | Pass / fail | Repaired by |
|---|---|---|
| `end-window-game.test.mjs` | 12 / 15 | Slice 21 |
| `run-screen.test.mjs` | 23 / 2 | Slice 22 |
| `world-area.test.mjs` | 1 / 19 | Slice 23 |
| `world-look.test.mjs` | 0 / 9 | Slice 23 |
| `now-frame.test.mjs` | 1 / 4 | Slice 23 |
| `world-goods.test.mjs` | 0 / 7, after the setup fix 7 / 0 | no slice named it |

No expectation of the five announced files was changed. None of the failing files was run on the base (no working copy made). For `world-goods` the error was `Cannot read properties of undefined (reading 'host')`, which comes from the new `scene` prop of `WorldArea`.

Not run: the full gate and `progression` (handoff).

The order case was seen failing: with `screenState.taken` and `registry.drawResult` swapped in `game-view.ts`, `npm test -- tests/view/scene-host-page.test.mjs` gave 8 pass, 1 fail ("a death by the clock opens the window of the game view where the scene is not drawn", expected 1, got 0). The swap was reverted with `git checkout`; `game-view.ts` is unchanged.

Two failures on the way, both in `scene-host-page.test.mjs` with the new scene wired, both passing after the fix:

1. React reported `An empty string ("") was passed to the src attribute` (a page given no still picture address).
2. React reported `flushSync was called from inside a lifecycle method`: the host tells that an effect ended while `SceneView`'s layout effect reads the game, and the reading of the screen state then draws with `flushSync`. This would also happen in the running game at every death or completion where the scene is not drawn. Fixed in `run-screen.tsx`.

## For the next slices

- Slice 22: in `run-screen.test.mjs` the case "the window's „Ostatnie minuty” ..." fails with `controls.effectEnded is not a function`. Its fake controls lack `effectEnded`, which `noScene()` now reaches because the screen reads the game through `SceneView`.
- Slice 23: `now-frame.test.mjs` and `world-look.test.mjs` draw `WorldArea` with `onEffectEnd`; they need `scene: noScene()` instead.

## Own-work check

Requirement most likely unmet: the end-of-run window opens at once in the running game, since the word of the ended effect now comes from inside a React render. Check: the walk's death case and the order case. The window stood 1.3 s after „Wznów”, pressed one game minute (1 s at 1×) before the death.

## Walk

Windows 11, Chromium through playwright-cli 0.1.22, `npm run local` at `https://127.0.0.1:63751`, made-up accounts at `example.test`.

| Case | By what | Verdict |
|---|---|---|
| Computer layout, map Skraj lasu: still picture 672 × 304, loaded, nothing inside the frame but the picture, sentence under it on the card's solid ground (item 11) | screen, DOM reading | passed |
| One line in the console: `scene-not-drawn kind=none code=webgl-unavailable place=view/scene-host.createSceneHost`; leaving the screen and returning adds none | browser console | passed |
| The map run goes on under the still picture (minute 0 to 3 and 4) | screen | passed |
| Phone layout 360 × 740 with touch, map Las: still picture 336 × 152, sentence under it in two lines, no sideways scroll (item 11) | screen, DOM reading, screenshot | passed |
| Paused: the still picture has no grey filter, no frost, no badge (item 11) | DOM reading, screenshot | passed |
| Death on a map run: the window opens at once and names the death | screen | passed |
| Window closed: still picture and sentence stand again | DOM reading | passed |
| The place is never empty (item 13): the picture stands in every reading above | DOM reading | passed for the state the game can reach |
| Side observation | | on the return through „Wróć do przejścia” the map run stood paused (minute 4); not examined whether the pause came from a hint; this slice does not touch pausing |

What I did not check:

- Item 13 while the pictures load (still picture without the sentence), the single retry and the new try at the next entry: the running game cannot reach them, because the stage does not draw before Slice 27 and "not drawn" wins over "waiting". The tests of the host and of `scene-view` cover them.
- Item 11 when a browser stops drawing in the middle of a run, the scene coming back by itself, and an error in the scene's code: not reachable for the same reason.
- A completion of a map in the running game (only a death was walked).
- A moment before the first frame: whether the picture flashes empty while the image decodes was not measured.
- The chronicle of the walk was not saved. The console is in `.runs/checks/slice20-console.txt` (the last phone session).

Errors outside the task's scope: none seen.

Screenshots (still picture with the sentence):

![Computer layout: still picture of the forest with the sentence under it](https://github.com/mariusznazar/screenshots/blob/207e82c78768a328c1475dd8f0e64cd55cfc0e39/loop2/scena-na-three-js/slice20-not-drawn-1280.png?raw=true)

![Phone layout: still picture of the forest with the sentence under it](https://github.com/mariusznazar/screenshots/blob/207e82c78768a328c1475dd8f0e64cd55cfc0e39/loop2/scena-na-three-js/slice20-not-drawn-360.png?raw=true)

The computer one was taken after `resize 1280 720` on the phone session, after the death.

## Adaptations and choices

- **`scene-view.tsx` (outside *Change*):** `src={stillPicture || undefined}`. Rejected: a placeholder address in `noScene()`, which leaves `startApp`'s default `""` reporting the same error. Cost if wrong: one line.
- **`world-goods.test.mjs` (outside *Change*):** its setup passes `scene: noScene()` instead of `onEffectEnd`; no expectation changed. The plan names this file in no slice.
- **`run-screen.tsx`:** the host's word that an effect ended, when it comes while the screen is being drawn, is passed to `effectEnded` right after the draw. Rejected: `queueMicrotask` (the window would open after the game view's focus steps); changing the `flushSync` of `run-screen-reading.ts` (the focus moves depend on it). Cost if wrong: one function.
- **`scene-host-page.test.mjs`:** the case "a death opens the window where the scene is not drawn" read the result by hand after `take`, and asserted the window waits in between. The screen now reads it itself, so the case asserts the window stands after `take`. New case through the game view for the order.
- **`scene-sheet.tsx`:** kept `percent` (the new component uses it) and `Sheet` with `sprite` alone; `boxOf` and the three other props of `Sheet` had no user left.
- **`world-area.tsx`:** takes `scene: RunScreenScene` whole. The constants of the scene's size went with the old scene; the size stands in `.scene-view`.

## Foundation entries, reach and reading

- Reach beyond the dispatch: `task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md` (named by the method); `scene-view.tsx`, `scene-host.ts`, `game-view.ts`, `run-entry.ts`, `run-screen-state.ts`, `run-screen-reading.ts`, `clock.ts`, parts of `run-screen.css` and `app.ts` (the wiring and the two React errors); parts of the reports of executors 17 and 19; a search of `plan.md` for the failing test files.
- **Unread material:** `guidelines/styleguide-browser-view.md` (only the lines that name the deleted files, found by search); the foundation entries D-551, D-552 and D-04. The behaviour they settle was read from the task passages in the handoff.
- Working copies: no worktree or clone of the product. Scripts and logs stood in `.runs/` as `executor-20-*` (not in `.runs/executor-20/`), the screenshot clone in `.runs/screenshots`, the browser files in `.playwright-cli/`. All removed. The local start was stopped with `npm run local:stop`.

## Other places that state what changed

Searched the repository (without `.the-way`) for `scene.tsx`, `scene-otulina.tsx`, `scene-archetype-figure`, `SceneOtulina`, `SceneArchetypeFigure`, `boxOf`, `onEffectEnd`, `sceneHost`.

- Changed: the file table of `guidelines/coding-browser-module.md`.
- Only named, outside *Change*: `guidelines/styleguide-browser-view.md` lines 152 and 1709 name the deleted files (Slice 34 rewrites the section of the screen of a map run; line 152 is in the rule of design tokens and should be in its reach too). The CSS rules of the old scene stay in `src/browser/run-screen.css` (their own slice deletes them). `tests/view/now-frame.test.mjs` and `world-look.test.mjs` pass `onEffectEnd` (Slice 23).
- Repeats taken over: none added.

## Searches not found or unclear

- The plan assigns `tests/view/world-goods.test.mjs` to no slice, although it draws `WorldArea` with the old props.
