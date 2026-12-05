# Executor report, slice 6 — the hint frame, its look in both layouts and its sample on the kitchen-sink page

**Status:** `done with concerns`

Concerns, each with its cost, in the sections below: the frame is `position: relative`, not `absolute` as the handoff names; a focus fall when the last hint closes; the kitchen-sink page has no focus sample; no browser check of either layout. The walk does not apply (see Walk).

## Commits (branch `task/samouczek`, base `847b2628`)

- `24db0b79` feat — `src/browser/view/controls/react-hint.tsx` (new, +190), `src/browser/styles.css` (+44), `src/browser/kitchen-sink/hint-samples.tsx` (new, +74 at commit), `src/browser/kitchen-sink/kitchen-sink.tsx` (+2), `src/browser/kitchen-sink/kitchen-sink.css` (+31). 5 files, +341, 0 removed.
- `370a94db` docs — `guidelines/styleguide-browser-view.md` (+2, −1): the entry "ramka podpowiedzi samouczka" of the rule "States of shared controls" gets the path line `- \`src/browser/view/controls/react-hint.tsx\`` in front of it, in the form the other entries use; nothing else of the file changed.
- `c7f379ed` style — `src/browser/kitchen-sink/hint-samples.tsx` (+6, −2): Prettier's formatting, which the coding guideline makes blocking (`prettier-source-format`); found by the Prettier check below.

## What the code does

- `ReactHints({ hints, onClose, onShown, over })` draws `div.hint-place` holding one `aside.hint` per hint, each with `p.hint-text` and the shared `ReactButton` `✕` labelled „Zamknij podpowiedź”. It returns `null` for no hints.
- Shown: a hint counts once, when its frame is not inside a `[hidden]` ancestor and, when `over` is given, its box is not covered whole by `over`'s box. Boxes are read after each drawing, and again in the next frame when `over` changes size (ResizeObserver, as `useCoverBelow` does).
- Reach: the controls after the stack in its `.screen-area` (or the body), outside the stack and outside `over`, whose box lies under any frame's box (`liesUnder` from `rule-window.tsx`, unchanged), are made `inert`. The `✕` of a frame whose box lies under `over`'s box is made `inert`. Only the `inert` attributes this component set are removed again; all are removed when the stack leaves the page.
- Styles: `.hint-place { height: 0 }`, `.hint` with `window-frame` border, `panel` background, `text-secondary` text, `--space-m` padding, no shadow; phone layout block `@media (width < 1280px)` with `.hint .button` at `--touch-target-min`, with its D-396 comment. Only tokens.

## Checks run (command, exit code, result)

