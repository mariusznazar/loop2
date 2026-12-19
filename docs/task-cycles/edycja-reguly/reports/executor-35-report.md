# Executor report — slice 35, task "edycja-reguly"

**Status:** done with concerns

## Files and commits

- `guidelines/styleguide-browser-view.md` — 84 lines added, 83 removed.
- Commit `bb4c75ea` — "docs: :memo: the styleguide joins the sections of the program editor and of the window of a rule into one of the editor and the editing … (slice 35, To do 16)".

## What the slice did

- The sections "Program editor" and "The window of a rule and of a rule group" became one section, "Program editor and the editing of a rule". It holds: a *Decision* line with the entries the editor makes true, without D-511 (D-288, D-516, D-517, D-289 to D-310 as they stand, D-350, D-363, D-93, D-124, D-57, D-171, D-173, D-482, D-486, D-491, D-501, D-507, D-270, D-279, D-39, D-40, D-42, D-43, D-44, D-45, D-47, D-274, D-396, D-499, D-500, D-510); one "Pliki:" line naming `rule-list.tsx`, `rule-row.tsx`, `rule-drag.ts`, `rule-editing.tsx`, `rule-panel.tsx`, `condition-field.tsx`, `rule-pick.tsx` and `program-panel.css`, with what to look for in them; and a list of 14 rules, each with a reason.
- The table of roles gained the rows `bracket` (background, text `text`) and `bracket-border` (other), each with D-40 · D-42 · D-288. D-511 left the `text-label` row and the *Decision* lines of "Each role in its meaning", "Contrast of every pair" and "A line at a text takes the colour of that text". D-288 took its place in those lines.
- "States of shared controls", default state: a shared control in a bracket takes its frame in `bracket-border` from the property `--place-control-border`, which the place sets, as `--pick-cell-fill` does for the pick on the screen Postać (row 6).
- The list of the editor section gives where „W nawias” of a list stands (Q3 / D-516): a small plain button named „Lista w nawias” for the screen reader, in the top line of the frame after the switch and its line; „Usuń nawias” at the right end; the line breaks in two where it is too narrow.
- `rule-window.tsx` was replaced by `rule-editing.tsx` and `rule-panel.tsx` in the "Pliki:" lines of "The screen Programy" and "The screen of a map run". The old editor section had no file line of its own; the new section names the new file.

### General rules changed (each place that stopped being true)

- Row `accent`: it now lists the frame of the editing and the small headings of its sections. Before, the row ended "poza tymi użyciami nie stoi nigdzie", and the editing no longer lies over the screen. D-288 added.
- Row `selected`: „w oknie reguły i oknie grupy …” now says what D-288 says: the open row of a condition, the line at the left of its pick, the chosen name of a group of a pick and the chosen cell.
- "Contrast of every pair":
  - the bullet on text roles adds `bracket`;
  - the bullet on `control-border` and `focus` adds `focus` on `bracket`, and `bracket-border` on `bracket`, `highlight` and `panel`, as the invariant `design-token-contrast` now holds them;
  - the bullet on blocks over the screen drops the windows of a rule and of a group and adds the lifted copy of a dragged rule (`program-panel.css` frames it in `accent`). The rows on `rule-winning` and `rule-running` under that copy, and `bracket` under the menu „⋯” of a row of a condition, are named as left to review.
- "States of shared controls":
  - the destructive buttons are now „Usuń regułę”, „Usuń z regułami”, „Usuń warunek” of the menu „⋯” and „Usuń nawias”; the text „pola „Warunek”” is gone;
  - the collapser in a group header: „przed uchwytem” is dropped, and a click outside it opens „edycję grupy”;
  - the switch of a setting is now „Objaśnienia” in the header of the program;
  - the switch of joined buttons now names the connective of a list of a condition (D-516);
  - the pick cell stands „w edycji reguły i grupy”, and its description comes from „Objaśnienia”;
  - the „✕” of a hint frame: the disabled state „poza zasięgiem, gdy okno reguły … zakrywa go” became "does not apply". `react-hint.tsx` takes nothing inside a stack out of reach, and no window lies over the stack any more.
