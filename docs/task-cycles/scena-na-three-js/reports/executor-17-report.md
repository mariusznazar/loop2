# Report: executor of slice 17 — the component of the scene

- **Status:** done with concerns (the guideline files of the testing and styleguide disciplines were read in part; see **Unread material**)
- **Commit:** 0e916070 (base 5070b47d)

## Files

| File | + / − |
|---|---|
| `src/browser/view/scene-view.tsx` (new) | 243 / 0 |
| `src/browser/run-screen.css` | 55 lines changed (mostly added) |
| `tests/view/scene-view.test.mjs` (new) | 356 / 0 |
| `tests/view/scene-view-fixture.mjs` (new, outside *Change*) | 73 / 0 |
| `tests/view/scene-badge-words.test.mjs` | 16 lines changed |
| `guidelines/coding-browser-module.md` (row for `scene-view.tsx`, status `copy`) | 1 / 0 |

## What Slices 19 and 20 need

- `SceneView` takes `{ host, state, events?, stillPicture }`. The host does not hold the still picture's address, so the run screen has to pass it as a prop beside the host.
- It takes no `width`, `height` or `onEffectEnd`. The size stands in `.scene-view`; the word of an ended effect is the host's `subscribeEffectEnd`, for the screen to take.
- It returns a fragment: the root `div.scene.scene-view` and, in *not drawn*, `p.scene-note` after it. `.scene-place` now has `flex-wrap: wrap`, so the sentence gets a line of its own.
- It imports `percent` from `scene-sheet.tsx`, which Slice 20 has to keep.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-view.test.mjs` with a stub component returning null (test first) | 1, the 10 cases failed; the ones read stopped on the missing scene element |
| `npm test -- tests/view/scene-view.test.mjs` | 0, 10 of 10 |
| `npm test -- tests/view/scene-badge-words.test.mjs` | 0, 5 of 5 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view`; `npx eslint` on the three test files | 0; 0 |
| `npx prettier --check` on the files of *Change* and the fixture | 0 |
| `npm test -- tests/view/<name>.test.mjs` for `scene`, `world-area`, `world-look`, `now-frame`, `run-screen-phone-look` (they read the changed CSS) | 0 each (75, 20, 9, 5, 9 passed) |
| `python -B .the-way/elements/common/foundation_check.py` (not in *Checks*) | 1: 8 errors, quotations of D-271 and D-315 in `tests/view/scene.test.mjs` and `scene-frost-contrast.test.mjs` |

The foundation check reports nothing for a file of this slice. The files it names were not changed by this slice; it was not run on the base.

One run between the stub and the passing run failed: the layout effect returned the value of `host.read`, which React reported in several cases of both test files. The effect now has a block body; both files passed after that.

Not run: the full gate (handoff).

## Own-work check

Requirement most likely unmet: what jsdom cannot show. The badge stands on the host's point and stays in the frame, nothing lies on the still picture, the sentence stands under it, and the page elements change within the same frame as the canvas.

Two one-off probes in headless Chrome (its own profile), the built component bundled with a host of the probe and the real stylesheets:

- 672 × 304: badge x 255–416 for a point at 336, bottom at 152 (= 2 × 76). Points at the left and right edge gave badge x 0–161 and 511–672. In *waiting* and *not drawn* the still picture filled the frame with no badge; the sentence started at y 308, under it.
- Narrow window (below 707 px; headless Chrome kept the window wider than the 360 asked): frame 336 × 152, badge bottom at 76, edges 0 and 336, sentence at y 156. A screenshot was looked at.
- Same frame: a host telling new elements inside one `requestAnimationFrame` callback left the old place right after the call (`0%`), and the next callback of the same frame already read the new one (`25%`).

## Walk

The change alters no behaviour a user sees: nothing imports `SceneView` yet. The only edits that reach the running page are CSS: the old pause grey now excludes `.scene-view`, and `.scene-place` wraps (one child today). The five test files above passed. No screenshot of the running game was taken for that reason.

