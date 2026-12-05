# Third report: executor of slice 12, task samouczek

**Status:** done with concerns

Both answers are made, held by cases seen failing, committed and walked. The concerns are two points
read from the code, not reproduced, and not corrected (section „Problems observed”).

## Commits and files

This run: `1fb26865` fix: a stack of hints taller than its area takes out of reach what it lies over
below the area on the same screen, and the focus the rule list gives to a control under a frame goes
to that frame's „✕”.

The slice as a whole, base `ffd174d8`: `c94cb09b`, `20883870`, `9e390e87`, `a0dc9cf8`, `1fb26865`.

| File (this run, from `a0dc9cf8`) | Added | Removed |
|---|---|---|
| `guidelines/styleguide-browser-view.md` | 11 | 7 |
| `src/browser/view/controls/react-hint.tsx` | 31 | 15 |
| `src/browser/view/rule-list.tsx` | 4 | 2 |
| `tests/view/hint-frame.test.mjs` | 69 | 6 |
| `tests/view/hints-program-panel.test.mjs` | 85 | 0 |

## What was done for each answer

- **Q1, way b.** `react-hint.tsx` takes out of reach the controls after the stack on its screen
  (`.screen`; where no screen holds the stack, its area) whose boxes lie under a frame,
  `focusClearOfHints` looks for the covering frame on that screen, and the screen's size is watched
  beside the area's. The styleguide's rule „Hints of the tutorial” says that a stack taller than its
  area lies over what stands below it on the same screen, in place of the words that forbade it.