- "Two layouts and one threshold between them": „Wiersz otwarty zostaje na `highlight`” is dropped. No row of the list stands open any more, and the `hover: none` block of `program-panel.css` keeps no open row.
- "Everything is done by touch, and every control holds the touch target":
  - *Good*: the arrows and the handle became the drag of the whole row, by mouse or by a held finger;
  - the bullet on arrows in the row, the header and the window became the drag of a row or header by mouse and by finger (D-288);
  - the bullet on rows: the rows and headers hold no move and no deletion, which stand in the editing; the reference to "Program editor" is dropped.
- "Main button, secondary action and tab":
  - *Bad* now names „Usuń regułę”;
  - „Gotowe” of the editing was added to the main buttons;
  - „+ dodaj grupę” became „+ grupa” (D-304);
  - the small button stands in the program column and the editor, together with the editing; the window is dropped;
  - "przycisk przełącznika tempa" became "przycisk przełącznika złączonych przycisków", in both layouts;
  - „wszystkie / którykolwiek” is no longer among the pills, in both layouts;
  - the square sign button no longer names the window;
  - the tabs: „otwarte okno reguły ich nie zastępuje” became „edycja reguły stoi w zakładce „Program” i ich nie zastępuje”;
  - D-288 and D-304 were added to *Decision*.
- "A line at a text takes the colour of that text":
  - the line under the open row of a condition became the line at the left of the pick of the open row of a condition and of the action (D-288);
  - the D-511 sentence on the bracket lines became: the frames of the editing, the condition and the bracket, with the dashed edge in `bracket-border`, set no text apart (D-288, D-40);
  - the reference to "Program editor" is dropped.
- "Focus does not fall to the page": the *Good* example of „✕” of the window became the focus after „Usuń regułę” (the row in its place, else the one before it, else the header of the group), as `focusAfterDeletion` in `rule-editing.tsx` does.
- "Section headings, group headings and cards":
  - „nagłówki sekcji wyboru w oknie reguły i oknie grupy” is dropped;
  - „sprawdzane od góry” became „sprawdzany od góry — …”, a note;
  - „Kiedy” and „Co robi” are named as small headings in `accent` (D-288), not headings of sections or groups;
  - D-288 and D-93 were added to *Decision*.
- "Hints of the tutorial": D-517 was added to *Decision*.

## Rules the slice takes away, by name (To do 18)

