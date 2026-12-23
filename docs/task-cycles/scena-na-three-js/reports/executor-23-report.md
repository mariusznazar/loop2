# Report: executor of slice 23 — "the tests of the world area follow the new scene"

**Status:** done with concerns (the slice is complete; the foundation check shows one error in a file outside this slice, and two places outside the slice's *Change* are stale).

## Commit and files

Commit `7a23e7bd` — `test: :white_check_mark: follow the new scene in the tests of the world area`. Only tests changed. No fault of the product found.

| File | Added | Removed |
|---|---|---|
| `tests/view/world-area.test.mjs` | 91 | 60 |
| `tests/view/world-look.test.mjs` | 6 | 4 |
| `tests/view/now-frame.test.mjs` | 5 | 2 |

## What changed

- All three files pass `WorldArea` the `scene` prop it now takes: `fakeHost()` and `STILL` of the existing `tests/view/scene-view-fixture.mjs`, a host that says `drawn` and places the badge.
- The case of the forest at 672 × 304 px is rewritten. It reads the computed width and height of `.scene` under the game's stylesheets, `aria-hidden`, no inline style on the scene or its place, a click on every element of the scene that changes nothing (no `onShowRule`, no call of the host), no text but the badge's while drawn, and the still picture with the sentence after the scene's condition turns `not-drawn`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/world-area.test.mjs` (before the change) | 1 | 1 pass, 19 fail |
| `npm test -- tests/view/world-look.test.mjs` (before) | 1 | 0 pass, 9 fail |
| `npm test -- tests/view/now-frame.test.mjs` (before) | 1 | 1 pass, 4 fail |
| `npm test -- tests/view/world-area.test.mjs` (first run after the edit) | 1 | 19 pass, 1 fail: my own case expected the badge words "Eksploruj" of a run with an empty program; the case now draws a run under an explore rule |
| `npm test -- tests/view/world-area.test.mjs` | 0 | 20 pass |
| `npm test -- tests/view/world-look.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/now-frame.test.mjs` | 0 | 5 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error: `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`. It names no file of this slice's *Change*; this slice did not touch that file or the decision (not measured on a copy of the base) |
| `npx eslint` on the three files | 0 | clean |
| `npx prettier --check` on the three files | 0 | clean |

Not run: the full gate and `progression` (the handoff forbids them). No CI result was looked at.

## Own-work check

Requirement: the case checks the size of the new scene's frame, and that the sentence stands where the scene is not drawn. I broke each in the product and ran `npm test -- tests/view/world-area.test.mjs`:

- `width: 672px` changed to `671px` in `src/browser/run-screen.css`: exit 1, `going on: expected "672px", got "671px"`.
- the sentence's condition in `src/browser/view/scene-view.tsx` made never true: exit 1, `expected 2, got 1`.

Both files were restored with `git checkout` before the commit.

## Choices

- The reading of the frame at window widths 800 and 1920 px is dropped. It asserted the `width` and `height` attributes, which the new scene does not have, and jsdom applies no `@media` rule to the computed size, so the loop would test nothing. The "another state of the game" reading stays (completed run). Cost if wrong: the 336 px size of the phone layout is not held by this case (it was not before either).
- Reused `fakeHost` rather than writing a host per file. `{ host: …, stillPicture: STILL }` stands as a one-line expression in each of the three files; no helper added, since the fixture file is outside *Change*.
- "Takes no click" is checked by what a click does and by the absence of controls, not by a style property.

## Other places that state what changed

Searched tracked files outside `.the-way` for "the scene's picture given", "sized by its picture" and `scene-background` (multiline `rg`).

- Named only, outside *Change*: `foundations/decisions.md:12695` (D-349, *Verification*) says the tests hold "the scene's picture given 672 × 304 px … the frame sized by its picture alone". In the new scene the stylesheet rule `.scene-view` gives the size and the still picture or canvas fills it. The tests now hold that.
- Named only, outside *Change*: `src/browser/run-screen.css:1245` and `:2009` still style `.scene-background`; the search showed no other use of the class in `src/`, so the rules look dead (searched by that literal only).

## Reaches beyond the dispatch

- `tests/view/scene-view-fixture.mjs` (whole) and `tests/view/scene-view.test.mjs` (parts): the host of the test's own and how the component's cases read the scene.
- `src/browser/view/scene-view.tsx`, `src/browser/view/world-area.tsx` (parts), `src/browser/run-screen.css` (scene rules): the props and the size of the new scene.
- `.the-way/task-cycle/change/slice.md`: the method's variant.

## Working copies

`.runs/executor-23/` held whitespace-squeezed copies of the guideline files, two edit scripts and test logs. It was removed by its full path after this report was written. No worktree or clone was made.

## Unread material

- `guidelines/styleguide-browser-view.md`: read only the list of headings and lines 1702-1712 (head of "The screen of a map run"); the change touches no file of the screen.

## Searches not found or unclear

none
