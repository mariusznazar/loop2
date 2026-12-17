# Slice 10 report

**Status:** done with concerns (concerns: one broad judgment of "stated elsewhere" the reviewer should test; the 70 errors of `foundation_check.py` that are not in the styleguide; comments in code that cite the dropped text).

**Commit:** `8a38c9fc` (one file, `guidelines/styleguide-browser-view.md`: 97 lines added, 499 removed; file now 256 073 bytes).

## What was made

- "Program editor", "The window of a rule and of a rule group", "Hints of the tutorial": each stays under its present heading as one general rule with the fields of a rule (*Good* and *Bad* each one line), now placed right after "A screen is entered by a change of its address" and before "The screen Siedziba". The description (what is seen, what it is built from) is gone; what stays is a list of rules with their reasons. *Decision* of the editor adds D-510 and D-511; of the window adds D-507 and D-511.
- New section "The screen Programy" right after "The screen Mapy", in the short form (Decision, Invariant `none`, Good, Bad, line of files, and the statement that the screen has no rule of its own). Its line of files names the files of the program editor and of the window of a rule with what to look for in them, and the hint frame.
- "The screen Wiedza" now stands right after "The screen Programy", in the short form; "The list of accounts" is in the short form and is still the last section under `## Rules` (before `## Examples`).
- Order of `###` headings checked with `rg -n '^### '`: Program editor 1442, The window of a rule and of a rule group 1461, Hints of the tutorial 1487, The screen Siedziba 1509, Postać 1544, Mapy 1580, Programy 1625, Wiedza 1636, then the sections of the run screen (not this slice), The list of accounts 2228, `## Examples`.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 70 errors; none names `guidelines/styleguide-browser-view.md` (0 hits for the file in the output, saved at `.runs/executor-10/check.txt`). All 70 are "the quotation stands in no binding sentence of D-39 / D-40 / D-44" in `tests/view/*.test.mjs` — the `decision:` lines that a later slice moves; they come from the decisions stage, not from this slice (I did not rerun the check on the base commit; the file I changed is not a place such an error can come from).
- `rg -n '^### ' guidelines/styleguide-browser-view.md` — the order asked by the slice holds (see above).
- Not run: `npm test` and every full gate (held back by the launch message).

## Own-work check

Requirement most likely not met: "a rule another general rule or a decision states does not move into it". Check: for every dropped statement I looked it up in the decisions of the index (`.runs/executor-10/index.md`, built with `decision_index.py --decision` for D-57, D-93, D-165…D-514 named by the sections) and in the general rules by grep. Result below; the judgment stays a judgment, so the reviewer should test the list.

## Rules dropped because another place states them

Program editor:
- decimal comma of a fraction in a rule's sentence — D-57.
- where the signs of state stand (copy of a map run only), the colours of the bar (green, amber, dark) and the open row on `highlight` instead of the state background — D-308, with the roles `positive` and `warning` of the bar in D-510.
- "(" at the first condition of a bracket and ")" after the last, indent by bracket, indent stops from the fifth list — D-288 (third paragraph).
- the collapser of a group (position, only it folds, the cell of 48 × 48 px) — D-500 and the rule Everything is done by touch, and every control holds the touch target.
- the phone layout holds in a row only text, in a header only the collapser and text — D-288 (fourth paragraph).
- the handle stays in both layouts and dragging is for the mouse; the arrows are shared buttons that hold the touch target — the rule Everything is done by touch.
- the line of the drop at a text takes its colour — the rule A line at a text takes the colour of that text (only the role `text-strong` of the words "tu wyląduje" stays).
- the window, its fields and the choice cells: moved to the window rule where they belong, not dropped.
- the closing sentence "Przegląd zmiany edytora czyta role każdej jego części wobec tej reguły." — removed outright; it is only the template's review line (see below).

