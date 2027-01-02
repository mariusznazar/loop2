# Report: executor-6 — obraz-obozu, Slice 6

## Status

done with concerns

The component is written and tested on the page document, not placed on Siedziba. The concerns are for Slice 7, under "For Slice 7" below.

## Files and commits

Base `f7b332ed3`. Added/removed lines:

| File | + | - |
|---|---|---|
| `src/browser/view/camp-view.tsx` (new) | 425 | 0 |
| `src/browser/view/camp-choice.ts` (new) | 68 | 0 |
| `src/browser/headquarters.css` | 93 | 1 |
| `tests/view/camp-choice.test.mjs` (new) | 93 | 0 |
| `tests/view/camp-view.test.mjs` (new) | 354 | 0 |
| `tests/view/character-screen.test.mjs` | 8 | 10 |

- `eff0a9fc5` feat: choose a character on the camp picture and see it from close
- `67a7e758d` test: quote the camp picture in the cases of the figure on Postać

Not pushed.

## Checks

- Tests first, against stubs: `node --test --test-concurrency=2 tests/view/camp-choice.test.mjs tests/view/camp-view.test.mjs` — exit non-zero, 39 tests, 7 pass, 32 fail on their assertions.
- First run after the implementation (the same two files and `character-screen.test.mjs`): 88 tests, 4 fail. One was a fault of `keptChoice` (a newly created character was not found as the next one after a leaving), corrected. Three were faults of my new test file: an archetype name written as the wrong one, and `fire` called on a window. Before that run the painters of earlier cases also threw `TypeError: Cannot read properties of undefined (reading 'width')` as the held pictures came; the cases now unmount their roots.
- Final: `node --test --test-concurrency=2 tests/view/camp-view.test.mjs tests/view/camp-choice.test.mjs tests/view/character-screen.test.mjs` — exit 0, 90 of 90.
- Trial break (the focus hand-over switched off), `node --test tests/view/camp-view.test.mjs` — exit 1, the 5 focus cases fail, 14 pass; restored, rebuilt.
- `node scripts/build.mjs --check` — exit 0.
- `node node_modules/eslint/bin/eslint.js <the five changed TS and test files>` — exit 0 (a first run failed on one needless `!`, removed).
- `prettier --check` on the six changed files — exit 0.
- `python -B -m unittest test_browser_view_token_values test_browser_view_focus_outline` (in `tests/invariants`) — exit 0, 7 tests. Run before the last edits, which touched no stylesheet and added no style value (one `!` in `camp-choice.ts`, two decision quotations, two test cases).
- `python -B -m unittest tests.quality.test_function_and_file_size` through the queue — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 22 errors, none naming a file of this slice; `character-screen.test.mjs` is no longer named. The errors are quotations of D-389, D-502 and D-271 in `camp-picture.test.mjs`, `headquarters-screen.test.mjs`, `tutorial-picture.test.mjs` and `tutorial-skills-window.test.mjs`, which I did not touch. I did not run the check on the base.
- `ui_check.md`: no screenshot. The component stands on no screen yet, so no screen changed; its look in both layouts is unchecked and left to Slice 7.

## Walk

The slice alters no behaviour a user sees: nothing places the component. Left to Slice 7, as the plan says: To do 5 and 6 and the first acceptance criterion (12 characters at 360 px).

## Own-work check

Requirement judged most likely unmet: the painter gets both canvases and paints only while Siedziba shows, which no test reached (only the no-canvas case showed the painter was called). Added the case "the picture and the close-up are painted while Siedziba shows and not while it does not", and "„›” that goes as the camp drops to one character drops no focus to the page". Both pass.

## For Slice 7

1. The interface: `CampOverview({ state, visit })` in `camp-view.tsx`. `visit` is `null` while Siedziba is not shown and takes a new number at each entering. The component reads the camp, keeps the memory and the choice, and listens itself to resize, reduced motion and page visibility.
2. It needs every new game state. `headquarters.tsx` draws only where `sameDrawn` differs, which covers the lines of the cards, not `campfireMinutes`, an action starting again under the same line, or gear. A camp view placed inside that drawing as it stands would miss these.
3. The canvas stub of `tests/view/page-document.mjs` (`getContext` there, and in `drawnPictures`) has no `canvas`, `save`, `restore`, `beginPath`, `ellipse` or `fill`. A page test that calls `drawnPictures` and mounts Siedziba with the camp would have the painter throw in an unhandled rejection. The file is outside my *Change*.
4. The figure controls are smaller than 48 px on the phone by D-396 and D-1691. I expect the `touchAreasSmallerThan48` list of `.claude/skills/loop2-play/phone-measure.js` to name `.camp-view-figure`; I did not run it.
5. `camp-view` and the band's `Camp` both stay in the code; the tutorial keeps `Camp`.

## Choices, with the way rejected and its cost if wrong

- The controls lie at the character's place, also while it walks to the chest; a press by a pointer measures where the figure is at that moment. Rejected: controls that follow the walk — a redraw at each step. Cost: a focus ring stands at the place for the about 3 s of a walk.
- Of figures equally near, the one painted in front is taken. Rejected: the nearest by the middle of the box — it can pick the hidden one.
- The choice of 1× or 2× on the phone is measured in TypeScript from the width of the component (`ResizeObserver` and resize). Rejected: a CSS container query, which would write a second width threshold into a sheet.
- The still ground is two `img` elements of the forest laid as the painter lays it, under each canvas. Rejected: CSS background positions, which would build `px` strings in TypeScript.
- A hidden page counts as a screen not shown for the memory (so no walk is replayed on return); the controls stay as last drawn, so that no focus is lost.
- A lost focus goes to the control of the chosen character, else the first control, else the picture itself (`tabindex="-1"`). The loss is seen in the ref clean-up, which React runs before it removes an element.
- `✕` gives the focus to the control of the shown character before it closes.
- The picture and the close-up are centred in the content. The task does not say where they stand across the width.
- The name of a control is "{name}, {campLine}". The accessible names of the arrows are „Poprzednia postać” and „Następna postać”, mine: the task gives only the signs.
- The component is named `CampOverview`: `CampView` is the painter's type.

