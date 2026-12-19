# Executor 18 report — slice 18, task "edycja-reguly"

**Status:** done with concerns (concerns are listed below; none blocks the slice)

## Commit

- `e2f929ae` — test: read the editing of a rule and of a group as standing in place of the list of rules ...

## Files changed

- `tests/view/program-panel.test.mjs` — +226 / -314 by `git diff --stat` of the working tree before the commit; 546 lines touched in the commit.
- `tests/view/rule-editing-place.test.mjs` — new, 477 lines, 11 cases.

## Checks (command, exit code)

- `npm test -- tests/view/program-panel.test.mjs` — exit 1, 62 tests, 54 pass, 8 fail. Every failure is a case of the editing in place of the list (first failing assertion of each: `in place of the list: expected null, got <div class="rule-list">`, or, in the three fold/opening cases, the focus/row that stands only with the list beside the editing). The base ran with 8 failures too (`reports/executor-18-evidence/base-program-panel.txt`), but the 8 of the base were the old-pick and old-window cases (slices 12 and 16), all rewritten; the 8 now are others, all of the editing in place.
- `npm test -- tests/view/rule-editing-place.test.mjs` — exit 1, 11 tests, 0 pass, 11 fail, each at the first assertion that says the list is gone or the row is scrolled into sight.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1 for files of later slices (`program-editor.test.mjs`, `repair-pick.test.mjs`, `rule-editor.test.mjs`); **0 lines name `tests/view/program-panel.test.mjs` or `tests/view/rule-editing-place.test.mjs`** (grep count 0).
- `npx prettier --check tests/view/program-panel.test.mjs tests/view/rule-editing-place.test.mjs` — exit 0.
- `npx eslint tests/view/program-panel.test.mjs tests/view/rule-editing-place.test.mjs` — exit 0 (extra; run before the last comment edit and the quote edits, the files were prettier-clean after).

## Proof the tests can pass (exploratory edit, reverted)

To see that the cases are satisfiable and fail only for the placement, I made a throw-away edit of `src/browser/view/program-panel.tsx`, `program-head.tsx` and `open-rule.ts` (draw only the editing while one stands, hide the copy's bar, `scrollIntoView` the row or header on close), ran both files, and reverted it with `git checkout -- src` before committing. Result: `rule-editing-place.test.mjs` 11 of 11 pass (one case had a bug of mine, `deepEqual` on elements, found there and fixed), `program-panel.test.mjs` 62 of 62 pass. Output kept in `reports/executor-18-evidence/hack-place2.txt` and `hack-pp.txt`. The edit is not in the commit (`git status` clean after).

## What the slice's Goal asks, case by case

In `tests/view/rule-editing-place.test.mjs`:
- click with no movement on a row's text, number, empty strip (the bare row), and on a header's name and bare header, puts the editing in place of the list (no `.rule-list`, no row, no header), on both screens; the collapser folds and opens nothing.
- while editing stands, no row of another rule stands; another rule opens after „Gotowe” or „← Program”.
- Programy: the sentence „Zmiany tutaj nie dotykają przejścia na mapie Las.” and „Plan wyprawy: pusty” stand over the editing in the order note, plan, editing, and again over the list after „Gotowe”.
- the bar „Niezapisane zmiany.” with its three buttons, the line over the list („od góry”) and the „zwiń wszystkie” button go and come back with the list; the list of programs reads „Program — niezapisane zmiany” after a change made in the editing (group name).
- Programy: another program shown closes the editing, and it is not carried back.
- list back with groups folded as at opening, row or header of the folded group scrolled (`scrollIntoView`) and focused, on both screens.
- „Teraz”/„Potem” (`panel.scrollToRule`) scrolls nothing while the editing stands and leaves it open (control: scrolls with the list standing).
- the question closes the editing, the list stands, the editing stays closed once the question goes.

In `tests/view/program-panel.test.mjs`:
- rewritten: the loop opening from a row and from a header (focus on „← Program”, no „✕”, „← Program” and Escape give the list and the focus back, both screens); the fold case (D-350, now through a second panel on the one memory of folding, since the list is not drawn under the editing); the three closing ways under a folded group's header (loop replacing the „✕”/Escape pair); „+ reguła” (editing in place with the pick of its condition open, crumb „Grupa 1 „Program” › Reguła 1.2”); „the open rule stays through minutes and goes with another program shown” (now with the list checks); the 16× number case (through the row of the condition and its pick, `input[type="number"]`); the offer-of-Programy case (through the pick of the action and the group „Zbieranie”); the fold-and-unfold case and the „zwiń wszystkie” case (other screen's list, editing, open pick and focus unchanged); the focus-at-opening case (focus on „← Program” each time, no other rule in sight).
- deleted: „Enter in the number field is consumed, so the press cannot reach the cell the focus moves to” — it reads the old pick moving the focus to the next field; D-306 now says a pick moves to no other field and Enter confirms the number, which `tests/view/rule-pick-view.test.mjs` (case „Enter or leaving the field confirms the number, …”) holds. Deleted: „a rule moved across a group border by „↓” and by its handle keeps the panel open under its new row” — it reads a window under a row, and D-288/D-297 give rows no arrow and no moving while an editing stands (no row is drawn).
- the cause of both changes lies in the requirement (D-306 as now written, D-288, D-297), per `guidelines/testing.md` „Changing an existing test”.
- quotes of three `decision:` lines already in the file brought to the foundation's present wording (D-93 twice: „the line „sprawdzany od góry — wygrywa …”” in place of „heading „sprawdzane od góry””; D-274 once: with „Gotowe” in the list of main buttons), since the file is one I change and the check must list no failure in it.

