# Report: executor of slice 1, task samouczek

## Status

done with concerns

The slice is made and committed. The concern: the slice's one check, `foundation_check.py`, exits 1
with two errors that the unchanged base shows too (quotes of D-337 in two test files).

## Files and commits

- `guidelines/styleguide-browser-view.md` — 160 lines added, 49 removed.
- Commit `5e10126b70f2535d060f226ac8e8594db0d8affb` on `task/samouczek`, base `8cec86731b0e8633ce7e04d5230481d40595cef7`.

## What the styleguide now holds

- New rule „Hints of the tutorial”, after „The window of a rule and of a rule group”: Choices C9–C14 and C18, the place of each hint, the reach under a frame, the phone layout.
- Roles table, row `window-frame`, and the matching bullet of „Contrast of every pair”: the frame of a hint.
- „States of shared controls”: an entry for the hint frame; the health cell is a button of the kind `value-cell` with its states.
- „The kitchen-sink page”: the sample of the hint frame.
- „Menu bar, the menu „Konto” and the list of programs”: „Pokaż podpowiedzi od nowa”.
- „The window of a rule and of a rule group”: the window over the stack; hint 7's second place (C19).
- „The end-of-run window”: the reason at the disabled „Dodaj regułę z tym”, in the band and in the window (C15).
- „The body row of a map run”: four buttons, the explanation of health, the sentences on a health cell that is no button removed.
- „A line at a text takes the colour of that text”: the hint frame is no such frame.
- *Decision*, *Good* and *Bad* lines of the moved rules updated where the change moved them.

## Checks

| Command | Where | Exit | Result |
|---|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | base 8cec8673, the worktree itself, clean, before the first edit | 1 | 2 errors: `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`, "the quotation stands in no binding sentence of `D-337`" |
| the same | after the last edit, the file staged | 1 | the same 2 errors, none in `guidelines/` |
| `python -B .the-way/instruction-files/check_instructions.py` | base and after | 0 | 0 error, 0 warn, 129 info |
| `git diff --check` | after the edits | 0 | clean |
| `npx --no-install prettier --check guidelines/styleguide-browser-view.md` | base, before the first edit | 1 | the file already differs from Prettier's form on the base; not a check of the slice, not run after |

The base measure of `slice.md` was made in the worktree itself while it stood unchanged at the base, not in a separate copy. Both errors are quotes of the former sentence of D-337, changed by the commit of the foundation entries; they are not this slice's, and its *Change* does not hold the two test files.

Not run: `npm test` and the full gate (the handoff forbids it). No test written: the change is prose for people and instructions with no behaviour of code.

## Own-work check

- Requirement most likely unmet: each choice the section names stands in the styleguide, and no place of the file still says what the entries altered.
- Check: `grep -qF` for 12 distinctive phrases of C9–C15, C18, C19, the menu item and the kitchen-sink sample, and `grep -cE` for the former sentences („Komórka zdrowia, która nie”, „Komórka zdrowia nie jest przyciskiem”, „trzech przycisków”, „ramka okna reguły i okna grupy, mają”).
- Result: all 12 present (exit 0); 0 lines with a former sentence. An earlier, wider stale search matched one unrelated line (a wrapped line ending in „przycisku” in „Main button, secondary action and tab”).
- Limit: a presence search does not judge the faithfulness of the Polish wording of C18 and C19; the review reads that.

## Walk

None: the slice changes only a guideline file and alters no behaviour a user sees in the running game. `walkthrough.md` and `ui_check.md` were not read for that reason.

## Adaptations (plan against code)

- The plan speaks of "the rules of the band of a discovery"; the styleguide has no rule of that band. The reason beside the disabled button therefore stands as one bullet in „The end-of-run window”, naming the band and the window both. Way rejected: a new rule for the band. Cost if wrong: one bullet moved.

## Choices, with the way rejected and the cost if wrong