## Changed existing test

`tests/view/character-screen.test.mjs`: the three quotations of D-445 and D-272 follow their entries, the strip comes from the character's archetype, and the name and comments of the case say "four times the pixels of its drawing" where they said twice the picture band. The cause is the changed entries; no assertion changed its value.

## Other places that state what changed

Searched `picture band|campDrawing` over `src`, `tests`, `.claude` and `guidelines` (not `foundations`). The hits in `headquarters.css`, `headquarters.tsx`, `camp.tsx`, `camp-picture.ts`, `tutorial-picture.tsx`, `styles.css`, `run-screen.css`, `scene.ts` and `scene-picture.test.mjs` speak of the band, which still stands on Siedziba until Slice 7 places the camp picture; I changed only the opening sentence of `headquarters.css` (it now names the camp picture too). Named, not changed, for Slice 7: the comments that put the band "at the top of Siedziba" (`src/browser/headquarters.css` above `.camp`, `src/browser/view/headquarters.tsx` header and above `HeadquartersView`, `src/browser/view/camp.tsx` header). D-532 already names the memories of D-1690 and D-1691.

## Code taken over

`watchMotion` and `motionReduced` in `camp-view.tsx` repeat the shape of `watchedQuery` in `src/browser/view/scene-host.ts:661` (private there) and `prefersReducedMotion` in `src/browser/view/game-view.ts:217`. The painter's `later` and `firelight` read the page much as `scene-host.ts` and `scene-look.ts:278` do. Named, not merged: those files are outside my *Change*.

## Reaches beyond the dispatch

- `camp-scene.ts`, `camp-canvas.ts`, `camp-figures.ts`, `data/camp-scene.ts` read whole (the handoff names the first two).
- `camp.tsx`, `tutorial-picture.tsx`, `headquarters.tsx`, `headquarters-entry.ts`: how Slice 7 can drive the component.
- `page-document.mjs`, `camp-canvas.test.mjs`, `camp-figures.test.mjs`, `camp-fixture.mjs`, `game-stylesheets.mjs`: how to test.
- D-54, D-499 (seen beside D-396), `scene-host.ts` and `scene-pictures.ts` (`watchedQuery`, `loadPicture`), the head of `test_browser_view_focus_outline.py`.

## Working copies

`.runs/executor-6/` held the logs of the test and foundation runs; removed. No worktree or clone was made.

## Unread material

- `guidelines/styleguide-browser-view.md`: read whole, but lines 1115-1460 (the sections of single screens, "The screen Siedziba" among them) only after the commits. I found no rule there that asks for a change of this slice.
- `src/browser/view/team-cards.tsx`: lines 200-279 read.
- `tests/view/character-screen.test.mjs`: lines 1-75, 1130-1204 and 2258-2289 read, and the matches of a search; it is a file I changed and did not read whole.
- `foundations/decisions.md` D-389: not read (not named by my section).

## Searches not found or unclear

- The slice names the walk of To do 5 and 6 as Slice 7's but no interface for placing the component; I designed `visit` without knowing what Slice 7's section expects.

## After the orchestrator's message: the repeats merged

This section supersedes "Code taken over" above. Status stays done with concerns (the two Slice 7 concerns stand).

Commit `627fd1001` refactor: watch reduced motion and the tab of the page from one module. Not pushed.

Changed outside my *Change* (added/removed lines):

- `src/browser/view/page-watch.ts` (new, 38/0): `Watched`, `REDUCED_MOTION`, `watchedQuery`, `watchedTab`.
- `src/browser/view/scene-host.ts` (8/27): takes all four from it; its own copies are gone.
- `src/browser/view/game-view.ts` (2/4): `prefersReducedMotion` asks `watchedQuery`.

`camp-view.tsx` (7/13, in my *Change*) uses it for reduced motion and for the page being hidden. A new module rather than an export of `scene-host.ts`, so that the camp picture does not import the scene's host for two small helpers.

Left apart, each because it does something else:

- `later`: that of `app.ts` returns nothing, the camp painter's returns the call-off of its timer.
- `firelight`: `scene-look.ts` reads the token as a number through its token reader, which checks its form; the camp painter needs the CSS string.
- `now`: a single call of the browser's clock with no logic of its own; the scene host's stands inside `pageSurroundings`, which is not a thing the camp view builds.
- `loadPicture`: already one function, which `camp-view.tsx` imports from `scene-pictures.ts`.

No screen is meant to change, and no test was added or edited.

Checks:

- `node scripts/build.mjs --check` — exit 0 (a first run failed: my edit had removed `watchWindow` from `camp-view.tsx`; restored).
- `node node_modules/eslint/bin/eslint.js` on the four files — exit 0; `prettier --write` left them unchanged.
- Build and `node --test --test-concurrency=2` through the queue on the 49 test files of `tests/view` that import `game-view`, `scene-host`, `camp-view`, `camp-choice` or `page-setup.mjs` — exit 0, 669 of 669. The rest of `tests/view` is CI's.
- `tests.quality.test_function_and_file_size` through the queue — exit 0.
- `foundation_check.py` — exit 1, the same count of 22 errors as before, none naming a file of this change.

Working copies: `.runs/executor-6/` held the logs again; removed.