## Own-work check

- Requirement most likely not met: the phone layout ("in both layouts") and the hints of D-517 are in the task's To do 1, and the Goal names screens, not layouts or hints; the panel-level tests cannot show a layout (one DOM for both), so the phone layout and the tab of the phone are not covered here. Check run: searched `tests/view/run-screen-phone*.test.mjs` names for the editing in place — none of them is in this slice's *Change*, so I did not touch them. Not a miss of this slice; it is named here for the plan.
- The second most likely: tests passing for a wrong reason. Check: the exploratory edit above (all 73 cases pass with the placement and fail without it, each at the placement assertion, shown by the base run output).
- Mutation in the head: a wrong class for the fold button, or a list not drawn back, is caught by the fold cases; an editing that unfolds its folded group by itself is caught by the case with group 2 folded (`rowOf(3)` stays null); a „Teraz” click that scrolls is caught by the scroll counter; a bar left standing is caught by the three buttons' absence.

## Walk

None (the handoff says the slice has none; no running product behaviour changes in this slice).

## Other places that state what changed

- Searched the repository (not `.the-way`), by phrase with any white space, for the names of the deleted cases and of the old window cases: `Enter in the number field is consumed`, `moved across a group border by`, `opens from a row and from a header under it`, `under a folded group's header gives`, `keeps its panel under that group`. Found only the changed file itself (now rewritten). Found two generic mentions of the file name `tests/view/program-panel.test.mjs` in `tests/view/hints-program-panel.test.mjs:2` and `tests/view/program-editor.test.mjs:3`, which state no case; unchanged.
- Other tests of the old window under its row stand in `tests/view/program-editor.test.mjs`, `tests/view/rule-editor.test.mjs`, `tests/view/rule-editing.test.mjs` (opening/closing cases that hold the editing under the row today) and `tests/view/repair-pick.test.mjs`; none is in this slice's *Change*; named for the orchestrator, to be read in the slices that own them. The foundation check lists D-288/D-290/D-93/D-297 quotes failing in `program-editor.test.mjs` (lines 2274, 2310, 2311, 2352, 2384), `repair-pick.test.mjs` (65, 129) and `rule-editor.test.mjs` (178, 283): later slices'.
- Code taken over: none (the new file keeps its own small `wiredPanel`, `questionReading` and `recordScrolls`, as `rule-editing.test.mjs` and `run-screen.test.mjs` keep theirs; no helper module exists in the *Change* for them to merge into, and creating one is outside it). Drifted repeat: `wiredPanel` of the new file differs from that of `rule-editing.test.mjs` only in having no `editProgram` effect (Programy edits are not made in the file) — named, not merged.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` (the method names it, the handoff names it: read).
- `foundations/decisions.md`: D-306 (11122-11140), D-296 (10743), D-311 (11929-11939), D-166 (9448), D-173, D-93 (9171), D-274 (5566) — to quote exact sentences and to see why the checker rejected three lines; read by their ranges, each entry's binding paragraphs whole.
- `src/browser/view/program-panel.tsx`, `program-head.tsx`, `rule-list.tsx` (partly), `rule-editing.tsx`, `open-rule.ts`, `tests/view/rule-editing.test.mjs`, `rule-pick-view.test.mjs`, `run-screen.test.mjs` (parts) — to learn the classes and the test conventions the cases read; for the exploratory edit also the first three files, changed and reverted.
- `guidelines/coding.md` was read whole; `guidelines/testing.md` read whole.

## Choices (with the way rejected and the cost if wrong)

1. **The editing is `.rule-panel` and the list is `.rule-list`** (the classes that stand today), the bar of the copy and the line over the list are found by their text. Rejected: new class names, which would bind slice 21 to names this slice invents. If slice 21 renames `.rule-panel` or `.rule-list`, these cases fail at their first line and are cheap to point at the new names.
2. **Scroll to sight is read as a `scrollIntoView` call on the row or the header**, the only trace of a scroll jsdom gives. Rejected: asserting only the focus (a real browser scrolls to a focused element, but jsdom shows none, so the Goal's „scrolled so that … in sight” would go untested). Cost if wrong: if slice 21 relies on `focus()` to scroll, it must add the `scrollIntoView` call too, one line.
3. **The deleted „Enter is consumed” case** — see above; the way rejected was to rewrite it to „Enter confirms the number and moves nowhere”, which `rule-pick-view.test.mjs` already holds.
4. **The folds during the editing are made through a second panel on the same `createFolding` memory** (the page's memory both screens share), because no fold button stands while the list is not drawn. Rejected: calling `folding.set` with the key of the program, which would tie the case to the internal key „1”/„copy”.
5. **The line over the list is found by its text „od góry”** and not by `.rule-list-heading`, since the line becomes the sentence „sprawdzany od góry — …” in the list slices (D-93) and may lose its class.

## Unread material

- `guidelines/styleguide-browser-view.md` (1745 lines): not read whole; I read none of it, since the slice changes tests only and I took the rules of the styleguide that bear on tests to be in `guidelines/testing.md`. Gap to name: the handoff's *Read* lists it whole.
- `.runs/task-cycles/edycja-reguly/task-frozen.md`: read the ranges named (31-44, 143-148, 271, 280-283, 346) plus nothing beyond them; the lines I used of the passages around them were part of the same blocks.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read (the slice has no walk and alters no screen).
- Foundation entries named in the handoff: D-288, D-124, D-350, D-336, D-171 read whole; D-516 not read, D-517 read in its binding paragraph only (the hints are not in this Goal).

## Searches not found or unclear

- The legend of the colours of the rules (D-486) and the sentence „Przytrzymaj regułę, żeby ją przenieść.” (To do 10) are in no code yet; no selector or text to test their coming back with the list. The cases assert the second one's absence while the editing stands (`shows(..., "Przytrzymaj regułę")` false) and nothing of the legend. A later slice that draws them has to add the „comes back” half.
- The handoff says „the cases of the window under its row in this file read the editing in place of the list” — done; but it says nothing of what the hints (D-517, To do 1) do at the panel level in this file; I did not test them (not in the Goal's list; `hints-program-panel.test.mjs` is the file for it).
- „on both screens, in both layouts”: the layouts are not testable at the panel level; the plan should have a case in a file of the run screen for the phone tab, not found in this slice's *Change*.
- „Fokus at opening on „← Program” for the editing of a group, which the Goal names for the cases at 325, 429 and 465, was read from `tests/view/rule-editing.test.mjs:662` (it holds the same for a group); the Goal speaks of a rule only.

## Concerns

- The 8 failing cases of `program-panel.test.mjs` are all of the editing in place; none fails for the old pick or the old window any more. Two of them (the fold-and-unfold case and the „zwiń wszystkie” case) fail today on „the focus stays”, because today the editing is mounted anew under the folded header; that is the placement as well, but the message does not say „list”. With slice 21 they pass (shown by the exploratory edit).
- The file now holds 62 cases against 63 before (two deleted, one loop of two ✕/Escape cases replaced by a loop of three closing ways, two cases split from one fold case, one case added); do not compare by count.

## Working copies

- `.runs/executor-18/` held my scripts (`part1.js`–`part3.js`, the patch script was inline) and the output of the runs; all removed (the directory removed). Kept in `.runs/task-cycles/edycja-reguly/reports/executor-18-evidence/`: `base-program-panel.txt` (base run of the file, 8 failures), `final-pp.txt` and `final-place.txt` (the final runs, with exit codes), `hack-pp.txt` and `hack-place2.txt` (the runs with the reverted exploratory edit). No worktree or clone was made.