- C18 and C19 are written in Polish, clause for clause, since the rules of the file are Polish. Way rejected: the English quotations inside a Polish rule. Cost: a translation could drift; the fix is one paragraph each. "Hint 7 is not shown" is kept literally as „nie jest pokazana”.
- C18 stands in the new rule and C19 in the window rule, each naming the other. Way rejected: both in both. Cost: one cross-reference to follow.
- The places name each hint by its number and a few words of its moment, taken from the table of the task's question 1; no hint text is copied. Way rejected: bare numbers, which mean nothing to a reader of the product. Cost: a few words to correct.
- The entry of the hint frame in „States of shared controls” gives the reasons for disabled, error, empty and loading not applying; these reasons are the cycle's own wording. Cost: four clauses.
- The entry carries no path of a component, because the file does not exist yet and a dead path in this file is an error of the instruction check. The slice that creates the hint frame should add its path to that entry, as the rule asks for a component that departs from the list of states.
- One sentence beyond the places the section names: „A line at a text takes the colour of that text” says the hint frame is not such a frame (D-40), so the two rules do not contradict each other.
- One sentence in the new rule says a frame over the top of the world is no part of the scene and its text stands on its own background (D-272), so that hint 2 does not read as text on the scene.
- The explanation of health in the body-row rule also gives what the task's To do 6 settles: the two losses add up, losses and regain act outside combat, no threshold of the red number and no strength of blows.
- The sentence on the space of the blow marker in the phone layout now takes the height from the touch target the buttons of the cells hold, in place of "the button beside".
- D-387 added to the *Decision* line of the body-row rule, D-396 to that of the end-of-run window.

## Problems observed, not settled by the slice

- D-40 and D-42 give `window-frame` at least 3:1 "against the colours it touches"; hint 2 lies over the top of the world, so its frame touches the picture of the scene, while the invariant `design-token-contrast` computes the five backgrounds only. The styleguide claims nothing about the picture.
- C13 gives one stack "at the place of the topmost" and an order only for the stack of the column of the program (4, 7, 8, 5). The order of hints 2, 3 and 6 standing at once in the world is not stated; the styleguide states none.
- Neither the task passages nor the choices say which element takes the focus after a hint's „✕”; the existing rule „Focus does not fall to the page” applies, and the new rule adds nothing to it.

## Reach beyond the dispatch

- `.runs/task-cycles/samouczek/task.md:47-76` — the table of the eight hints (question 1), to name each number by its moment; lines of questions 7 and 2 around it came with the range. Headings and table rows of the file searched by pattern to find it.
- `foundations/decisions.md` D-272 (from line 5399, its binding part and start of *Verification*) and a search of D-311 and of "text over the scene" — whether a hint over the scene contradicts a decision. Headings only of D-18, D-265, D-302, D-387, D-311, D-482, D-285, D-280, to confirm the identifiers.
- `foundations/invariants.md` around `design-token-contrast` — the wording of the pairs the contrast rule restates.
- `src/browser/view/discovery-band.tsx` (whole), `src/browser/view/end-window.tsx:100-170`, a search of `src/browser` for the button's name — what "the row of buttons" is in the band and in the window.
- `guidelines/coding-browser-module.md:290-307` and the searches under "Other places" below.
- `tests/view/end-window-lines.test.mjs:428-438`, a test that names the styleguide — whether the change touches what it quotes (it does not).
- `.prettierignore`, `package.json` search — whether the guideline file is held to Prettier.

## Working copies

`.runs/executor-1/` held only the file of the commit message; the file and the directory were removed.

## Other places that state what changed

Searched with `git grep` over `src`, `tests`, `.claude`, `guidelines`, `AGENTS.md` and the foundation's invariants and part map: a health cell that is no button or opens nothing; `window-frame`; the content and order of the menu „Konto”; the disabled „Dodaj regułę z tym”; inside the styleguide also "three" cells or buttons and what the window of a rule lies over.

Changed, all inside my *Change* (`guidelines/styleguide-browser-view.md`): the row of `window-frame` and the contrast bullet; the health cell in „States of shared controls” and in „The body row of a map run” (cell bullets, explanation bullets, blow marker); the menu „Konto”; the sentence that the window of a rule lies on nothing but the list.

Named only, outside my *Change*:

- `src/browser/view/body-row-cells.tsx:163` — comment "The health cell, which is no button".
- `tests/view/body-row-explanation.test.mjs:5` and `:182` — "The health cell is no button and opens nothing".
- `tests/view/body-row.test.mjs:553` — quote of the former D-337 (error of the foundation check).
- `tests/view/shared-controls.test.mjs:896-899` — the same.
- `tests/view/body-row-cells.test.mjs:269-273` — comment and test name "three are buttons and health is none".
- `guidelines/coding-browser-module.md:294-302` — the boundary of the menu bar, `createMenuBar({ client, onLogout, props })`, with „Wyloguj” the item it reports; To do 4 brings a new call, so the slice that adds it should bring this passage along.
- `tests/view/menu-bar.test.mjs:256` and `:398`, `tests/view/account-screen.test.mjs:1176` and `:1220` — test names that give the content or order of the open menu without the new button.

## Unread material

none. The section „The screen Mapy” of the styleguide fell into a gap between two reads and was read only after the commit; it holds nothing the change alters.

## Searches not found or unclear

- A rule of the band of a discovery in the styleguide, which the plan's *Goal* speaks of: there is none.
