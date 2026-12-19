Status: done

# Report of executor 39 — the guidelines say the truth of the tutorial

## Commits
- `ac6e8fcd` docs: :card_file_box: the guidelines say the truth of the tutorial ... (base `4db6efd3`)

## Files changed
- `guidelines/styleguide-browser-view.md` (about 33 lines added, 34 removed)
- `guidelines/coding-browser-module.md` (2 lines added, 5 removed)

## What changed
Styleguide:
- Rule "Contrast of every pair": the block over the screen framed in `accent` names "kroku i okna samouczka"; a sentence added that the dimming under a step and a window has no threshold while they stand and that the step, the window and the lit element keep it (D-42).
- Rule "States of shared controls": the clause about "✕" of the hint frame is gone from *Good*; the entry of `react-hint.tsx` is replaced by one entry for `react-tutorial-step.tsx` and `react-tutorial-window.tsx` (states: their buttons' states, the rest not applying with reasons, phone layout).
- Rule "The kitchen-sink page": names the step and the window in place of the hint frame with "✕". The size rule of "✕" in blocks over the screen no longer names the hint frame. Rule "A line at a text takes the colour of that text": "ramka kroku i okna samouczka".
- Section "Hints of the tutorial": *Decision* drops D-517 (withdrawn, the sentence stands in D-525 and D-482), adds D-501, D-518, D-525, D-526, D-529; *Good*/*Bad* rewritten; the exemplar is the step, the window and the tracker (`react-tutorial-step.tsx`, `react-tutorial-window.tsx`, `tutorial-tracker.ts`) with `tutorial-layer.tsx` and the simulation files; two rules added: row 14 (frame and window not on the menu bar or the row of warnings, never scroll the page sideways; the frame of a later step not on the header of a map run) and how `tutorial.css` relates to the rule of a stylesheet of its own.
- Rule list "Program editor and the editing of a rule": D-517 dropped from its *Decision*.
- Lists of screens Mapy, Programy and of a map run no longer name `react-hint.tsx`.

Coding guidelines:
- Four rows of deleted files (`react-hint.tsx`, `hint-moments.ts`, `hint-reading.ts`, `hint-tracker.ts`) removed from the table of files.
- Example "Kontrolki i ich aktualizacja": list of shared controls names `ReactTutorialStep` and `ReactTutorialWindow` in place of `ReactHints`, with one sentence about them (D-501, D-482, D-529).
- Line about `createMenuBar` / `onRestoreHints` / `restoreHints` checked against code: still true, unchanged. No `hints` option of a screen list was found in the file (grep "hint" found only the lines above).

## Rules 25-30 (for the description of the request)
Part by part, how each of the six rules task 8 took off the styleguide stands now:
- 25 (frame is no area of the transition screen; its text on its background, not on the image): did not return. The frame is replaced by the step; that it lies over the screen and moves nothing is D-482, that it stands on `panel` is D-40 (point 1).
- 26 (corner 8 px, indent of the frame, width of the area): did not return. The look of the step and the window comes from their mockups; the threshold of the frame against what it touches stays in D-40 and in the rule "Contrast of every pair" (`accent` frame of a block over the screen), now naming the step and the window.
- 27 (eight places of hints): did not return. The places are elements of steps in the game's data; the return at the next moment after the hints are brought back is D-482 and D-528; the uncovered „Wejdź jako {imię} →” is the Mapy rule on the phone bar, which stays.
- 28 (stack of hints): the stack did not return. Parts returned: menu bar, row of warnings and sideways scroll come back as the first rule of "Hints of the tutorial" (row 14); the header of a map run for a step of a later moment comes back in the same rule; "never one on another" stands as D-526 (one hint at a time), cited in *Decision*, no text of its own; the header of the transition screen for the steps of the first map run and for windows did not return, because the screen under them is dimmed and out of reach (D-482, D-529), the steps 4 and last light elements of the header itself.
- 29 (focus under the frame gets "✕"): did not return. "✕" is gone; the principle stays in the general rule "Focus does not fall to the page" (not changed by this slice).
- 30 (window of a rule above the stack; a frame covered by the window not counted as shown): did not return as a rule. The window of a rule is replaced by the editing (task 5) and the stack is gone; a step whose moment comes while a window stands waits and is not counted as shown (D-525, D-526), carried by those decisions, which the section names.

## For the request (readings taken)
1. Row 14 and the "later step not on the header of a map run" part sit as one rule of the section "Hints of the tutorial", the smallest place the task supports (item 13 says they enter "punkt 1"/acceptance; no general rule fitted them).
2. `tutorial.css` and the rule "A stylesheet of its own for each screen and each shared part": the look of the step and window is in `src/browser/styles.css` (shared control, D-265, as the code of `styles.css` says); `tutorial.css` is the stylesheet of the part for what only windows draw (picture over the camp band, drawings of the loop and the bracket). I wrote this as a rule of the section, not as a change of the stylesheet rule. If the human holds that the look of the step and window should live in `tutorial.css`, that is a code change, not a guideline one.
3. The table of files of `coding-browser-module.md` got no rows for the new files: the table is not exhaustive (many controls and view files are absent) and the handoff asked only to lose the deleted ones.
4. The "States of shared controls" entry says hover, focus and disabled belong to the buttons of the step and the window; I did not claim any ring on the frame itself (it takes focus programmatically as a modal dialog) because no guideline rule states it.
5. The skills `the-way-maintain-styleguide` and `the-way-maintain-coding-guidelines` are refinement skills (they settle meanings with the human); the cycle's author writes the file by `product-guidelines/styleguide/template.md` ("Writing the file"), which I followed: every meaning is taken from the task, D-482/D-40/D-42/D-501/D-525/D-529, nothing is new.

## Checks
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (the two D-517 lines are fixed).
- Token count `python -B -c "...ceil(sum(len)/2.5)"` — prints 126987 (limit 127000). Before my slice: 127044 was reached by the first draft, so I shortened my own wording; no other rule was shortened. Margin is 13 tokens.
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U "react-hint|ReactHints|WhoHint|HintStack|hint-place|focusClearOfHints"` — no match (also none for `hint-moments`, `hint-tracker`, `hint-reading`, `D-517` outside `foundations/decisions.md` Rationale/Rejected and the withdrawal table row, which are records and stay).
- `npm test -- tests/view/shared-controls.test.mjs` exit 0; `tests/invariants/test_terrain_drawing_numbers.py` exit 0; `tests/view/end-window-lines.test.mjs` exit 0; `tests/view/maps-record.test.mjs` exit 0 (the four tests that read `guidelines/`; `tests/agent_workflow` has no test about the guidelines).
- `npm test -- tests/view/screen-focus.test.mjs` exit 0; `tests/view/account-screen.test.mjs` exit 0; `tests/invariants/test_browser_view_token_values.py` exit 0; `tests/quality/test_function_and_file_size.py` exit 0.
- Full gate not run (as instructed). `check_instructions.py` not run (slice's checks do not name it).
- No test failed, so no base measure needed.

## Own-work check
Requirement most likely missed: "no file git tracks names react-hint, ReactHints, WhoHint, HintStack, hint-place or focusClearOfHints" and the cited decisions exist. Check: the rg command above and the foundation check; both clean.

## Walk
The change alters no behaviour a user sees in the running product: it edits guideline text only.

## Other places that state what changed
Searched the whole repository (outside `.the-way`) for `react-hint`, `ReactHints`, `WhoHint`, `HintStack`, `hint-place`, `focusClearOfHints`, `hint-moments`, `hint-tracker`, `hint-reading`, `hint frame`, `D-517`: only quotations in `foundations/decisions.md` (D-501 *Rejected* line 5803, withdrawal table line 14827) remain, records that stay. In the two files searched also: "✕", "podpowied", "hint". Left on purpose: "„✕” okna końca przejścia" and the other "✕" of blocks that still have it; the menu text "Pokaż podpowiedzi od nowa" (true). `src/browser/AGENTS.md` and `foundations/part_map.md` hold none of the names.

## Reaches beyond the handoff
- Read `src/browser/view/controls/react-tutorial-step.tsx`, `react-tutorial-window.tsx`, the heads of `tutorial-layer.tsx`, `tutorial-picture.tsx`, `tutorial-loop.tsx`, `tutorial-bracket.tsx`, `tutorial-moments.ts`, `tutorial-tracker.ts`, `tutorial-reach.ts`, `sim/tutorial.ts`, `first-rule.ts`, `pick-reading.ts`, `data/hints.ts`, `src/browser/tutorial.css` (head) and the tutorial parts of `src/browser/styles.css` (lines 2040-2250), to state the truth of the code; read D-482, D-40, D-42, D-501, D-529 whole (D-525, D-526 by their sentences cited in the task; not whole), the rule "A stylesheet of its own ..." and the rule "The kitchen-sink page" of the styleguide.
- Read `.the-way/product-guidelines/styleguide/SKILL.md` and `styleguide/template.md`; did not read the sub-files of the skill (refinement steps, none apply to this slice).
- `src/browser/AGENTS.md` and `guidelines/coding.md`/`testing.md` were not read: I changed no product code or test.

## Unread material
- D-518, D-525, D-526 read only as far as their sentences quoted in the task and handoff (cited only by number in *Decision*); D-44 not read; `guidelines/styleguide-browser-view.md` read in the parts named plus the sections around them, not whole; `guidelines/coding-browser-module.md` read in part (the table, lines 300-370).

## Searches not found or unclear
- The handoff names "the options of the screen list no `hints`" (about line 283 of `coding-browser-module.md`): no `hints` option found; nothing to change.
- Handoff names the rule `the-way-maintain-styleguide` as the method, but it is a refinement skill and does not write the file; the template's "Writing the file" was followed instead (reading 5).

## Defects left uncorrected
none

## Working copies
none made.