- The section **"Program editor"** and the section **"The window of a rule and of a rule group"** are taken away as sections; their place is the one section "Program editor and the editing of a rule".
- The rule of the old "Program editor" section on **the element of a row that takes the click itself (`rule-list-body`)**, with the cover `rule-list-gap`, is taken away. The drag of the whole row does not need it: the press lands on the `li` of the row (`rule-row.tsx`, `onPointerDown`), and a row holds no button. The element stays in the code only for the collapser of a group header, which the code comments give (`rule-row.tsx:80-89`, `program-panel.css:561-567`, `:1129-1141`).
- Removed rules of task 8 that do not come back (by the human's answer to „Przewodnik 7”, as To do 16 sorts them):
  - 3 „Linie warunku” (with the bracket line, D-511);
  - 7 „W układzie komputera „↑”, „↓” i „Usuń” wiersza reguły …”;
  - 9 „Miejsce okna w liście nie ma wysokości …”;
  - 10 „Okno nie ma zasłony ani `aria-modal` …”;
  - 11 „Okno ma tło `panel`, tekst w `text`, ramkę w `accent` …”;
  - 12 „Nagłówek w `text-strong` …” (of the window, with „Opisy” and „✕”);
  - 14 „Podpisy pól okna stoją w `text-label` …”;
  - 15 „W układzie telefonu na dole okna stoi pasek …”;
  - 16 „Przełącznik „wszystkie / którykolwiek” … dwie pigułki …” (its part on the column of connective words came back as a new list rule);
  - 18 „Nawias stoi wcięty, z linią po lewej w `text-label` …”;
  - 20 „Kontrolki wierszy warunku stoją w oknie w każdym układzie …”;
  - 23 „„✕” i Escape zamykają okno …”.
- Removed rules of task 8 that come back on the list of the editor section, each checked against the code:
  - 1 (three levels of brightness; time and „Wykonano” in the right column, in `text-label`);
  - 2 (number column);
  - 4 (status bar, without the open row);
  - 5 (group header, condition as one sentence);
  - 6 (indent, `divider` lines, spacing of groups);
  - 8 („tu wyląduje”);
  - 13 (the sentence of the copy at the bottom of the editing; the sentence of the group under its condition);
  - 17 (the open row and what it unfolds);
  - 19 („+ warunek” and „+ nawias”);
  - 21 (the actions of „W nawias”, the moves and the deletion);
  - 22 (the open row and the focus after an edit, now from the menu „⋯”);
  - 24 (no sample of the editing on the kitchen-sink page).
- Sentences taken out of general rules: the D-511 sentence of "A line at a text …", the bullet on the arrows of "Everything is done by touch …", „✕” out of reach under a window in "States of shared controls", and „Wiersz otwarty zostaje na `highlight`” in "Two layouts …".

## Checks run

| Command | Exit | Result |
|---|---|---|
| `python -B -c "import math,sys; print(math.ceil(sum(len(open(p, encoding='utf-8').read()) for p in sys.argv[1:]) / 2.5))" guidelines/styleguide-browser-view.md guidelines/testing.md guidelines/coding.md guidelines/coding-browser-module.md` | 0 | **126 596** (limit 127 000); the base measured 124 637 |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U 'D-511'` | 123 (xargs) | one line, `foundations/decisions.md` (the list of withdrawn numbers) — passes |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U 'rule-window'` | 123 (xargs) | no line — passes |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U 'dodaj\s+grupę\|sprawdzane\s+od\s+góry\|okn(o\|a\|ie)\s+reguły'` | 0 | no line of `guidelines/` — passes; lines elsewhere are listed under "Other places" |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U '„Opisy”'` | 0 | **fails outside my Change**: besides `foundations/decisions.md` it prints `src/browser/kitchen-sink/control-samples.tsx:333`, `src/browser/view/controls/react-switch.tsx:2`, `src/browser/view/program-panel-acts.ts:6` and `:26`, `src/browser/view/descriptions-setting.ts:4`, `tests/view/descriptions-game.test.mjs:110`. All were on the base too (`git grep -n "„Opisy”" HEAD` before the commit); none is in `guidelines/`, and the two styleguide lines are gone |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 5 errors, all in `tests/sim/condition-marks.test.mjs` (lines 46, 61, 62, 83, 95: quotations of D-300 and D-491); none in the styleguide or any file I changed. Per the handoff, a later slice's |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 128 info |

Not run: the full `npm test`, which the cycle holds back, per the handoff. Nothing but these checks covers the styleguide, which is prose: no test reads `guidelines/styleguide-browser-view.md` (`rg` over `tests/` found only comments that name it).

The size stayed under the ceiling, so I did not shorten any rule and set none aside as „DO TURY 1 ZADANIA 6/7”. No `executor-35-deferred-points.md` file was written.

## Own-work check

- Requirement most likely missed: "every place of the general rules that speaks of the window of a rule or of a rule group, of „Opisy”, of the arrows, the handle or the deletion in rows and headers, of the open row, of „+ dodaj grupę”, of „sprawdzane od góry” or of the switch as pills … says the truth".
- Check: `rg -n -o '.{0,50}(okn[aoiey]{1,2}\s+(reguły|grupy)|Opisy|strzałk\w*|„↑”|uchwyt\w*|otwart\w*\s+wiersz\w*|wiersz\w*\s+otwart\w*|pigułk\w*|D-511|rule-window|combiner-pill|Program editor|The window of a rule|rule-list-body|pola „Warunek”|sprawdzan\w*).{0,50}' guidelines/styleguide-browser-view.md` (exit 0).
- What it showed: the remaining hits are true today:
  - the open row in the `selected` row and in the new list;
  - the pill of the explain button and the chronicle filters;
  - the arrow in „← {imię}”;
  - „↑” „↓” of „Plan wyprawy”;
  - the handle of the bottom sheet of Siedziba;
  - „sprawdzany od góry — …”;
  - the new section's heading;
  - „sprawdzana/sprawdzany” in the phone-layout rules.

  No stale place was left.
- I checked every returned rule against the code, not against its old wording:
  - `rule-row.tsx`;
  - `program-panel.css` lines 320–1326;
  - `condition-field.tsx`, read whole;
  - the head comments of `condition-edits.ts`;
  - `rule-editing.tsx`, read whole;
  - `rule-panel.tsx` lines 1–80 and 530–595;
  - `rule-list.tsx` lines 1–60 and the matches for „+ grupa” and the phone sentence;
  - `react-hint.tsx` lines 1–40 and 125–144;
  - `control-samples.tsx` lines 855–924;
  - the `--place-control-border` and `--pick-cell-fill` uses in `styles.css`.

## Walk

None. The slice changes prose of the guidelines only and no behaviour a user sees.

## Reaches beyond the dispatch

- The current D-40 (`foundations/decisions.md:5166-5180`), D-42 (its sentence on the bracket) and the invariant `design-token-contrast` (`foundations/invariants.md:500`), to word the contrast bullets and the rows `bracket` and `bracket-border` as they now hold.
- The headings of D-93, D-122 to D-124, D-166, D-171, D-173, D-270, D-289 to D-310, D-350, D-363, D-370, D-486, D-491, D-501, D-507, D-508 and D-510, to check that each number I put in *Decision* exists and is not withdrawn.
- The code of the editor and the kitchen-sink listed under "Own-work check", to say the truth of the editor; the plan's *Read* names no code.

## Working copies

`.runs/executor-35/` held:
- the hit lists of the searches;
- the output of the two checks;
- the commit message file.

I removed it before returning. No remainder.

## Other places that state what changed

Search: the stale terms above, over every file git lists except `.the-way` (`git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U …`), and the old section names "Program editor", "The window of a rule", and `rule-list-body`.

I changed the places in my *Change*, all of them in the styleguide, as listed above.

Places outside my *Change*, named only:
- **„Opisy” still named as the switch**:
  - `src/browser/kitchen-sink/control-samples.tsx:333`;
  - `src/browser/view/controls/react-switch.tsx:2` („such as „Opisy” of the window of a rule”);
  - `src/browser/view/program-panel-acts.ts:6` and `:26`.

  These make the slice's „Opisy” check print lines. `src/browser/view/descriptions-setting.ts:4` (the key keeps the old name on purpose) and `tests/view/descriptions-game.test.mjs:110` (asserts the old name is absent) are deliberate, but the check as written still prints them.
- **Product text that is no longer true**: `src/browser/kitchen-sink/hint-samples.tsx:70`, the kitchen-sink's reason for the disabled state of the hint frame. It still says „„✕” jest poza zasięgiem, gdy okno reguły albo grupy reguł zakrywa go w całości … (D-482)”, which the styleguide's "States of shared controls" no longer says.
- **Code comment**: `src/browser/view/rule-editing.tsx:170` says the focus falls to „+ dodaj grupę”. The code finds `:scope > .rule-list-actions button`, which is „+ grupa”.
- **Comments that still name the old styleguide sections or the window of a rule**:
  - `src/browser/program-panel.css:231` ("Program editor"), `:696` ("The window of a rule and of a rule group" and "Program editor") and `:937`;
  - `src/browser/programs-screen.css:98`;
  - `src/browser/run-screen.css:86` and `:2413`;
  - `src/browser/styles.css:1030` and `:2052`;
  - `src/browser/sim/data/actions.ts:32`;
  - `src/browser/sim/data/conditions.ts:8`;
  - `src/browser/view/condition-field.tsx:2`;
  - `src/browser/view/controls/react-hint.tsx:59`;
  - `tests/view/descriptions-game.test.mjs:91`.
- **Tests that name „+ dodaj grupę” or „sprawdzane od góry” to assert they are absent** (deliberate, no change): `tests/view/program-panel.test.mjs:729`, `tests/view/rule-editor.test.mjs:735`, `:740`, and the lines on „sprawdzane od góry” in the same file.
- **`foundations/decisions.md:14632`**: D-482 *Rationale*, on rows under the window of a rule. This is a record of a *Rationale*, which stays, and it belongs to task 6.

Repeated code: none; the slice changed prose.

## Choices and adaptations

- **Rule 17 (the open row): I wrote what the code does, not what To do 16 says.** To do 16 asks for the rule "teraz pod wierszem w ramce, bez cofania o kolumnę słów". The code of the computer layout places what the open row unfolds from the column of the mark, so it does not go back over the column of the words (`program-panel.css:1063-1066`, `grid-column: 2 / -1`). The phone layout does go back, over the column of the words and over each bracket, to the frame of the whole condition (`program-panel.css:1148-1151`, `:1257-1311`, `grid-column: 1 / -1` and negative margins).
  - The rule I wrote says both.
  - Rejected: writing „bez cofania” for every layout, which would be false for the phone layout.
  - Cost if wrong: if the phone layout is meant not to go back, the code of the phone layout is what is wrong, and the styleguide line changes with it.
- **The `rule-list-body` rule is dropped, although the element stays in code**, because the drag does not need it (see the section on rules taken away).
  - Rejected: keeping it for the collapser's touch reason, which the Goal does not allow.
  - Cost if wrong: one rule to restore. The code comments still carry the reason.
- **Reasons that the old rules lacked were written from the decisions and the code**: rules 4, 19 and 21, and the new rules on the connective column and on „W nawias” of a list.
  - Rule 4: D-308.
  - Rule 19: D-491.
  - Rule 21: the head comment of `condition-edits.ts`, "the one form the program check gives back unchanged".
  - The connective column: the CSS comment, "every part of one list starts at one place".
  - „W nawias” of a list: D-516's *Rationale*.
- **I added `bracket` and `bracket-border` to two bullets of "Contrast of every pair"**, which were not false but incomplete, so that the rule lists the pairs the invariant now holds.
- **I added „Gotowe” to the main buttons of "Main button …" and the small headings to the row `accent`.** The row `accent` ended "poza tymi użyciami nie stoi nigdzie", which became false once the editing stopped lying over the screen.
- **New section heading: "Program editor and the editing of a rule".** Its rules cover the editing of a group too, where it differs.

## Concerns

1. The slice's check on „Opisy” prints lines in six code and test files outside my *Change*, all present on the base. Four are stale comments and two are deliberate.
2. `foundation_check.py` reports 5 errors in `tests/sim/condition-marks.test.mjs`, a file I did not change.
3. To do 16's „bez cofania o kolumnę słów” disagrees with the phone layout of the code. I followed the code; see Choices.
4. The kitchen-sink's product text at `src/browser/kitchen-sink/hint-samples.tsx:70` still says the „✕” of a hint goes out of reach under a window of a rule, which no longer happens.

## Unread material

- `.runs/task-cycles/edycja-reguly/task-frozen.md`: I read the ranges the *Read* names (100–189, which covers 105, 108–119, 125–142 and 157–188, and 295–352, which covers 299–306 and 350).
- D-288 (`foundations/decisions.md:10582-10645`), D-516 (`:10907-10923`), D-517 (`:10924-10938`) and the row of D-511 in the withdrawn list (`:14681`): read whole.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md` and `.the-way/product-guidelines/styleguide/SKILL.md`: read whole.
- `.runs/task-cycles/edycja-reguly/removed-styleguide-rules.md`: read whole.
- `guidelines/styleguide-browser-view.md`: read whole.
- The styleguide skill sends its steps on to `recognize.md`, `starting_rules.md`, `audit.md`, `settle.md`, `task_document.md`, `hand_back.md`, `product-guidelines/template.md` and `product-guidelines/styleguide/template.md`. I did not read them: they lead the refinement of a styleguide task with the human, and the meanings here were already settled in the task. This slice's work is the cycle author's writing of the file, whose shape the styleguide's own rule "Sections of screens" gives.
- `git show 8a38c9fc:guidelines/styleguide-browser-view.md`: not read, since the record copy of the removed rules carries their full wording.

## Searches not found or unclear

- `.the-way/product-guidelines/styleguide/SKILL.md` is the skill for the refinement of a styleguide task. It has no step for the cycle's author editing an existing styleguide inside a slice. It says the cycle's author writes the file from `product-guidelines/styleguide/template.md`, which the handoff does not name. I followed the file's own rule "Sections of screens" for the shape and did not read the template.
- The Goal's item "the bad example of „Usuń warunek” and „Usuń nawias” of the field „Warunek”": no rule has such a *Bad*. The closest are the sentence in "States of shared controls" („„Usuń warunek” i „Usuń nawias” pola „Warunek””) and the *Bad* „„Usuń warunek” jako zwykły przycisk” of the removed window section. I changed the first and removed the second with its section.