- **Q2.** `rule-list.tsx` calls `focusClearOfHints` in place of `element.focus()`; no line is added
  to `RuleListView` (one import, and a sentence of the module's header); the size test passes. The
  styleguide's sentence on the focus now names the list's own moves and removals.

## Checks

On `1fb26865` content, one file at a time, each `npm test -- <file>`, all exit 0:

| File | Result |
|---|---|
| `tests/view/hint-frame.test.mjs` | 12/0 |
| `tests/view/hints-program-panel.test.mjs` | 28/0 |
| `tests/view/hints-run-screen.test.mjs` | 7/0 |
| `tests/view/hint-tracker.test.mjs` | 31/0 |
| `tests/view/shared-controls.test.mjs` | 76/0 |
| `tests/view/rule-editor.test.mjs` | 82/0 |
| `tests/view/rule-window.test.mjs` | 11/0 |
| `tests/view/rule-signs.test.mjs` | 6/0 |
| `tests/view/program-panel.test.mjs` | 60/0 |
| `tests/view/program-list.test.mjs` | 23/0 |
| `tests/view/gear-rule-panel.test.mjs` | 4/0 |
| `tests/view/item-verb-panel.test.mjs` | 7/0 |
| `tests/view/run-screen.test.mjs` | 25/0 |
| `tests/view/world-area.test.mjs` | 20/0 |
| `tests/view/maps-screen.test.mjs` | 53/0 |
| `tests/view/end-question.test.mjs` | 17/0 |
| `tests/view/end-window-game.test.mjs` | 27/0 |
| `tests/view/account-screen.test.mjs` | 133/0 |
| `tests/view/chronicle-game.test.mjs` | 4/0 |
| `tests/view/previous-save.test.mjs` | 46/0 |
| `tests/view/uncaught-failure.test.mjs` | 19/0 |
| `tests/invariants/test_content_identifiers.py` | 5 tests |
| `tests/invariants/test_application_build_kitchen_sink.py` | 3 tests |
| `tests/invariants/test_browser_view_token_values.py` | 4 tests |
| `tests/invariants/test_browser_view_framework.py` | 9 tests |
| `tests/invariants/test_browser_view_focus_outline.py` | 3 tests |
| `tests/quality/test_function_and_file_size.py` | 2 tests |
| `tests/quality/test_quality_invariants.py` | 8 tests |
| `tests/quality/test_source_tool_scope.py` | 4 tests |

`npx eslint src/browser/view tests/view`, `npx prettier --check src/browser tests/view` and
`npm run typecheck`: exit 0, before one comment of `react-hint.tsx` was rewrapped;
`test_quality_invariants.py` above ran after it.

`python -B .the-way/elements/common/foundation_check.py`: exit 1, the two D-337 errors that the base
`ffd174d8` has too (second report), no other.

Not run: the full gate and `npm test` with no file; the view files outside the table were last run
for the second report.

### Failing runs of the new cases

| Case | Run | Exit | Result |
|---|---|---|---|
| a stack taller than its area (`hint-frame`) | on `a0dc9cf8` source | 1 | 11/1: „expected ["below"], got []” |
| „↑” and „Usuń” of a row (`hints-program-panel`) | the change of `rule-list.tsx` taken away | 1 | 26/2: both „the focus stands on the „✕” of the frame over it: expected true, got false” |

A first form of the two list cases also failed on `a0dc9cf8` (26/2), and after the change its „Usuń”
case still failed (27/1): its layout covered one row for good, where a removal leaves the focus on
„+ reguła”, which lay under nothing. The layout now lets the stack that grows by hint 8 cover a row
more, which is how a removal comes under a frame in the game; the table's runs are of that form.

## Own-work check

Requirement judged most likely unmet: the tall stack still never covers the menu bar or the header of
the screen of a map run and scrolls nothing to the side. Check, 360 x 740 at the band of the campfire
(probe `executor-12-probe-tabs.js`): no control of the menu bar or of the header is out of reach or
under a frame, the screen's own element is not, and the page does not scroll to the side. The row of
warnings was not on screen: unchecked.

## Walk

Where: Windows 11, `npm run local` of `1fb26865`, `https://127.0.0.1:50134`, Chromium through
Playwright CLI, a phone session 360 x 740 with touch and 1280 x 720. States composed by
`executor-12-probe-compose.mjs` (`stick`, `restored`, `five`) and sent by the skill's save request.

| Case | By what | Verdict |
|---|---|---|
| Phone, four hints: the stack goes past the program area and the tabs under it are out of reach | `stick`, area probe | pass: „Kronika” and „Teren” `inert`; the stack ends at y 1844, the area at 1799 |
| Phone: the tabs back in reach as hints close, „Teren” opens by a tap | same, tap | pass: in reach from three hints, the tap picks „Teren”; after the last „✕” no element is `inert` |
| Phone: menu bar and header not covered, no scroll to the side | same | pass |
| Computer: the tall stack takes nothing of the other column or the tabs | `stick`, 1280 | pass |
| A rule moved by its row's „↑” under a frame | `restored`, rules added, keyboard | pass: focus on that frame's „✕”, ring in sight |
| A row's „Usuń” that brings hint 8 and a row under it | `five`, keyboard | pass: focus on a frame's „✕” |
| side observation | console | no console error |

**Rows of the second report that still stand:** all its „pass” rows, not walked again (this run
changes how far the reach of a stack goes and where the list's focus lands). Its two „wrong” rows are
replaced by the verdicts above. Its unchecked rows stay unchecked: a frame covered whole at a draw,
hint 7 ending at a death and by the bar's „Usuń” of its window.

What I did not check: the unchecked rows; the row of warnings under the tall stack; Firefox, Edge, a
real phone.

Left to a later slice: hint 1, the reason at „Dodaj regułę z tym”, „Pokaż podpowiedzi od nowa”
(slices 13a to 14).

## Screenshots

Repository `mariusznazar/screenshots`, branch `loop2/samouczek`, commit `1e7181ba`; no address on
either.

![computer, the focus on the close button of a hint after a rule moved under it](https://github.com/mariusznazar/screenshots/blob/1e7181baa0f7d92e7d3dcedadc99ad34f78ad175/loop2/samouczek/slice12-computer-focus-on-a-frame-after-a-row-moves.png?raw=true)
![phone, a stack of four hints over the tabs below the program](https://github.com/mariusznazar/screenshots/blob/1e7181baa0f7d92e7d3dcedadc99ad34f78ad175/loop2/samouczek/slice12-phone-stack-over-the-tabs.png?raw=true)

Those of the second report (commit `44d15e6b`) show a look this run does not change.

## Choices, with the way rejected and the cost if wrong

- „The same screen” is the nearest `.screen` around the stack; a stack with none (the kitchen-sink
  samples, a page of a case) keeps to its area. Rejected: the whole document. Cost: a stack placed
  outside a screen would not reach below its area.
- A control partly under a frame is out of reach whole, as a row is: at 360 px both tabs are, though
  the frame covers only their upper part. Rejected: judging by the middle of the control. Cost: a tab
  with its lower part in sight takes no tap until a „✕”.
- The screen's size is watched, so a part that grows below the area is read with no drawing.
  Rejected: the area alone. Cost: more readings of the boxes.
- Existing case of `hint-frame` on „another area”: it stays as it was, its areas standing in no
  screen; its comment and the file's header now say what holds.

Invariant tests changed: none.

## Problems observed

- Read from the code, not reproduced: where two stacks of different areas lie over one control, the
  stack that took it out of reach gives it back when it stops covering it, and the other takes it
  again only at its next reading. In the layouts walked no two stacks lie over one control.
- Read from the code: `controls/react-hint.tsx` and `rule-window.tsx` import each other (the control
  has taken `liesUnder` from the window since slice 6; the window takes the control since
  `9e390e87`). The build and every test above pass, as neither uses the other at import. Moving
  `liesUnder` into the control would end it.

## Errors outside this slice

`foundation_check.py`: `tests/view/body-row.test.mjs:553` and
`tests/view/shared-controls.test.mjs:899` quote no binding sentence of D-337, also on the base.

## Other places that state what changed

Searched `src`, `guidelines`, `tests` and `foundations/decisions.md` for „in its area”, „its own
area”, „poza swoim”, „swoim obszar”. Changed: the header and the comments of `react-hint.tsx`, the
header of `hint-frame.test.mjs` and the comment of its case on another area, the header of
`rule-list.tsx`, the styleguide's rule „Hints of the tutorial”. `useFocusKept`'s comment on the area
of a stack that goes stays true. No decision speaks of the area. Named only: the plan's Choice C14,
which the answer says yields here; the plan is not in the slice's *Change*.

## Reach beyond the dispatch

- `run-screen.tsx`, the screens' modules and `styles.css`, `run-screen.css` (searches): which
  element is a screen and where the tabs stand.
- `rule-list.tsx`, the parts around the focus after an edit and its imports; I did not read the file
  whole in this run before changing it, only those parts and its header.

## Working copies

Removed: `.runs/executor-12/` (walk and edit scripts, logs, the clone of the screenshots repository)
and `.playwright-cli/`. The browser is closed and the local start stopped; its database under
`.runs/local-start/` stays. To see the list cases fail I set the change of `rule-list.tsx` aside with
`git stash push` on that path and took it back at once; no stash is left. `dist/` is built from the
head. Added beside this report: `executor-12-probe-tabs.js`; `executor-12-probe-compose.mjs` got the
variant `five`.

## Unread material

`src/browser/view/rule-list.tsx`: read in parts (above), not whole.

## Searches not found or unclear

`none`.
