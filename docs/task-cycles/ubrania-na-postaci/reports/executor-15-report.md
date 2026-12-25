# Slice 15 — One unit composes a standing figure in its dress for the pages

- **Status:** done with concerns (the token-values check fails on the slice's base too; the later slices' page tests need a way past the picture load; the full gate not run)
- **Commit:** `e36ccd0d` feat: :sparkles: compose the standing figure of a character in its dress for the pages

## Files (added / removed)

| File | + | - |
|---|---|---|
| src/browser/view/standing-strip.ts (new: composer and picture store) | 114 | 0 |
| src/browser/view/standing-figure.tsx (new: the component) | 73 | 0 |
| src/browser/standing-figure.css (new) | 30 | 0 |
| src/browser/index.html (the link, before character-portrait.css) | 1 | 0 |
| tests/view/standing-figure.test.mjs (new) | 285 | 0 |
| guidelines/coding-browser-module.md (two rows of the table) | 2 | 0 |

## Interface for Slices 16-19

`<StandingFigure archetypeId gear moving? pictures? />` from `src/browser/view/standing-figure.js`. `gear` is the character's gear or `null` (starting clothes). `moving` adds the class that runs `scene-frames`. `pictures` defaults to the page's one store and is there for tests. The box fills its place (100 % by 100 %), so the place gives the size.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/standing-figure.test.mjs`, written first, against empty stubs | 1 (6 of 6 failed: nothing asked, nothing drawn, no class; one of them on a TypeError in the test's helper, because nothing had been asked) |
| the same after the code, after the last edit | 0 (7/7) |
| the same with the drawing effect changed for a moment to `useEffect` | 1 ("drawn before the paint"), restored |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 1, see below |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 |
| `npm test -- tests/invariants/test_browser_view_framework.py`, `..._focus_outline.py` | 0, 0 |
| `npm run typecheck`, `npm run build` | 0, 0 |
| `npx eslint src/browser/view tests/view` | 1 once (`unbound-method` on the store's `watch`), 0 after the type was changed |
| `npx prettier --check`, `node tests/quality/eslint-size-rules.mjs` | 0, 0 findings |
| `foundation_check.py`, `check_instructions.py` | 0 errors, 0 errors |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"` through the queue | first run 30 of 3866 failed: it overlapped my own rebuilds, which remove `dist`. Run again alone: 0 (4087/4087) |

Not run: the full gate (`npm test`), as the limits of this computer give.

**Failing check on the base too:** `test_browser_view_token_values` reports `src/browser/view/scene-thing.ts: line 67: in a literal: the colour grey`. The same single finding came in a worktree of the base `b5010396`. The line is the `"grey"` key in the `Pick` of `SceneFigure`; `git log -L` shows `39e69598` and `bb9ea282` for it, the latter an earlier commit of this task. The file is outside my *Change*, so I left it. It will fail in CI until corrected.

## Own-work check

Requirement judged most likely missed: a change of gear is drawn in the same commit, before the browser paints. A test under `act` alone would pass with a passive effect too, so the test reads what was drawn from a parent's layout effect of the same commit. It passes with `useLayoutEffect` and fails with `useEffect`.

## Walk

None: no screen uses the part before Slice 16, as the slice says. The real `drawImage` path was not seen in a browser.

## Concern for Slices 16-19

A screen test on jsdom that mounts the part with the default store will fail: jsdom has no `img.decode`, so the load fails and writes `standing-not-drawn kind=... code=pictures-missing ...` on `console.error`, which `tests/view/page-document.mjs` turns into a failed case. Inferred from reading both files, not run. Ways: stub `decode` and `getContext` in `page-document.mjs`, or add `standing-not-drawn` to its `PRODUCT_LINE`.

## Choices

- The drawing effect runs at every commit and compares the dress's files with `data-dress` on the canvas. Rejected: a dependency list naming the five worn places, which a new place would silently leave out. Cost if wrong: one string built for each commit of a figure.
- A canvas for each archetype (`key`), so a figure never shows another archetype while loading.
- A canvas that gives no 2D context writes `standing-not-drawn kind=none code=no-context`; the slice names only a failed picture, and the coding rule says to record a failure. A test holds it.
- One line for each failed try, not one for each picture; the store does not retry by itself, the next mounting does. Watchers are told only on success, so figures already standing get their picture after a later try succeeds.
- The store is its own small loader and not `createScenePictures`: it goes by archetype and has no timed retry.

## Other places that state what changed

Searched `scene-frames` over the tracked files and read the places the slice's *Read* gives.

- `src/browser/styles.css:12` and `:2185-2190`: say the keyframes serve the picture band and Postać. Outside my *Change*, named only; they become wrong once Slices 16-19 move these places to the new part.
- `guidelines/styleguide-browser-view.md`, rule "A stylesheet of its own...": says the same of `@keyframes`. Outside my *Change*, named only. Its list of where frame times stand (rule "No value in place of a design token") does not name `standing-figure.css` (160 ms). Named only.
- `src/browser/character-screen.css:277`, `src/browser/view/character-figure.tsx:11`: still true, Postać does not use the part yet.

Repeats:
- The reduced-motion rule of `standing-figure.css` has the shape of `styles.css:2192-2205` and `character-screen.css:293`, and its box and canvas rules that of `.scene-sheet` in `run-screen.css:1262-1276`. The slice asks for a stylesheet of the part's own; the old rules are left for the slices that move the screens to it. Not merged.
- `standingHrefs` in `standing-strip.ts` flattens `body`, `start`, `worn` as `layerPictures` in `src/browser/view/scene-pictures.ts:168-175` does. Outside my *Change*, not merged; exporting one function for it from there or from the data would merge them.

## Reach beyond the dispatch

- `scene-host.ts` (the form of its console line), `last-resort.ts` (`errorWords`), `scene-sprite.ts`, `character-figure.tsx`, `drawing-unit.ts` (a 2D context in use), `scene.ts` (`SCENE_MAGES`, `SCENE_LAYER_SHEETS`): to write the composer and the line.
- `scene-thing.ts:55-75` and its line history: the failing token check.

## Working copies

A worktree of `b5010396` at `.runs/executor-15/base` and logs beside it under `.runs/executor-15/`; both removed (`git worktree remove --force`, `git worktree prune`, the directory deleted).

## Unread material

`guidelines/testing.md` was read in the ranges the slice gives, its long table of trust boundaries only as its first lines and the two lines on sprites. Others: none.

## Searches not found or unclear

none