Window of a rule and of a rule group:
- where the window stands (under the row, under the header of a folded group), that rows above and below stay tapped, that the window belongs to the area of the program, closes at the question of D-173 and is not seen while the end-of-run window stands — D-288, D-350, D-311.
- what "Opisy" does (one setting for both windows, on by default, remembered, description under each cell) — D-486, D-501, and the look of the switch in the rule States of shared controls.
- the text of the sentence "Zmiana zeruje passę tego przejścia." — D-302 (its place and role stay).
- "Pole jest listą" and the structure of the list (switch over two or more parts, "+ warunek" and "+ nawias" under the list, a list in a list indented with a line, indent up to the fourth list) — D-288, D-491.
- that "Usuń nawias" of a bracket holding the whole condition takes off only the parentheses — D-288 (first part of the sentence only; the last clause "button stays destructive" is D-507).
- that the rows of a condition are in the window in every layout, under other names than the rule — D-288 (the names themselves stay).
- the list of the files of the window (`rule-panel.tsx`, `rule-window.tsx`, `condition-field.tsx`, `program-panel.css`) — moved to the line of files of "The screen Programy".
- hint 7 in the window — moved to "Hints of the tutorial" (one place); D-482 states only that the hint stands in that window.
- the layout of the phone is checked by an agent in a browser, not by a test — the rules Two layouts and one threshold between them and A change is checked in both layouts.

Hints of the tutorial:
- the look of the frame (background `panel`, frame `accent` of `--frame-width`, text `text`, no shadow, the "✕" as a shared button without frame at the right end of the first line, tall as a button and at least as wide as tall) — D-40, D-499 and the rule States of shared controls (paragraph of `react-hint.tsx`), and the rule Main button, secondary action and tab for the size of "✕".
- that the frame covers a part of the screen, moves nothing, and that what it lies over is out of the reach of the keyboard and mouse while "✕" stays in reach — D-482.
- the paragraph of the phone layout (nothing scrolls sideways, no text crosses the frame, the frame fits the width, "✕" holds the touch target) — the rules Nothing scrolls to the side in the phone layout…, Everything is done by touch… and A change is checked in both layouts.
- the closing sentence of review, as for the editor.

The screen Wiedza:
- heading "Wiedza" in `text-strong`, the two areas as cards with a section heading and a counter in `text-secondary`, group headings, "od poziomu {n}" in `text-strong` — the rule Section headings, group headings and cards and D-40.
- areas side by side / one under the other in the phone layout — D-282, D-396, the rule Two layouts and one threshold between them.
- the things in order of discovery with the newest last, a group without things not standing, the counters and their declension, no level, no buying, trees folded at each entering, the click on the whole row — D-416, D-199, D-200.
- the icon drawn as a mask in the colour of the name — D-43.
- the collapser's states and `aria-expanded` — the rule States of shared controls (it names the trees of Wiedza); the target of touch of the row — D-500, D-396 and the rule Everything is done by touch….
- the fit at 360 px and the check by an agent — the rules Nothing scrolls to the side… and A change is checked in both layouts.
- "Ekran nie wnosi nowej roli, wartości tokenu ani znaczenia roli." — removed outright; it was a statement of what the screen does not add, which the rules Each role in its meaning and Every value with its source already forbid.

The list of accounts:
- the fields of a row, their order and sorting by address, the four buttons, "Zablokuj" destructive and absent at an owner, the sentence of the confirmation — D-411, D-507, D-44; the plain buttons in `text` and disabled in `text-disabled` while waiting — D-44 (the whole bullet dropped).

## Rules removed outright

None removed for the size of the file and none that concerns a thing the rebuild of tasks 4-7 does not change. So **Rules for the project's notes:** none. (Rules that sat in the run-screen parts are Slice 11 and 12's.)

## Reasons I wrote where the old text gave none

- Program editor, header of a group: "Powód: nagłówek ma być widać wyraźnie inaczej niż wiersz" — the old text said only that the header stands "wyraźnie inaczej niż wiersz reguły"; I gave that as the reason, no other found.
- Program editor, row of a rule, the reason in `warning`: no reason written (the old text gave none; the rule stays without "Powód").
- Window: "Powód: oba zdania są wyjaśnieniem (D-40)" — the old text gave it for the sentence of the group alone; I extended it to the sentence of the copy (D-302), whose sentence is an explanation in the same sense. Guess, not found in a source.
- Window, first bullet: "Powód: wiersze pod oknem mają być poza zasięgiem klawiatury i myszy (D-288)" — the old text gives the means (`inert`, `min-height`), D-288 gives the purpose.
- Accounts: "Powód: na adres patrzy się najpierw, a gra zablokowanego konta się nie wykona" — old text, kept as the reason of the roles.
- Rules without a reason because none was found: the arrows of the row at the right end of the first line (Program editor); the heading of the window "Grupa {n}…" format and the empty-name case; "+ warunek" adds "Zawsze" and the new row opens with focus; the edge behaviours of "W nawias", arrows and "Usuń warunek".

