Status: done with concerns (slice 19, the shared control of the window; commit aedfd4f3 on task/samouczek, base ba93c1a6)

# Executor of slice 19 — report

## Status

`done with concerns`. The window control, its look and its test are in one commit. Concerns: (1) the slice's Change list does not reach the kitchen-sink page and the styleguide's state list, which the styleguide rule "States of shared controls" and "The kitchen-sink page" require in the same change as a new shared control (the step lacks them too, see below); (2) the layout, the z-order over the menu bar and the phone layout are checked by jsdom stubs only, not in a browser; (3) two foundation-check errors that are not this slice's (D-517).

## Commit

- `aedfd4f3` feat: :sparkles: the tutorial has its window, a modal control in the middle of the dimmed page, below the menu bar
- Files (added / removed lines):
  - `src/browser/view/controls/react-tutorial-window.tsx` — new, 213 / 0
  - `tests/view/tutorial-window.test.mjs` — new, 320 / 0
  - `src/browser/styles.css` — 77 / 5 (window rules beside the step's; the step's title, buttons and actions selectors extended to the window's classes; the warnings-row rule extended to `body:has(> .tutorial-window-dim)`)
  - `src/browser/view/controls/react-tutorial-step.tsx` — 1 / 1 (`StepText` exported, see "Reach beyond the handoff")

## Checks (command, exit code, result)

| Check | Command | Exit | Result |
|---|---|---|---|
| Window test written first, module a stub (`ReactTutorialWindow` returns null, `windowSpot` returns zeros) | `npm test -- tests/view/tutorial-window.test.mjs` | 1 | 9 of 10 failed on assertions (for example `expected [], got ["item click","button click","screen click","screen click"]`; `expected {"top":160,"maxHeight":364}, got {"top":0,"maxHeight":0}`; `Cannot read properties of null (reading 'getAttribute')`); 1 passed: "the wheel still reaches the screen under the window" (a guard, true of any control that stops nothing) |
| Window test after the implementation | same | 0 | 10 of 10 pass |
| Window test after Prettier reformatted the test file | same | 0 | 10 of 10 pass (final state) |
| Step reach test (shared reach, touched by the export) | `npm test -- tests/view/tutorial-step-reach.test.mjs` | 0 | 16 of 16 pass |
| Step test (file touched by the export) | `npm test -- tests/view/tutorial-step.test.mjs` | 0 | 22 of 22 pass |
| Token values invariant | `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 tests OK |
| Foundation check, after `git add` of the slice's files | `python -B .the-way/elements/common/foundation_check.py` | 1 | Two errors, both expected by the handoff and not from this slice: `guidelines/styleguide-browser-view.md:1498` and `:1524`, "`D-517` is withdrawn; name its successor". The decision lines of the window test list nothing. |
| Function and file size test (new function in a new file) | `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| Prettier on the changed files | `npx prettier --check` (the test file was written once with `prettier --write`) | 0 | All matched files use Prettier code style |
| ESLint on the changed TSX and test file | `npx eslint <files>` | 0 | no output |

Not run: the full gate (`npm test` without a file) — forbidden to this stage. Long checks: none; each focused `npm test` took about one minute including the build.

## Walk and browser check

- Walk (`walkthrough.md`): not performed; the change alters no behaviour a user sees, since no screen draws the window yet (the control has no caller outside its test; the new CSS rules apply only to `.tutorial-window*` classes and to the warnings-row rule keyed on `.tutorial-window-dim`, which no page element carries). The walk of the window is left to Slice 26, which shows the first window, with the task's *To do*, item 1, second bullet (the window: its place, its picture, its text and its button) and fourth bullet (what stays in reach while a step or a window stands, which the window takes from `tutorial-reach.ts`); the test file holds the control-side cases of both.
- `ui_check.md`: not read; the method reads it only for a change that alters what a screen shows, and this change alters none.
- Own-work check. Requirement most likely unmet: the window never lies on the menu bar or the row of warnings, and never makes the page scroll to the side, in both layouts. Checked: `windowSpot` unit cases (top 160 px and maximum height 364 px for a 300 px window under a 120 px header in a 500 px viewport; top 128 px for a 600 px window; a header scrolled off counts as none), and a measured case with stubbed header rectangle and frame height, which put the frame at `top: 160px; max-height: 364px`. Not checked, and not checkable in jsdom (D-88): the real layout in Chromium at 1280 × 720 and at 360 px, the dimming over the menu bar, the row of warnings at z-index 4 above the window, horizontal overflow. Left unchecked; the browser check of the window belongs to Slice 26's walk.
- Mutation thinking: a wrong `EDGE`, a window placed over the header, a missing focus return, a stopped Escape, a stopped wheel, a missing picture or drawing slot and a missing secondary action are each caught by a case of the test file.

## Decisions cited in the test (`// decision:` lines, each a binding sentence quoted from its beginning)

- D-501 — "The screens build every hint of the tutorial (D-482) from two shared controls: …, and the window in the middle of the screen." (structure, dialog, parts)
- D-482 — "A step or a window lies over the screen (D-40) and moves nothing." (dimming and frame outside the screens and the header; focus)
- D-482 — "While a step of a first visit, those of the first map run included, or a window stands, everything under it, the element a step lights up included, is out of the reach of the keyboard and the mouse, save its own buttons." (reach)
- D-529 — the menu-bar sentence, the Escape sentence and the wheel sentence (all three quoted from their beginnings).

## Other places that state what changed

- Search: `git ls-files -- ':!.the-way'` for `react-tutorial-step`, `ReactTutorialStep` and `tutorial-step` (case-sensitive words of the control's name, in the repository's files): hits only in the step's own files, in `src/browser/tokens.css` (the tokens' comments, which already name the tutorial's window and need no change), and in `styles.css`. No file lists the shared controls by name for the step, so no list needed a change.
- Named, not changed, outside the Change list:
  - `guidelines/styleguide-browser-view.md`, section "States of shared controls" — the list of controls that depart from the state list has no entry for the step or the window (the styleguide's rule for a new shared control asks for the states in the same change).
  - `guidelines/styleguide-browser-view.md`, section "The kitchen-sink page" — the page (`src/browser/kitchen-sink/`) shows no sample of the step or the window; the styleguide asks that a new shared control reaches the page in the same change. The task's *To do* item 1 says the page shows the step and the window in each state, in place of the old hint sample; this slice's Change list does not include it. The orchestrator decides which slice takes it.
  - `guidelines/coding-browser-module.md`, the list in "Wspólna kontrolka w jednej postaci" of the controls that the screens build on — it names no step either; a list already short of the step, so not changed.
  - `tests/view/shared-controls.test.mjs` — not changed: its rule asks for the states that a screen uses, and no screen uses the window yet.
- Merge of repeated code: none. The test's page helper (about 40 lines) is written in the window test file, which is a new test; `tests/view/tutorial-step-reach.test.mjs` keeps its own helper, since test files export no helpers. Named here as a repeat of test scaffolding, not merged.

## Reach beyond the handoff

- Changed outside the Change list: `src/browser/view/controls/react-tutorial-step.tsx`, one word — `function StepText` becomes `export function StepText`, so the window takes the text parts with their roles from the step instead of copying them (the handoff says to reuse, not duplicate). Nothing else in the step file changed; the step tests pass.
- Read beyond the handoff: `tests/view/tutorial-step-reach.test.mjs` lines 1–150 (the test harness pattern); `tests/view/page-document.mjs` (withPage, inAct, press, fire, settle, the assert object); `src/browser/view/tutorial-picture.tsx` (the picture component the window takes as a slot); `.runs/ui-makiety/postac.html` lines 140–162 (the mockup `.modal` of the tutorial's window: 520 px, 12 px corners, its shadow and its heading), used for the width and the corner and shadow tokens.
- Read by the method: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`; `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md` (whole, in three reads), `src/browser/AGENTS.md`; `src/browser/view/controls/react-tutorial-step.tsx` and `tutorial-reach.ts` (whole); `src/browser/styles.css` 2030–2104 (and the rules after it, to the end of the tutorial block); `foundations/decisions.md` D-482 and D-529 (whole, with D-526 to D-528 and D-530 beside them in the same range).
- Rules read before the commit, as the user's global instructions require: `.ai/rules/git.md` (commit in English, explicit paths, branch kept as the task's branch).

## Choices made, the way rejected, and the cost if wrong

1. Placement by measurement (`windowSpot`, from the header's bottom edge and the frame's height), not by CSS centring. Rejected: `top: 50%` in CSS, because a tall window on a phone can overlap the header and the row of warnings in it. Cost if wrong: the window is re-measured on each scroll, resize and frame-size change, so a slow page may redraw it more often than needed.
2. The dimming layer takes no pointer (`pointer-events: none`), as the step's hole does. Rejected: a dimming layer that takes the pointer, which would stop the wheel to the strip under the window (D-529 keeps that scrolling). Cost if wrong: a click on the dimmed part falls through to the elements under it; the reach module stops those inside the header and the screen (the parts the page gives), but not a block that lies on the body under the dimming (the block over the screen), which the step has the same way.
3. Width 520 px from the mockup `.modal` (the step uses 380 px), capped at the window less 8 px at each side.
4. Corners and shadow from `--radius-end-window` and `--shadow-end-window`, whose comments already name the tutorial's window and the mockup `.modal`. Rejected: the step's tokens (its frame is a note beside an element, not a window).
5. The heading in `accent`, as the plan's *To do* item 1 gives it (the step's heading is `text-label`).
6. The picture is a slot (`ReactNode`), not `TutorialPicture`, so the control stays free of game state. Cost: the caller of the window (Slice 26) passes the picture.
7. Text and points are both optional, since the plan says "a text or two or three points". The drawing is a slot under the title.
8. The reach hook requires an Escape handler; for a modal window it is never called, so the window passes a no-op.
9. The wheel case passes on the stub, because nothing stops the wheel there; it stays as a guard, not as a failing test of the stub.

## Defects left uncorrected

- Pre-existing, not this slice's: the step control (`react-tutorial-step.tsx`) has no sample on the kitchen-sink page and no entry in the states list, although the styleguide asks for both with each shared control. Left as is; see "Other places".
- Pre-existing: `guidelines/styleguide-browser-view.md:1498` and `:1524` cite the withdrawn `D-517`, which fails the foundation check; the handoff says slice 39 fixes them.

## Unread material

- `foundations/decisions.md`: D-501 read only by grep for "window" (lines 5786–5821); D-40, D-42, D-44, D-272, D-274, D-275, D-285, D-499, D-508 not read whole (their rules are read as the styleguide states them).
- Foundation entries rows 43 and 44 that the handoff names under *Read*: not found in the frozen task's settlement table (`.runs/task-cycles/samouczek/task-frozen.md`, rows 1–24 of the table; the table ends at row 24). `plan.md` was not opened, as the handoff forbids. Unread.
- `.the-way/task-cycle/change/ui_check.md`: not read (see "Walk and browser check").
- `src/browser/view/over-screen.tsx` and `over-screen.css`: not read (the window does not use them).
- `tests/view/tutorial-step.test.mjs`: ran, not read.
- `src/browser/tokens.css`: grep lines only (the tutorial tokens).
- `.the-way/task-cycle/change/walkthrough.md`: read whole.

## Searches not found or unclear

- Foundation entries rows 43 and 44 (see Unread material): not found in the frozen task's settlement table.
- A sample or a state entry for the step or the window in `src/browser/kitchen-sink/` and in the styleguide's states list: not found (searched by the control's name in the tracked files).

## Working copies

- No worktree or clone was made. The run logs (`run1.txt`, `run2.txt`, `run3.txt`, `step-reach.txt`, `step.txt`, `tokens.txt`, `foundation.txt`, `foundation2.txt`, `prettier.txt`, `eslint.txt`, `size.txt`) stood in `.runs/executor-19/`; their results are copied into this report, and the directory was removed before the return.