Focused, from the handoff's *Checks*, all run in the worktree:
- `npm test -- tests/view/hint-frame.test.mjs` — exit 0, 4 pass, 0 fail.
- `npm test -- tests/view/shared-controls.test.mjs` — exit 0, 76 pass, 0 fail (log `.runs/executor-6/executor-6-shared-controls.test.mjs.log`).
- `npm test -- tests/view/rule-window.test.mjs` — exit 0, 11 pass, 0 fail.
- `npm test -- tests/invariants/test_browser_view_token_values.py` — exit 0, 4 tests OK.
- `npm test -- tests/invariants/test_browser_view_focus_outline.py` — exit 0, 3 tests OK.
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py` — exit 0, 3 tests OK (run before and after the style commit).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests OK.

Extra, beyond the handoff's list, to cover the coding guidelines the handoff's *Read* named:
- `npm run typecheck` (`node scripts/build.mjs --check`) — exit 0.
- `npx tsc --noEmit -p tsconfig.browser.json` — exit 0; `npx tsc --noEmit -p tsconfig.kitchen-sink.json` — exit 0. (One earlier `tsc -p tsconfig.json` attempt failed with TS5058 because that file does not exist; it is my mistake, not a check.)
- `npx prettier --check` on the five changed style and TS files — first run exit 1 (`hint-samples.tsx` only); `prettier --write` on that file, then check exit 0.
- `npx eslint` on the three new or changed TS files — exit 0.

Not run:
- The failing run before the code. Slice 5's cases name the missing module `react-hint.js` as their failure; I did not capture that run myself, so the "seen failing" evidence is slice 5's and not this slice's.
- The whole gate and `npm test` without a file: not allowed by the handoff.
- `foundation_check.py` and `check_instructions.py`: not run. The styleguide edit only adds a path line; no focused check of this slice names them.
- Browser check of either layout, including 360 px and the kitchen-sink screenshot: not performed (see Own-work check).

## Own-work check

- Requirement: the hint frame's `✕` stays in reach while a window lies over it; nothing inside the window goes out of reach; reach comes back when the window goes; a frame covered whole is not counted. Check: the slice 5 cases in `tests/view/hint-frame.test.mjs` (the window cases) — all pass.
- Requirement: `✕` closes the hint and the focus does not fall to the page (styleguide rule "Focus does not fall to the page" holds for `✕` of a hint too). No test asserts it. Reasoning: on `✕` the component moves the focus to the next hint's `✕`, or the previous one's, before calling `onClose`. With a single hint there is no neighbour, so the focus falls to the body when the hint leaves. This breaks the rule for that case. Not fixed in this slice: the frame does not know the element it speaks of; the screen that draws it (Slice 10) has to give the focus back, or a prop is needed (a choice for the orchestrator).
- Requirement: the look in both layouts (phone frame within the page width, `✕` at `--touch-target-min`). Not checked in a browser. By CSS reading only: the frame is `left:0; right:0` of a zero-height place in an area, so it takes the area's width; `.hint .button` and the existing `.button` phone rule give the minimum. Unverified in layout.

## Concerns (each with its cost)

1. `.hint` is `position: relative`, not `position: absolute` as the handoff says. Reason: with `absolute` every hint of a stack sits at the same top, so the second lies on the first; with `relative` inside the zero-height place the hints stack in flow and the overflow lies over what comes after the place. Cost: the choice is mine and unverified in a browser; if the orchestrator wants `absolute`, the stack needs a JavaScript-computed top for each hint.
2. Focus when the last hint closes falls to the page (see Own-work check). Cost: a keyboard user of the tutorial loses the place when the only hint closes, until Slice 10 or a prop handles it.
3. The kitchen-sink page shows the hint at rest, with two in one stack, and with `✕` under the pointer (`Forced` with `hover`, which the `.sample-hover .button` rule reaches). It does not show `✕` at focus: the page's focus sample rule `.sample-focus :not(span):not(div):not(option)` would outline the `aside` and the `p` too. The styleguide's kitchen-sink rule asks for the focus sample; cost: that one state is missing on the page until its sample gets its own selector.
4. Disabled, error, empty and loading of the hint are not drawn: the page shows the reason each does not apply (in `hint-samples.tsx`), as the styleguide asks.
5. No browser check (see Unread and Walk).

## Choices made

- Hidden page: "stands on the screen" is read as no `[hidden]` ancestor (`host.closest("[hidden]")`), not as `offsetParent`, because jsdom lays nothing out. Cost if wrong: a page hidden by a CSS rule without the attribute counts its hints as shown early.
- Reach selector: `button, input, select, textarea, a[href], [tabindex]` in the area after the stack. Way rejected: only `[data-probe]`, which the test uses, is not a product selector. Cost if wrong: a control kind not in the list is not taken out of reach under a hint.
- Reuse of `liesUnder` by importing `rule-window.tsx`, as the handoff names. Way rejected: copying the function. Cost: the control depends on the rule window's module, which imports the program editor; the control still knows no game.
- Focus moved to the neighbouring `✕` before `onClose` (see Own-work check). Way rejected: a prop for the element to return focus to, which would widen the contract the tests fix. Cost if wrong: the screen cannot give the focus back by its own means.
- Kitchen-sink hover sample via `Forced` (state `hover`) on a wrapper that holds the stack. Way rejected: a focus sample (see concern 3).
- Layout: `.hint` `position: relative` (concern 1).

## Walk

No walk. The change alters no behaviour a user sees in the running product: no screen draws a hint before Slice 10, and the kitchen-sink page is a developer page (D-45). Walkthrough sections 2 to 6 were not run.

## Working copies

None made. The check logs are in `.runs/executor-6/` (outputs of the checks: test logs, typecheck and Prettier/ESLint output). No screenshot, clone or worktree was made.

## Other places that state what changed

Searched for `react-hint`, `ReactHints`, `hint-place` and `hint-samples` in `*.md`, `*.ts`, `*.tsx`, `*.css`, `*.mjs` and `*.py`, leaving out `node_modules`, `dist`, `.runs` and `.the-way`. Results:
- `guidelines/styleguide-browser-view.md:420` — changed (the path line, commit `370a94db`).
- `guidelines/coding-browser-module.md` — outside my *Change*, named, not changed: the sentence "Wspólne kontrolki w `src/browser/view/controls/` to `ReactButton`, `ReactTextField`, … `ReactPickCell`" does not list `ReactHints`; the table "Files of this kind" has no row for `react-hint.tsx`, which the file's own text allows for a file added after the last audit. Both are for the orchestrator to send back to the executor, or to the human.
- `tests/view/shared-controls.test.mjs`, `tests/view/hint-frame.test.mjs` — the slice 5 tests, read, not changed.

## Unread material

- `guidelines/styleguide-browser-view.md` — NOT read whole (2407 lines, the handoff names it whole). Read: its header and the rows of the table (line 25), the rule "States of shared controls" (239-262, 380-432), the rule "The kitchen-sink page" (567-600), "Focus does not fall to the page" (889-900), and "Hints of the tutorial" (1570-1625). Cost: a rule elsewhere in the file that bears on the hint frame or on the states would be missed; the orchestrator should give the file to a reviewer if that matters.
- `foundations/decisions.md:5123-5143` (D-40) and `:5159-5177` (D-42) — not read; the handoff's copies of D-44 and D-45 were read as in the file (5193-5217 and 5218-5232).
- `foundations/invariants.md` — the three entries (478-527) were read in the file as the handoff gives them.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` — read whole, but late: after the code was written and before the commits. Checked against them: Prettier and ESLint (run above), the hooks rule, the effects rule, the shared-control rules (one component, `react-` prefix, look in `styles.css` only), the kitchen-sink rule (new control, new state, new role on the page), tokens only.
- `src/browser/view/controls/react-button.tsx` — whole.
- `src/browser/view/rule-window.tsx` — whole.
- `src/browser/kitchen-sink/control-samples.tsx` — 1-80 as named, and 380-494 beyond it (the end of the table and the section).
- `src/browser/kitchen-sink/sample-parts.tsx`, `kitchen-sink.tsx`, `kitchen-sink.css` (head and selectors) — read in part, beyond the named range.
- `src/browser/styles.css` — read in parts (1-30, 130-160, 255-300, 740-800, plus the tail); `src/browser/program-panel.css` (415-470, 640-665); `src/browser/tokens.css` (grep for the names used).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md` — read whole.
- `.runs/task-cycles/samouczek/task.md` — not read; the handoff copies the passages (To do 1, 3, 7, 8 and the rows 5 and 8) and I used those copies.
- `.runs/task-cycles/samouczek/plan.md` — not read; the handoff copies my section.

## Searches not found or unclear

- The whole-file read of the styleguide (see Unread): not done. Unclear whether a rule outside the parts I read bears on the frame's look.
- The screenshot place for this slice: I did not search the foundation for where screenshots are settled, so no screenshot was taken.
- Whether the focus rule for `✕` of a hint is meant to be met by the component or by the screen: the handoff and the styleguide do not say; the choice is in Choices.

## Problems as observed

- `.hint` and `.hint-place` look right in the reading of the CSS; neither is seen in a browser.
- A possible defect in the `react-hint` contract, not a test failure: the tests allow `onShown` to be called during layout (it is called from a layout effect). A screen that sets state inside `onShown` will re-render synchronously. Not verified in the running product.

## Status summary

`done with concerns`. Commits `24db0b79`, `370a94db`, `c7f379ed` on `task/samouczek`. Focused checks: the seven named ones pass (exit 0); typecheck, the browser and kitchen-sink `tsc` projects, Prettier and ESLint pass after `c7f379ed`. Not checked: the browser look in both layouts, the focus fall on the last hint, the kitchen-sink focus sample, the failing run before the code.