## Programy: no rule of its own

"The screen Programy" lists none, and says so in one sentence. The Programy screen had no section before; what it has is in D-166, D-180 and the three general rules of the shared parts. If the reviewer wants a rule there, the candidates (not stated by a decision) are the two layout facts of the stylesheet comments — I found no source for a reason, so I did not write them.

## Other places that state what changed

Searched: the names of the three rules and the screens ("Program editor", "The window of a rule and of a rule group", "Hints of the tutorial", "The screen Wiedza", "The list of accounts") together with "styleguide", over `git ls-files` outside `.the-way`, and the phrase "reguła …" in the styleguide itself. The names are unchanged, so no reference breaks. Places that cite text this slice dropped (outside my *Change*, named only):
- `src/browser/knowledge-screen.css:9` (title in `text-strong`, areas side by side, counters, icons as masks) and `:86` (name in `text`, description always) — cite "The screen Wiedza"; the first is now stated by the rule Section headings, group headings and cards and by D-282/D-43; the second I kept in the rule (name in `text`, description in `text-secondary`).
- `src/browser/accounts-screen.css:9` (title 24 px without a belt) — now stated by the rule Section headings, group headings and cards.
- `src/browser/program-panel.css:94`, `:241`, `:579`, `:601`, `:740` — cite the editor and the window; the facts they name (place without height, the bar, the field "Warunek" as list) are in D-288/D-491 and in the kept rules.
- `guidelines/styleguide-browser-view.md` (other rules): the rule Everything is done by touch… (row opens by tap, `reguła Program editor`) and A line at a text… (state bar, bracket lines) still point to "Program editor", where the elements of the row and the state bar stay; the rule States of shared controls still holds the paragraph of `react-hint.tsx`, which my Hints rule points to instead of repeating.
- The line of files of the run screen (Slice 11/12) must name the editor, window and hint files for that screen as the Programy line does; the Programy line already names them.

No code repeated (no code taken over).

## Reach beyond the dispatch

- Read ranges: the handoff gives line numbers of the plan; I used the headings (lines moved). I read `styleguide-browser-view.md` at 480-640, 940-1000, 1090-1230, 1359-1401 and the sections of the screens, and searched the rest of 1-1401 by words (editor, window of a rule, hint, Programy) instead of reading it whole.
- `foundations/decisions.md`: D-166, D-421, D-282, D-43, D-180 (to place Programy and the editor), D-280 whole as named; the index file for the rest.
- Files read for the line of files: the first lines of 20 files under `src/browser/` and `src/browser/view/` (names only).

## Unread material

- `guidelines/testing.md` and `guidelines/coding.md`: not read (the change touches no test and no code; the Read names them for a change of tests).
- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-34` and `:60-61`: read, together with the rest of the file (it was read whole by mistake of range).
- `guidelines/styleguide-browser-view.md:1-1401`: read in part, as above.
- `.the-way/product-guidelines/styleguide/template.md:151-177`: read.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read whole.

## Searches not found or unclear

- none that remained unfound. Unclear: whether "The screen Programy" may state that it has no rule of its own — the template says "a short list of the rules … that no decision and no general rule states" and does not say what an empty list looks like; I wrote one sentence naming where the rules stand.

## Choices

- Good/Bad of "The window…" and "Hints…" shortened but kept as one line each; the editor's too. Cost if wrong: an example a reviewer wants back is one line to restore.
- Window rule keeps the long edge behaviours of the condition rows (three bullets), because no decision states them (D-288 states only the main operations). Cost if wrong: size; they can go to a decision later.
- Hint 7's second place moved from the window rule into the hint rule (one place). Cost if wrong: a reader of the window rule must follow the cross-reference.
- Working copies: none made besides `.runs/executor-10/` (index.md, check.txt, three fragments of the new text: `shared.md`, `screens.md`, `accounts.md`), inside the ignored `.runs/` of the worktree; left in place for the reviewer, removal needs no command: `.runs\executor-10\` .
- A bare `git stash` ran by mistake once in the worktree; I applied the entry by its SHA and dropped it at once (stash list is empty, work tree equals the commit). No other session's entry was touched (the list was empty before and after).

## Walkthrough

The change alters no behaviour a user sees: it edits a guideline file, no code and no screen.