Left to Slice 20, as the *Goal* gives: To do, item 11 (nothing on the still picture, the sentence under it) and To do, item 13 (the place is never empty).

## Other places that state what changed

Searched: the pause selector `.scene[data-standing="paused"]` and users of `.scene` and `.scene-place` in `src/browser`; the names of the scene test files in `guidelines/` and `foundations/`.

- `guidelines/styleguide-browser-view.md`, section "The screen of a map run" and the rule "No value in place of a design token", name `scene.tsx` and the old CSS scene. Outside my *Change*, only named; the *Goal* leaves the rewrite to Slice 34.
- Changed: the file table of `guidelines/coding-browser-module.md`.

Repeats taken over from `src/browser/view/scene.tsx`, which is outside my *Change* and which Slice 20 deletes, so only named:

- `inwardShift`, `keepInFrame`, `useKeptInFrame`, `Badge` (lines 137–200). Drift: the new `keepInFrame` finds the frame by `closest(".scene")`, the old one takes the carrier's parent.
- The markup of the flight's plaque and of a discovery's plaque (lines 271–278 and 375–388), now without the animation layers.

## Choices

- **Badge placement:** the carrier is as wide as the frame, its middle on the point, so the layout centres the badge and `offsetLeft` stays true for `keepInFrame`. Rejected: a zero-size carrier with `transform: translateX(-50%)`, which `offsetLeft` does not see. Cost if wrong: two CSS rules.
- **Updates per frame:** `useSyncExternalStore` on `subscribeElements`, a re-render each frame. Rejected: writing styles by refs, since plaques and the flight also appear and go. Cost if wrong: frame time, one component.
- **Old pause rule:** narrowed to `.scene:not(.scene-view)`, so Slice 24 drops it with the old scene. Rejected: a second rule that sets `filter: none`, which would stay behind.
- **Pause filter** hangs on `data-paused` of `.scene-picture`, set only when `drawn` and paused.
- **Bar after „Restart”:** the badge's key counts the `mapRunStarted` events the component has seen, since the first action after „Restart” starts at minute 0 again.
- **No `data-moment` attributes** on the new root: only rules of the old scene read them.
- **Tests:** a fake host drives the cases, and one case uses the real `createSceneHost` with a recording stage. The fake host is in a new fixture file, shared with the badge-words file. The "click does nothing" case clicks the component alone; the old one went through the run screen, which still draws the old scene. In `scene-badge-words.test.mjs` only the mounting changed, no expectation.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md` (named by the method).
- `plan.md`, sections of Slices 17–20 and the headings of the others, and `spec.md` lines 111–119 and 234–247: how Slices 19 and 20 wire the component and where the still picture comes from.
- `src/browser/view/scene-host.ts`, `scene-timeline.ts`, `scene-picture.ts` (parts), `scene-sheet.tsx`, `world-area.tsx`, `app.ts` (parts), `main.ts`: the interfaces the component uses.
- `tests/view/scene-host.test.mjs`, `scene.test.mjs` (the cases with the fate "Slice 17"), `page-document.mjs`: the old cases and the test tools.

## Working copies

`.runs/executor-17/` of the worktree held test logs, the two probes, the Chrome profiles and screenshots. It was removed whole.

## Unread material

- `guidelines/testing.md`: lines 1–150 whole, and a preview of the start of lines 151–260; the rest not read.
- `guidelines/styleguide-browser-view.md`: the headings, the rules "No value in place of a design token", "A stylesheet of its own for each screen and each shared part" and "Two layouts and one threshold between them", and a preview of the start of "The screen of a map run"; the rest not read. The three styleguide rules and lines 151–260 of the testing guidelines were read only after the code was written, so the review should check the change against these two files.
- `foundations/decisions.md`, D-349, D-320, D-321, D-551, D-552: read whole.
- `src/browser/run-screen.css`: the named ranges and the parts found by search, not whole.

## Searches not found or unclear

none
