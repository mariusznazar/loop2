# Plan — loop2: warunki i łączniki reguł — warunek reguły i grupy z kilku warunków połączonych AND i OR, z nawiasami, warunek „mam co najmniej N sztuk” i czytelniejszy edytor programu

- Task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`
- Spec: none
- Base: 2db16d16

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| (new) — How does a program rule join several conditions? — the projected entry whole, with the settlement of the lists with one connective and the bracket as a list in a list, the part of D-23's sentence „Conditions are chosen from a closed list, never written as expressions” with its *Verification*, *Rationale* and *Rejected*, its *Rejected* saying how a tree built from the closed list differs from an expression written as text (To do 9); *Relations* derives from D-23; its *Verification* names the invariants `program-rule-pick` and `program-closed-lists` | decision (new) | projected entry „How does a program rule join several conditions?”; *Settlements to record*, row 1 | Slices 4, 5, 6, 8 and 9; Slice 6 cites it in tests |
| D-23 — the part of its sentence that moved to the new entry leaves it, with what of its *Verification*, *Rationale* and *Rejected* went with it; the sentence of its *Rationale* „A rule group gives what a flat list cannot — two conditions joined, since the condition of a rule is single” rewritten; „rule groups stand one level deep” stays | decision change | To do 9; *Decisions in play*, D-23 | Slice 6 writes it with the test that quotes it |
| D-376 — the projected change whole (the paragraph of „mam co najmniej N sztuk”), the exception added to the first sentence and the test „from the number up” added to *Verification* in the cycle's words, and the numbers of „Mam co najmniej”: 1 to 50 by 1, 1 at first | decision change, marked `the cycle's` for the added words | projected change of D-376; question 13; *Settlements to record*, row 6 | Slices 2 and 3 |
| D-121 — the event that brings „Wytwórz” brings the condition „Mam co najmniej” too | decision change | *Settlements to record*, row 8 | Slice 2 |
| D-290 — „Mam co najmniej” in the section of „Zapas”, right after it | decision change | *Settlements to record*, row 9 | Slice 2 |
| D-126 — the simulation passes over a program rule of which any part of the condition, or the target of that part, lies outside the repertoire | decision change | *Settlements to record*, row 10 | Slices 4 and 5 |
| D-127 — the same for a rule group, with every program rule it holds | decision change | *Settlements to record*, row 11 | Slices 4 and 5 |
| D-289 — „Mam co najmniej” with no target to point at stands greyed with „nie znasz jeszcze celu” | decision change | *Settlements to record*, row 13 | Slice 3 |
| D-423 — a new „Mam co najmniej” starts with Patyk where the character knows it, else with the first item it knows in the order of the data, its targets the items of the backpack the character knows | decision change | *Settlements to record*, row 7 | Slice 3 |
| D-306 — each condition of the field „Warunek” opens the pick condition, number, target, and after the target of a condition the window goes on to the action | decision change | *Settlements to record*, row 3 | Slices 8 and 9 |
| D-288 — the field „Warunek” of the window of a rule and of a group as a list (switch „wszystkie / którykolwiek”, rows, „+ warunek”, „+ nawias”, a list in a list indented with a line at its left), and the row of a rule and the header of a group showing a joined condition in lines, the connective's word at the start of a line, a bracket indented and in parentheses, the action under the conditions, the chronicle giving the same sentence in one string | decision change | *Settlements to record*, rows 2 and 4 | Slices 8, 9, 10 and 12 |
| D-288 — the player takes a row or the whole condition into a bracket and moves a row within its list without picking again; these controls of the rows of a condition, and the deletion of a row and of a bracket, stand in the window in every layout; the sentence on the computer layout („In the computer layout „↑”, „↓” and „Usuń” of a rule stand in its row …, and the window holds none of them.”) speaks of the arrows and the deletion of the rule and of the group themselves | decision change | *Settlements to record*, row 19; To do 2 and 9 | Slice 11 writes it with the test that quotes the sentence |
| Glossary „program rule” — its sentence given a condition that may join several conditions, and the word „condition”, which names the whole condition and one of its parts, checked as a word of two meanings | glossary term change | To do 9; the projected entry's list of touched entries | Slices 4 and 5 |
| D-401 — no sentence: the shape of Choice „one stored form” takes an old condition as it stands, so the reader translates none | none written | *Settlements to record*, row 12 | Slice 7 shows it by a test; the request says it (To do 8) |

The foundation step before Slice 1 writes, through the project skills `the-way-record-decision` and
`the-way-record-glossary-term` as `.the-way/task-cycle/skill/foundation_step.md` gives, Foundation
entries, rows 1, 3–11 and 13. Slice 6 writes Foundation entries, row 2 and Slice 11 Foundation
entries, row 12, each with the tests that quote the sentences they change, one agent writing the
sentence, its test and the code the test covers. Foundation entries, row 14 is written by no one.
The writer of the foundation step keeps word for word every passage of a binding sentence that a
test quotes today — among them D-376's first sentence as far as „below the number and not at it”
(quoted 22 times), D-121's sentence „„Wytwórz” comes with the first piece of any item … brings
nothing.” (8 times), D-126's first sentence whole (in six test files), D-289's first sentence as far
as „greyed with its reason”, D-290's „It sets the conditions in two columns, in sections with no
names set apart by a line”, D-306's first sentence and its sentence „After the last field …”, and
every sentence of D-288 tests quote: it adds words or sentences there instead of rewriting, and the
foundation check reports a quotation the new words break. The invariants `program-closed-lists` and
`program-rule-pick` keep their words (Choice „connectives in the data”); their tests change in
Slices 2 and 6.

## Slices

### Slice 1 — the editor's two longest files moved apart, with no change of behaviour

- **Goal:** Code moves and no behaviour changes, so that the later slices can grow the code of a condition under the thresholds of D-425 (Choice „move first”: "Before any slice adds to them, Slice 1 moves out of `src/browser/view/program-editor.ts`, which stands at 793 of the 800 lines D-425 allows a file, the functions that build and change a condition and those that word a rule, and out of `src/browser/view/rule-panel.tsx`, 727 lines with `RulePanelView` at 182 of the 200 a function may hold, the grid of a pick and the number row, with no change of behaviour."). From `src/browser/view/program-editor.ts` the functions that build and change the condition of a rule or a group — `newCondition`, `conditionAt`, `replaceCondition`, `withConditionKind`, `withConditionResource`, `withConditionPlace`, `withConditionItem`, `withConditionValue` — move to the new `src/browser/view/condition-edits.ts`, and the functions that word a rule — `conditionSentence`, `actionSentence`, `ruleSentence`, `countText`, `groupSummary` — to the new `src/browser/view/rule-sentence.ts`. From `src/browser/view/rule-panel.tsx` the grid of a field's pick and the row of the number field, with the helpers only they use — `columnsOf`, `drawnColumns`, `cellAfterKey`, `cellsOf`, `PickGrid`, `NumberRow` — move to the new `src/browser/view/rule-pick.tsx`. `program-editor.ts` exports every name it exported before (re-exporting what moved), so no importer and no test changes; no import runs both ways between `program-editor.ts` and a new file: a helper both need moves to the new file and `program-editor.ts` imports it from there. The moved code keeps its words and its comments; only its imports and exports change. Nothing a user sees changes, so the slice has no walk.
- **Change:** `src/browser/view/program-editor.ts` · `src/browser/view/condition-edits.ts` ·
  `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-pick.tsx`
- **Read:** `foundations/decisions.md:865-882` D-425 · `foundations/invariants.md:1428-1436` function-and-file-size ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1463-1643` Program editor; The window of a rule and of a rule group
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` ·
  `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` ·
  `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` ·
  `npm test -- tests/view/now-lines.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs` ·
  `npm test -- tests/view/item-verb-panel.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`,
  which passes on the slice's head
- **Depends on:** none

### Slice 2 — „Mam co najmniej” in the data and the simulation

- **Goal:** The closed list of conditions holds „Mam co najmniej” (To do 5), as Choice „the new kind” gives, copied: "„Mam co najmniej” is the kind `itemAtLeast` of `CONDITIONS`: label „Mam co najmniej”, description „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.”, unit „szt.”, numbers from 1 to 50 on a step of 1, 1 at first, `defaultItem` Patyk (`stick`), revealed by the first piece of an item some recipe uses (`ingredientCollected`, the event of „Wytwórz”), in the section of „Zapas poniżej” at the place right after it, the conditions after it in that section one place on; it names an item of the backpack as „Zapas poniżej” does, and holds while the count of that item in the backpack is at the number or above it." The type of a condition in `src/browser/sim/types.ts` takes the kind; `conditionHolds` holds it from the number up while every other condition with a number still holds below it (Foundation entries, row 3, the changed D-376); the program check takes its numbers and refuses a number off them and an item outside the data as it does for „Zapas poniżej”; it lies in the repertoire, and its item is named by `undiscoveredPart`, as for „Zapas poniżej”; the event of „Wytwórz” reveals it (Foundation entries, row 4, the changed D-121) and the data set it in its place (Foundation entries, row 5, the changed D-290). The settlements this slice makes true are rows 5, 6, 8 and 9. Creature rules keep their conditions. The tests come first, in the new file `tests/sim/item-at-least.test.mjs`: the condition holding at the number and above and not below it, the check taking 1 to 50 by 1 and refusing 0, 51, a fraction and an item the data lack, the reveal by the first piece of an item a recipe uses gathered, patrolled or looted, and the data row; each test that holds a sentence of the changed entries carries its `decision:` line. `tests/sim/data.test.mjs` takes the new kind and the new places in its table of sections and places, and `tests/invariants/test_program_closed_lists.py` the new kind in `CONDITION_KINDS` and in its valid program and group program. The test „in a grid the arrow keys move among the cells, two columns of conditions, …” of `tests/view/rule-editor.test.mjs` walks the cells of the pick of conditions and lists its sections without „Mam co najmniej” (Foundation entries, row 5, the changed D-290): where the new cell breaks it, this slice follows it, comment included. The slice leaves failing `tests/view/program-editor.test.mjs`, whose test of every program the editor builds writes out the keys of `CONDITIONS`; Slice 3 makes it pass. A pick of the new cell in the window changes nothing until Slice 3 teaches the editor the kind. The version of the saved game state rises once, in Slice 7, also because a saved game in which the event had already happened would never get the condition. Walk in the running game what it shows: the cell „Mam co najmniej” stands in the pick of the window after the first piece of an ingredient comes, right after „Zapas poniżej”, with its description under „Opisy”; picking it and what follows (To do 5, the first, third and sixth bullets) are left to Slice 3.
- **Change:** `src/browser/sim/data/conditions.ts` · `src/browser/sim/types.ts` · `src/browser/sim/program.ts` ·
  `src/browser/sim/programs.ts` · `src/browser/sim/understanding.ts` · `tests/sim/item-at-least.test.mjs` ·
  `tests/sim/data.test.mjs` · `tests/invariants/test_program_closed_lists.py` · `tests/view/rule-editor.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:42-48` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:60-60` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:95-102` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:135-140` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:221-229` Settlements to record ·
  Foundation entries, rows 3, 4 and 5 · `foundations/decisions.md:8951-8968` D-376 ·
  `foundations/decisions.md:8227-8337` D-121 · `foundations/decisions.md:10685-10722` D-290 ·
  `foundations/invariants.md:364-373` program-closed-lists · `foundations/invariants.md:226-234` simulation-inputs ·
  `foundations/invariants.md:236-246` content-identifiers · `foundations/glossary.md:123-134` Understanding; repertoire ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` · `tests/sim/data.test.mjs:807-936` the tests of the data of conditions ·
  `tests/sim/conditions.test.mjs:1-160` · `tests/sim/conditions.test.mjs:303-378` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/item-at-least.test.mjs` first · `npm test -- tests/sim/item-at-least.test.mjs` ·
  `npm test -- tests/sim/conditions.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` ·
  `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/program.test.mjs` ·
  `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/invariants/test_program_closed_lists.py` ·
  `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/invariants/test_simulation_inputs.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 3, 4 and 5

### Slice 3 — „Mam co najmniej” in the program editor

- **Goal:** In the window of a rule and of a group, the cell „Mam co najmniej” that Slice 2 put in the pick of conditions works as „Zapas poniżej” does (To do 5): picking it makes the condition „Mam co najmniej 1 szt. · Patyk” where the character knows Patyk, else with the first item the character knows in the order of the data (Foundation entries, row 9, the changed D-423); its fields are condition, number, target; the number field takes 1 to 50 by 1; its targets are the items of the backpack the character knows, as those of „Zapas poniżej”; with no target to point at it stands greyed with „nie znasz jeszcze celu” (Foundation entries, row 8, the changed D-289); a switch between it and „Zapas poniżej” builds a fresh condition of the kind picked, as every switch of kind does today; its sentence reads „Mam co najmniej 5 szt. · Patyk” in the row of a rule, in the header of a group, in the entry of the chronicle and in the list of rules that did not fire in the end window. The settlements this slice makes true are rows 7 and 13. The tests come first, in the new file `tests/view/item-at-least-editor.test.mjs`; `tests/view/program-editor.test.mjs`, which Slice 2 left failing because its test of every program the editor builds writes out the keys of `CONDITIONS`, takes the new kind there and its items, and passes again; its test „the conditions of the pick stand in four sections with no names, in the order of D-290”, which fails since Slice 2 put the cell in the pick, takes „Mam co najmniej” after „Zapas poniżej” in its list. The grid test of `tests/view/rule-editor.test.mjs` leaves out, since Slice 2, the pick of the new cell by Enter: this slice puts that assertion back. Walk in the running game what this slice shows and what Slice 2 left to it: To do 5, every bullet, in the window on Programy and on the screen of a map run, in the computer and the phone layout.
- **Change:** `src/browser/view/condition-edits.ts` · `src/browser/view/program-editor.ts` ·
  `src/browser/view/rule-sentence.ts` · `tests/view/item-at-least-editor.test.mjs` ·
  `tests/view/program-editor.test.mjs` · `tests/view/rule-editor.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:42-48` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:95-102` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:221-229` Settlements to record ·
  Foundation entries, rows 3, 8 and 9 · `foundations/decisions.md:10603-10615` D-423 ·
  `foundations/decisions.md:10621-10683` D-289 · `foundations/decisions.md:10797-10852` D-306 ·
  `foundations/decisions.md:11071-11086` D-486 · `foundations/decisions.md:8951-8968` D-376 ·
  `foundations/invariants.md:236-246` content-identifiers · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1463-1643` Program editor; The window of a rule and of a rule group ·
  `tests/view/program-editor.test.mjs:162-232` · `tests/view/program-editor.test.mjs:809-1000` ·
  `tests/view/program-editor.test.mjs:1318-1346` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/view/item-at-least-editor.test.mjs` first ·
  `npm test -- tests/view/item-at-least-editor.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` ·
  `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-panel-descriptions.test.mjs` ·
  `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` ·
  `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 2 · Foundation entries, rows 8 and 9

### Slice 4 — the functions of a joined condition in the simulation, not yet used by the program

- **Goal:** The simulation has the shape of a joined condition and its functions, tested alone, while the program still holds one condition per rule and group (Slice 5 puts them to use). The shape is Choice „one stored form”, copied: "The condition of a program rule and of a rule group is a condition of the closed list, stored as today, or a list `{ connective, parts }` whose `connective` is `all` („wszystkie”) or `any` („którykolwiek”) and whose `parts` are conditions of the closed list or such lists, its keys always in that order. At the top a condition of one row is that condition itself, never a list of it; a list at the top holds two parts or more, or one part that is itself a list. A list within a list is a bracket and holds one part or more. The check refuses an empty list, a top list of one condition of the closed list, a connective outside the data and a list deeper than the bound, and it rewrites nothing, so the editor stores only what the check gives back unchanged." The connectives follow Choice „connectives in the data”, copied: "The two connectives stand in `src/browser/sim/data/conditions.ts` as a list of their own beside `CONDITIONS`, not in it, each with the label of its half of the switch („wszystkie”, „którykolwiek”) and its word at the start of a line of a row („i”, „lub”); `program-closed-lists` keeps its words, and its test gains a kind the data do not list nested in a list." The bound follows Choice „depth bound”, copied: "The check refuses a condition whose lists stand more than 100 deep, the top list counting as the first, with the error of the check and never another; the bound is one exported constant of `src/browser/sim/programs.ts`, and an edit of the editor that would cross it changes nothing." So: `src/browser/sim/types.ts` gains the type of a list and of a joined condition (the existing `Condition`, a condition of the closed list, being one); `src/browser/sim/programs.ts` gains the exported check of a joined condition, which checks each condition of the closed list as the check does today and throws `ProgramCheckError` and nothing else for any value at any depth, a value far deeper than the bound included; `src/browser/sim/program.ts` gains whether a joined condition holds — a list „all” where every part holds, „any” where some part does, a condition of the closed list as `conditionHolds` gives; `src/browser/sim/understanding.ts` gains whether a joined condition lies in the repertoire — every condition of the closed list in it, with its target — and the first part outside it in the order the row reads, into brackets, named as `undiscoveredPart` names a condition and its target today (To do 4; Foundation entries, rows 6 and 7). None of them changes a value passed to it. `tests/invariants/test_simulation_inputs.py` lists the kinds of conditions its programs hold and lacks `itemAtLeast`, which Slice 2 added: where that list stands for every kind, as its comment says, it takes the new kind, with a condition of it among its values and its programs. The tests come first, in the new file `tests/sim/condition-tree.test.mjs`, each with its `decision:` line where it holds a sentence of the new entry (Foundation entries, row 1) or of the changed D-126 and D-127. Nothing a user sees changes, so the slice has no walk.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/programs.ts` ·
  `src/browser/sim/program.ts` · `src/browser/sim/understanding.ts` · `tests/sim/condition-tree.test.mjs` · `tests/invariants/test_simulation_inputs.py`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:30-30` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:41-41` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:70-74` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:108-112` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:166-172` Questions carried to cycle ·
  Foundation entries, rows 1, 6 and 7 · `foundations/decisions.md:8653-8709` D-23 ·
  `foundations/decisions.md:8898-8936` D-126; D-127 · `foundations/invariants.md:364-373` program-closed-lists ·
  `foundations/invariants.md:248-262` program-rule-pick · `foundations/invariants.md:226-234` simulation-inputs ·
  `foundations/glossary.md:53-63` program rule; rule group · `foundations/glossary.md:123-134` Understanding; repertoire ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` · `tests/sim/conditions.test.mjs:1-76`
- **Model:** same — the stored form, its one order of keys and the bound are what the saved game, the editor and every later slice rely on
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/condition-tree.test.mjs` first · `npm test -- tests/sim/condition-tree.test.mjs` ·
  `npm test -- tests/sim/conditions.test.mjs` · `npm test -- tests/sim/program.test.mjs` ·
  `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/invariants/test_simulation_inputs.py` ·
  `npm test -- tests/invariants/test_simulation_type_check.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, rows 1, 6 and 7

### Slice 5 — a program holds a joined condition

- **Goal:** The condition of a program rule and of a rule group is the joined condition Slice 4 gave the simulation (Choice „one stored form”, copied: "The condition of a program rule and of a rule group is a condition of the closed list, stored as today, or a list `{ connective, parts }` whose `connective` is `all` („wszystkie”) or `any` („którykolwiek”) and whose `parts` are conditions of the closed list or such lists, its keys always in that order. At the top a condition of one row is that condition itself, never a list of it; a list at the top holds two parts or more, or one part that is itself a list. A list within a list is a bracket and holds one part or more. The check refuses an empty list, a top list of one condition of the closed list, a connective outside the data and a list deeper than the bound, and it rewrites nothing, so the editor stores only what the check gives back unchanged."). Slice 4 brought the type of a joined condition, its check, whether it holds, whether it lies in the repertoire and its first part outside it. This slice puts them to use: `ProgramRule` and `RuleGroup` hold a joined condition, the creatures' rules keep one condition of the closed list; `checkProgram` checks it; the pick, the combat pick and what the program shows beside its rules (`judgeProgram`) judge the whole condition (To do 4); a rule or group of which any part of the condition or its target lies outside the repertoire is passed over whole (Foundation entries, rows 6 and 7), the rule showing amber with „jeszcze nieodkryte: {nazwa}”, the name of its first part outside the repertoire in the order the row reads, into brackets, and the group dark with its rules dark and no reason, D-308 and D-310 keeping their words; the hint that looks for the rule „Zawsze → Eksploruj” reads a bare „Zawsze”. The browser view is changed only as far as it has to be to build and to keep every test it has green: `conditionSentence` of `src/browser/view/rule-sentence.ts` takes a joined condition and words a list as one string — the sentence of each part, the word of the connective („i”, „lub”) between two parts, a bracket in parentheses — so that the chronicle's entry of a changed rule and the list of rules that did not fire in the end window read it from that one function (To do 3; Slice 8 tests them); the edits of `src/browser/view/condition-edits.ts` change nothing where the condition they address is a list, the window of a rule shows no field of a condition that is a list, and `ruleFields` and `conditionFields` give none for it (Slices 8, 9 and 10 replace this). The tests come first, in the new file `tests/sim/joined-program.test.mjs`: `setProgram` taking a rule and a group with a joined condition, a bracket of one part included, as offered, and refusing an empty list, a top list of one condition of the closed list, a connective outside the data, a list over the bound and a kind the data do not list standing in a list; the pick taking a rule only where its whole condition holds, for „all”, „any” and a bracket, in a free minute and in a combat turn; a part outside the repertoire passing over the whole rule and the whole group; the signs of a rule and a group with such a part. No player can build a joined condition before Slice 9, so the walk of To do 1 and To do 4 is left to Slice 9.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/program.ts` ·
  `src/browser/sim/understanding.ts` · `src/browser/sim/combat.ts` · `src/browser/view/condition-edits.ts` · `src/browser/view/program-editor.ts` ·
  `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-sentence.ts` · `tests/sim/joined-program.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:30-30` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:40-41` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:108-112` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:159-163` Context ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:166-172` Questions carried to cycle ·
  Foundation entries, rows 1, 6 and 7 · `foundations/decisions.md:8898-8936` D-126; D-127 ·
  `foundations/decisions.md:10854-10937` D-308 · `foundations/decisions.md:10980-11023` D-310 ·
  `foundations/invariants.md:248-262` program-rule-pick · `foundations/invariants.md:1228-1236` rule-state-from-pick ·
  `foundations/invariants.md:226-234` simulation-inputs · `foundations/glossary.md:53-63` program rule; rule group ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1463-1547` Program editor ·
  `tests/sim/rule-signs.test.mjs:1-97` · `src/browser/sim/combat.ts:30-80`
- **Model:** same — a change of a type that every part reading a program follows, the simulation and the view together
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/joined-program.test.mjs` first · `npm test -- tests/sim/joined-program.test.mjs` ·
  `npm test -- tests/sim/condition-tree.test.mjs` · `npm test -- tests/sim/program.test.mjs` ·
  `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/repertoire.test.mjs` ·
  `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/copy.test.mjs` ·
  `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` ·
  `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` ·
  `npm test -- tests/view/rule-signs.test.mjs` · `npm test -- tests/view/chronicle-entries.test.mjs` ·
  `npm test -- tests/view/end-window-lines.test.mjs` · `npm test -- tests/invariants/test_program_rule_pick.py` ·
  `npm test -- tests/invariants/test_simulation_type_check.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 1 · Slice 3 · Slice 4

### Slice 6 — D-23 hands its part to the new entry, and the checks of the invariants reach a joined condition

- **Goal:** D-23 changes as Foundation entries, row 2 gives (To do 9): the part of its sentence that the new entry (Foundation entries, row 1) now holds leaves it, with what of its *Verification*, *Rationale* and *Rejected* went with it, and the sentence of its *Rationale* „A rule group gives what a flat list cannot — two conditions joined, since the condition of a rule is single” is rewritten; „rule groups stand one level deep” stays. It is written through the project skill `the-way-record-decision`, as `.the-way/task-cycle/skill/foundation_step.md` gives, in the same slice as the test that quotes the sentence: `tests/sim/program.test.mjs` quotes „Conditions are chosen from a closed list, never written as expressions, rule groups stand one level deep”, and its line `decision:` goes with the words (to D-23's new words, or to the new entry where the test holds what moved there), as does every other quotation the foundation check reports. The checks of the two invariants the new entry names reach a joined condition, their words kept (Choice „connectives in the data”, copied: "The two connectives stand in `src/browser/sim/data/conditions.ts` as a list of their own beside `CONDITIONS`, not in it, each with the label of its half of the switch („wszystkie”, „którykolwiek”) and its word at the start of a line of a row („i”, „lub”); `program-closed-lists` keeps its words, and its test gains a kind the data do not list nested in a list."): `tests/invariants/test_program_closed_lists.py` offers and loads a program whose unlisted kind stands in a list, at the top and in a bracket, of a rule and of a group, and a valid program holding a joined condition taken in as offered; `tests/invariants/test_program_rule_pick.py` gains cases of a rule and a group with a joined condition, one of whose parts lies outside the repertoire. Two failures stand on this slice's base, left by earlier slices, and this slice removes them: `tests/quality/test_mutation_test_selection.py` fails because `stryker.config.json` does not list `tests/sim/item-at-least.test.mjs` (every test file of `tests/sim/` but `rules.test.mjs` stands in its list), and `foundation_check.py` reports 5 quotations of `tests/view/item-at-least-editor.test.mjs` that stand in no binding sentence of D-423, D-290 and D-376 (a `decision:` line quotes a binding sentence of the entry word for word). Nothing a user sees changes, so the slice has no walk.
- **Change:** `foundations/decisions.md` · `tests/sim/program.test.mjs` · `tests/invariants/test_program_closed_lists.py` ·
  `tests/invariants/test_program_rule_pick.py` · `stryker.config.json` · `tests/view/item-at-least-editor.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:55-60` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:70-74` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:182-182` Decisions in play ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:209-209` Decisions in play ·
  Foundation entries, rows 1 and 2 · `foundations/decisions.md:8653-8709` D-23 ·
  `foundations/invariants.md:364-373` program-closed-lists · `foundations/invariants.md:248-262` program-rule-pick ·
  `foundations/glossary.md:53-57` program rule · `.the-way/task-cycle/skill/foundation_step.md` ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `tests/invariants/program_fixture.py`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/sim/program.test.mjs` ·
  `npm test -- tests/invariants/test_program_closed_lists.py` · `npm test -- tests/invariants/test_program_rule_pick.py` ·
  `npm test -- tests/view/item-at-least-editor.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py`
- **Depends on:** Slice 5 · Foundation entries, rows 1 and 2

### Slice 7 — the saved game's version rises

- **Goal:** `SAVED_GAME_VERSION` rises from 20 to 21, because the condition of a rule and of a group changed its shape (Slice 5) and because a saved game in which the first piece of an ingredient had already come would never get „Mam co najmniej” (Slice 2), as the rule "Wersja podnoszona razem z kształtem" of `guidelines/coding-saved-game.md` gives. In `tests/sim/saved-game.test.mjs` the document of the current version becomes that of version 21, holding in its programs, its copy and its base and the program of an earning loop a rule and a group with a joined condition, a bracket among its parts, and a condition „Mam co najmniej”, and loads into the state it describes; the document of version 20 stays and is refused as another version (a case „the document of version 20 is refused as version, whatever its game holds”); crafted documents of the current version holding an empty list, a top list of one condition of the closed list, a connective outside the data, a list over the bound of Choice „depth bound” ("The check refuses a condition whose lists stand more than 100 deep, the top list counting as the first, with the error of the check and never another; the bound is one exported constant of `src/browser/sim/programs.ts`, and an edit of the editor that would cross it changes nothing.") and an unlisted kind in a list are each refused whole as shape; and no such value, a list far deeper than the bound included, throws out of the load. In `tests/sim/previous-programs.test.mjs` the reader reads a document of each version from 1 to 21; a program of a document of version 20 is read and appended with exactly its content, its conditions taken as they stand (Choice „no D-401 sentence”: "An old condition is a condition of the closed list, which the shape takes as it stands, so the reader of a previous save translates no condition and D-401 gets no sentence; settlement 12 is met by a test, and the request says so (To do 8)."); a program of the current version holding a joined condition is read as it stands; a program whose condition is over the bound is skipped and named, and nothing throws. `src/browser/sim/previous-programs.ts` stays as it is. The rows of `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` in the table of the rule "Trust boundaries" of `guidelines/testing.md` name the new cases, „od wersji 21 także przypadek „the document of version 20 is refused as version, whatever its game holds”” and the documents „od 1 do 21, a 21 jest bieżącą”. The report says for the request that saved games of version 20 are discarded after the merge, which deploys (D-206), and that D-401 needed no sentence. The walk: a player with a saved game of version 20 starts anew with the sentence of D-206; where no such saved game can be made in a local start the case stays unchecked with that reason, the tests of the boundary showing it.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` ·
  `tests/sim/previous-programs.test.mjs` · `guidelines/testing.md`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:54-54` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:113-117` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:156-156` Context ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:162-162` Context ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:228-228` Settlements to record ·
  Foundation entries, row 14 · `foundations/decisions.md:3896-3947` D-206 · `foundations/decisions.md:4306-4323` D-401 ·
  `foundations/decisions.md:699-742` D-213 · `foundations/invariants.md:1048-1056` save-version ·
  `foundations/invariants.md:1378-1386` previous-save-programs-reader · `src/browser/sim/previous-programs.ts` ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` ·
  `tests/sim/saved-game.test.mjs:181-343` · `tests/sim/saved-game.test.mjs:2085-2180` ·
  `tests/sim/saved-game.test.mjs:2444-2470` · `tests/sim/saved-game.test.mjs:2794-2830` ·
  `tests/sim/saved-game.test.mjs:3060-3075` · `tests/sim/saved-game.test.mjs:5365-5398` ·
  `tests/sim/saved-game.test.mjs:5936-6071`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, and the tests of the boundary `src/browser/sim/previous-programs.ts` · cannot be undone — after the merge, which deploys, every saved game of version 20 is discarded and its player starts anew (D-206)
- **Checks:** the failing tests of the version first: the new document and the case of version 20 before the constant rises ·
  `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` ·
  `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-game-spells-cast.test.mjs` ·
  `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` ·
  `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/invariants/test_program_closed_lists.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Slice 5

### Slice 8 — the edits of a joined condition

- **Goal:** The editor's pure functions build and change a joined condition, so that the window of Slices 9 and 10 only calls them. A row of a condition is addressed by its group, its rule (none for the group's own condition) and its place through the lists; the edits of today — the kind, the number and the target of a condition — take that address, replacing what Slice 5 left (an edit of a list changing nothing). The new edits follow Choice „the edits of a joined condition”, copied: "„+ warunek” appends to a list a row „Zawsze”, and at a condition of one row makes of it a top list „wszystkie” holding that row and „Zawsze”. „+ nawias” appends to a list a bracket holding one row „Zawsze”, its connective the other one than that of the list it stands in, a condition of one row counting as a list „wszystkie”. „W nawias” at a row puts it into a new bracket of that row alone, its connective the other one than that of its list; at a list of two parts or more — the whole condition or a bracket — it puts that list into a new list holding it alone, its connective the other one than that of the list taken in. An arrow moves a row one place within its list, past a bracket whole, never into it, and stands off at the ends of its list; a bracket has no arrows of its own. „Usuń” at a row takes it out; „Usuń nawias” takes a bracket out with what it holds; a bracket whose last part goes goes with it; a top list left with one condition of the closed list leaves that condition standing alone; the only row of a condition of one row cannot be deleted, its „Usuń” standing off. The switch „wszystkie / którykolwiek” stands at a list of two parts or more and nowhere else. An edit after which the stored condition would be what it was changes nothing, so no act that leaves the condition reading the same is a change of the rule; every other edit is one, a move of a row included." Every edit gives only what Choice „one stored form” allows ("The condition of a program rule and of a rule group is a condition of the closed list, stored as today, or a list `{ connective, parts }` whose `connective` is `all` („wszystkie”) or `any` („którykolwiek”) and whose `parts` are conditions of the closed list or such lists, its keys always in that order. At the top a condition of one row is that condition itself, never a list of it; a list at the top holds two parts or more, or one part that is itself a list. A list within a list is a bracket and holds one part or more. The check refuses an empty list, a top list of one condition of the closed list, a connective outside the data and a list deeper than the bound, and it rewrites nothing, so the editor stores only what the check gives back unchanged.") and changes nothing that would cross the bound of Choice „depth bound” ("The check refuses a condition whose lists stand more than 100 deep, the top list counting as the first, with the error of the check and never another; the bound is one exported constant of `src/browser/sim/programs.ts`, and an edit of the editor that would cross it changes nothing."), and each returns null where it changes nothing, as the edits of today do. What the edits of a joined condition add goes to `src/browser/view/condition-tree-edits.ts` where `src/browser/view/condition-edits.ts` would otherwise cross a threshold of D-425. The tests come first, in the new file `tests/view/condition-edits.test.mjs`: each edit's result and each case where it changes nothing, every result passing `setProgram` unchanged; the one-string sentence Slice 5 gave `conditionSentence` read where the task reads it — the chronicle's entry „Zmieniono regułę …” of an edit of a joined condition and of a move of its row (D-342), and the rule that did not fire in the end window (To do 3). The report gives for the request's description that a new row „Zawsze” in a list „którykolwiek” makes the whole condition hold until the player picks another condition, and that a move of a row sets the streak and „Wykonano n×” to zero though the rule acts as before (To do 2). Nothing a user sees changes yet: the walk of To do 2 is left to Slices 9 and 10, and that of To do 3 in the chronicle and the end window to Slice 9. One failure stands on this slice's base, left by Slice 2, and this slice removes it: the test „the first gathered moss reveals the bandage and „Wytwórz”, and „Opatrz” and the condition „Zdrowie poniżej” stay hidden” of `tests/sim/craft-and-tend.test.mjs`, line 809, does not expect that the first moss brings „Mam co najmniej” too (D-121: the event that brings „Wytwórz” brings it).
- **Change:** `src/browser/view/condition-edits.ts` · `src/browser/view/condition-tree-edits.ts` ·
  `tests/view/condition-edits.test.mjs` · `tests/sim/craft-and-tend.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:30-40` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:70-74` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:141-146` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:166-172` Questions carried to cycle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:217-230` Settlements to record ·
  Foundation entries, rows 1, 10 and 11 · `foundations/decisions.md:5897-5935` D-131 ·
  `foundations/decisions.md:8835-8896` D-93 · `foundations/decisions.md:12573-12612` D-342 ·
  `foundations/decisions.md:10547-10559` D-303 · `foundations/invariants.md:848-876` streak-program-change; saved-program-edit; copy-save ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1463-1643` Program editor; The window of a rule and of a rule group ·
  `src/browser/view/chronicle-entries.ts` · `src/browser/view/end-window-lines.ts` · `src/browser/sim/types.ts:35-130` ·
  src/browser/view/rule-sentence.ts, which Slice 1 made
- **Model:** same — the edits keep the one stored form of every condition, which the saved game, the streak and the counts rely on
- **Risk:** none
- **Checks:** the failing tests of `tests/view/condition-edits.test.mjs` first · `npm test -- tests/view/condition-edits.test.mjs` ·
  `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/item-at-least-editor.test.mjs` ·
  `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/sim/craft-and-tend.test.mjs`
- **Depends on:** Slice 3 · Slice 5

### Slice 9 — the window shows a joined condition as a list

- **Goal:** In the window of a rule and of a group the field „Warunek” is a list (To do 2; Foundation entries, rows 10 and 11): over each list of two parts or more the switch „wszystkie / którykolwiek”, a button of two halves with the chosen one looking as a button chosen in a group (D-44); under it the rows, each a cell with the sentence of its condition; one row open at a time, its pick unfolding under it — condition, then number and target where it has them, today's pick — with a line in `selected` at its left; a list in a list indented with a line at its left. The window opens on the first row in the order the row reads, into brackets; after the last field of a row the window goes to the action in the window of a rule and stays on that row in the window of a group; a tap on another row opens it on its pick of a condition; the window of a rule keeps its fields of the action under the condition. Every control holds the touch target of 48 × 48 px in the phone layout (D-396), and at a page area 360 px wide nothing scrolls to the side and no text crosses its frame, with a condition of a list and a bracket in it. The window uses the edits of Slice 8, which build and change a joined condition by the address of a row, and keeps its look in the roles and tokens the styleguide gives; the look comes from the accepted mockup with the threshold of question 4, its dashed buttons excepted (Choice „no dashed look”: "„+ warunek”, „+ nawias” and „+ reguła” take the look D-44 gives them, not the dashed look of the mockup, which D-44 and the styleguide give to „+ postać” alone."). „+ warunek” and „+ nawias” under every list, and the stop of the indent at 360 px, are Slice 10's; the deletion of a row and of a bracket, „W nawias” and the arrows of a row are Slice 11's. The code of the field stands in the new `src/browser/view/condition-field.tsx`, so that `src/browser/view/rule-panel.tsx` and `RulePanelView` stay under the thresholds of D-425. The tests come first, in the new file `tests/view/condition-window.test.mjs`, each holding a sentence of the changed D-306 or D-288 with its `decision:` line; the tests of the window that exist stay green. Until Slice 10 no condition can be added in the window, so the walk takes a game state composed as section "Compose a game state" of `.claude/skills/loop2-play/SKILL.md` gives, holding a rule and a group whose conditions are joined, a bracket among their parts: walk in the running game, in both layouts, To do 2 as far as this slice makes it — the switch, the rows, the open row and its pick, the order of the fields. The walk of To do 1, of To do 3 in the chronicle and the end window and of To do 4, which Slices 5 and 8 left to this slice, is left in turn to Slice 10, where a joined condition is built in the window, and so is To do 7 for a condition three brackets deep. The report names each departure from the mockup and why, for the request. Slice 1 moved `columnsOf` and `drawnColumns` from `src/browser/view/rule-panel.tsx` to `src/browser/view/rule-pick.tsx`: this slice corrects the comments of the stylesheet about lines 427 and 595 that still name the old file; Slice 11 corrects the sentence of the styleguide that does.
- **Change:** `src/browser/view/rule-panel.tsx` · `src/browser/view/condition-field.tsx` · `src/browser/view/rule-pick.tsx` ·
  `src/browser/program-panel.css` · `tests/view/condition-window.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:30-41` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:49-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:70-74` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:87-91` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:129-134` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:166-172` Questions carried to cycle ·
  Foundation entries, rows 10 and 11 · `foundations/decisions.md:10187-10320` D-288 ·
  `foundations/decisions.md:10797-10852` D-306 ·
  `foundations/decisions.md:11071-11086` D-486 · `foundations/decisions.md:5175-5198` D-44 ·
  `foundations/invariants.md:478-496` browser-view-token-values; browser-view-focus-outline · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-173` Roles; Each role in its meaning; Every background with its text; No value in place of a design token; Visible focus ·
  `guidelines/styleguide-browser-view.md:243-301` States of shared controls ·
  `guidelines/styleguide-browser-view.md:618-792` Two layouts and one threshold between them; Nothing scrolls to the side in the phone layout, and no text crosses its frame; Everything is done by touch, and every control holds the touch target; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:906-916` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1463-1643` Program editor; The window of a rule and of a rule group ·
  `src/browser/view/condition-edits.ts:1-40` · `src/browser/view/condition-edits.ts:113-336` the address of a row and the edits of its condition ·
  `src/browser/view/condition-edits.ts:464-477` the switch of a list · `src/browser/view/rule-sentence.ts` ·
  `.claude/skills/loop2-play/SKILL.md` · the accepted mockup in .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root) (notatka.md and the pictures po/komputer-programy-okno.png, po/telefon-przejscie-okno.png and przed/komputer-programy-okno.png), read only
- **Model:** strongest — the field is designed within the threshold of the mockup and measured at 360 px
- **Risk:** none
- **Checks:** the failing tests of `tests/view/condition-window.test.mjs` first · `npm test -- tests/view/condition-window.test.mjs` ·
  `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/item-verb-panel.test.mjs` ·
  `npm test -- tests/view/gear-rule-panel.test.mjs` · `npm test -- tests/view/rule-panel-descriptions.test.mjs` ·
  `npm test -- tests/view/hints-program-panel.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py` · the measurement of section "Check the phone layout" of
  `.claude/skills/loop2-play/SKILL.md` at a page area 360 px wide, with a condition of a list and a bracket in it open in the window,
  its lists `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty
- **Depends on:** Slice 8 · Foundation entries, rows 10 and 11

### Slice 10 — „+ warunek”, „+ nawias” and the indent at 360 px

- **Goal:** Under every list of the field „Warunek” of the window — the whole condition and each bracket, at its indent — stand „+ warunek” and „+ nawias”, which Slice 9 left out of the list it put into the window (To do 2; Foundation entries, row 11). Slice 9 made the field a list of rows in `src/browser/view/condition-field.tsx`, a switch over each list of two parts or more, one row open at a time with its pick under it, a list in a list indented with a line at its left; Slice 8 made the edits `withConditionRow` and `withConditionBracket` of `src/browser/view/condition-edits.ts`. The two buttons follow Choice „the edits of a joined condition”, copied: "„+ warunek” appends to a list a row „Zawsze”, and at a condition of one row makes of it a top list „wszystkie” holding that row and „Zawsze”. „+ nawias” appends to a list a bracket holding one row „Zawsze”, its connective the other one than that of the list it stands in, a condition of one row counting as a list „wszystkie”. „W nawias” at a row puts it into a new bracket of that row alone, its connective the other one than that of its list; at a list of two parts or more — the whole condition or a bracket — it puts that list into a new list holding it alone, its connective the other one than that of the list taken in. An arrow moves a row one place within its list, past a bracket whole, never into it, and stands off at the ends of its list; a bracket has no arrows of its own. „Usuń” at a row takes it out; „Usuń nawias” takes a bracket out with what it holds; a bracket whose last part goes goes with it; a top list left with one condition of the closed list leaves that condition standing alone; the only row of a condition of one row cannot be deleted, its „Usuń” standing off. The switch „wszystkie / którykolwiek” stands at a list of two parts or more and nowhere else. An edit after which the stored condition would be what it was changes nothing, so no act that leaves the condition reading the same is a change of the rule; every other edit is one, a move of a row included." The new row stands at the end of its list and opens on its pick of a condition, the focus on that pick; the buttons take the look D-44 gives them (Choice „no dashed look”: "„+ warunek”, „+ nawias” and „+ reguła” take the look D-44 gives them, not the dashed look of the mockup, which D-44 and the styleguide give to „+ postać” alone."). The indent of a list in a list grows up to a level this slice measures at 360 px and then grows no more, the depth still shown, and „+ nawias” is never held back, whatever the depth, short of the bound of Choice „depth bound” ("The check refuses a condition whose lists stand more than 100 deep, the top list counting as the first, with the error of the check and never another; the bound is one exported constant of `src/browser/sim/programs.ts`, and an edit of the editor that would cross it changes nothing.") (To do 7): at a page area 360 px wide nothing scrolls to the side and no text crosses its frame with a condition three brackets deep, and every control holds the touch target of 48 × 48 px. The code stays in `src/browser/view/condition-field.tsx`, and `src/browser/view/rule-panel.tsx` and `RulePanelView` stay under the thresholds of D-425. The tests come first, in `tests/view/condition-window.test.mjs`, which Slice 9 made. The report gives for the request's description that a new row „Zawsze” in a list „którykolwiek” makes the whole condition hold until the player picks another condition (To do 2). Walk in the running game, in both layouts, To do 2 as far as this slice makes it, To do 7, and what Slices 5, 8 and 9 left to this slice: To do 1, To do 3 in the chronicle and the end window, and To do 4 — a joined condition built in the window, the character acting by the whole condition, the signs of its rule and group on the screen of a map run, its entry in the chronicle and its line in the end window. The report names each departure from the mockup and why, for the request.
- **Change:** `src/browser/view/condition-field.tsx` · `src/browser/view/rule-panel.tsx` · `src/browser/program-panel.css` ·
  `tests/view/condition-window.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:30-41` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:53-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:70-74` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:87-91` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:108-112` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:129-134` Questions to settle ·
  Foundation entries, rows 1, 6, 7 and 11 · `foundations/decisions.md:10187-10320` D-288 ·
  `foundations/decisions.md:10854-10937` D-308 · `foundations/decisions.md:12573-12612` D-342 ·
  `foundations/decisions.md:5627-5646` D-396 · `foundations/decisions.md:5175-5198` D-44 ·
  `foundations/invariants.md:478-496` browser-view-token-values; browser-view-focus-outline · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:92-152` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:618-792` Two layouts and one threshold between them; Nothing scrolls to the side in the phone layout, and no text crosses its frame; Everything is done by touch, and every control holds the touch target; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:794-860` Main button, secondary action and tab ·
  `guidelines/styleguide-browser-view.md:906-916` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1549-1643` The window of a rule and of a rule group ·
  `src/browser/view/condition-edits.ts:1-60` · `src/browser/view/condition-edits.ts:143-245` the address of a row ·
  `src/browser/view/condition-edits.ts:334-381` „+ warunek” and „+ nawias” · `.claude/skills/loop2-play/SKILL.md` ·
  the accepted mockup in .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root) (notatka.md and the picture po/telefon-nawiasy-okno.png), read only
- **Model:** strongest — the stop of the indent is designed and measured at 360 px, where the mockup's third level crossed the frame
- **Risk:** none
- **Checks:** the failing tests of `tests/view/condition-window.test.mjs` first · `npm test -- tests/view/condition-window.test.mjs` ·
  `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/condition-edits.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_browser_view_focus_outline.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · the measurement of section "Check the phone layout" of
  `.claude/skills/loop2-play/SKILL.md` at a page area 360 px wide, with a condition three brackets deep open in the window,
  its lists `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty
- **Depends on:** Slice 9

### Slice 11 — wrap, move and delete the rows of a condition

- **Goal:** The window has the controls of the rows of a condition that Choice „the edits of a joined condition” gives, copied: "„+ warunek” appends to a list a row „Zawsze”, and at a condition of one row makes of it a top list „wszystkie” holding that row and „Zawsze”. „+ nawias” appends to a list a bracket holding one row „Zawsze”, its connective the other one than that of the list it stands in, a condition of one row counting as a list „wszystkie”. „W nawias” at a row puts it into a new bracket of that row alone, its connective the other one than that of its list; at a list of two parts or more — the whole condition or a bracket — it puts that list into a new list holding it alone, its connective the other one than that of the list taken in. An arrow moves a row one place within its list, past a bracket whole, never into it, and stands off at the ends of its list; a bracket has no arrows of its own. „Usuń” at a row takes it out; „Usuń nawias” takes a bracket out with what it holds; a bracket whose last part goes goes with it; a top list left with one condition of the closed list leaves that condition standing alone; the only row of a condition of one row cannot be deleted, its „Usuń” standing off. The switch „wszystkie / którykolwiek” stands at a list of two parts or more and nowhere else. An edit after which the stored condition would be what it was changes nothing, so no act that leaves the condition reading the same is a change of the rule; every other edit is one, a move of a row included." Slice 8 made these edits as pure functions and Slices 9 and 10 the list in the window with „+ warunek” and „+ nawias”; this slice puts the controls there (To do 2): at the open row its deletion in `danger`, „W nawias” and its two arrows; at each list of two parts or more its „W nawias”; at each bracket its „Usuń nawias”. They stand in the window in every layout, the computer layout included, and have names of their own, other than „W górę”, „W dół” and „Usuń” of the rule, which stand in one window with them in the phone layout. After „W nawias” and after an arrow the same row stays open on the same field and goes with its new place, as a rule moved by an arrow does (D-306); a deletion asks nothing (D-303), and the focus goes to the row now standing in its place, else to the row before it, else to „+ warunek” of its list (the rule "Focus does not fall to the page"). Every control holds the touch target of 48 × 48 px in the phone layout and nothing crosses its frame at a page area 360 px wide. D-288 changes as Foundation entries, row 12 gives, written through the project skill `the-way-record-decision` as `.the-way/task-cycle/skill/foundation_step.md` gives, with the test that quotes its sentence on the computer layout: the test „the window is a dialog named by its heading, not modal, …” of `tests/view/rule-window.test.mjs` follows the new words, still asserting that the bar of the rule's own arrows and deletion (`.rule-panel-bar`) is not drawn in the computer layout, while the controls of the rows of a condition are. In `guidelines/styleguide-browser-view.md` the rule "The window of a rule and of a rule group" says how the field „Warunek”, which Slices 9 and 10 built, looks and works (To do 10), its examples standing on the window after the change, and its sentence „(`drawnColumns` w `src/browser/view/rule-panel.tsx`)” names `src/browser/view/rule-pick.tsx`, where Slice 1 moved the function; the rule names these controls, and its example "Bad" „strzałki albo „Usuń” w oknie w układzie komputera” speaks of the arrows and the deletion of the rule and of the group themselves (To do 10); the rule "Everything is done by touch, and every control holds the touch target" stays true. The tests come first, in `tests/view/condition-window.test.mjs`. Walk in the running game, in both layouts, the controls of To do 2 and the example of question 14: „Mam co najmniej 5 szt. · Patyk i Mam co najmniej 2 szt. · Jagoda → Wytwórz — Nóż z kła”, its whole condition taken into a bracket and „Mam co najmniej 1 szt. · Szczapa” added into the list „którykolwiek” at once. The report names each departure from the mockup and why, for the request.
- **Change:** `src/browser/view/condition-field.tsx` · `src/browser/program-panel.css` ·
  `tests/view/condition-window.test.mjs` · `tests/view/rule-window.test.mjs` · `foundations/decisions.md` ·
  `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:31-39` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:53-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:59-61` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:87-91` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:141-146` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:230-230` Settlements to record ·
  Foundation entries, row 12 · `foundations/decisions.md:10187-10320` D-288 ·
  `foundations/decisions.md:10797-10852` D-306 · `foundations/decisions.md:10547-10559` D-303 ·
  `foundations/invariants.md:478-496` browser-view-token-values; browser-view-focus-outline ·
  `.the-way/task-cycle/skill/foundation_step.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:243-301` States of shared controls ·
  `guidelines/styleguide-browser-view.md:689-764` Nothing scrolls to the side in the phone layout, and no text crosses its frame; Everything is done by touch, and every control holds the touch target ·
  `guidelines/styleguide-browser-view.md:794-860` Main button, secondary action and tab ·
  `guidelines/styleguide-browser-view.md:906-916` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1549-1643` The window of a rule and of a rule group ·
  `src/browser/view/rule-window.tsx` · `.claude/skills/loop2-play/SKILL.md` ·
  `src/browser/view/condition-edits.ts:1-60` · `src/browser/view/condition-edits.ts:143-245` the address of a row ·
  `src/browser/view/condition-edits.ts:381-463` „W nawias”, the arrows and the deletions ·
  the accepted mockup in
  .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root) (notatka.md and the pictures po/komputer-programy-okno.png, po/telefon-przejscie-okno.png and przed/komputer-programy-okno.png), read only
- **Model:** strongest — the controls are designed where the mockup has none, within its threshold, and measured at 360 px
- **Risk:** none
- **Checks:** the failing tests of `tests/view/condition-window.test.mjs` first · `npm test -- tests/view/condition-window.test.mjs` ·
  `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py` · the measurement of section "Check the phone layout" of
  `.claude/skills/loop2-play/SKILL.md` at a page area 360 px wide with a row open in a bracket three deep, its lists
  `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty
- **Depends on:** Slice 6 · Slice 10 · Foundation entries, row 12

### Slice 12 — the rows and headers of the list show a joined condition in lines

- **Goal:** The row of a rule and the header of a group on Programy and on the screen of a map run show a joined condition in lines (To do 3; Foundation entries, row 11): each condition of the closed list on a line of its own, the word of its connective at the start of the line („i …”, „lub …”) for each part but the first of its list, a bracket indented and in parentheses, the action „→ …” under the conditions, in one column with the actions of the other rules. The lines come from a function of `src/browser/view/rule-sentence.ts` beside the one-string sentence Slice 5 gave it, so that the list, the chronicle and the end window word a condition alike. From the accepted mockup, with the threshold of question 4, this slice takes the layout of these lines and follows the hints of its verdict on them: a bracket on the list stands so that its conditions begin in the column of the others, or as in the window, indented with a line at its left; the indent stops growing past a level measured at 360 px, „+ nawias” never held back; a rule of one condition stays in one line or takes two, the slice choosing which reads better after drawing both on the same program. The two layouts of a rule of one condition are put side by side on the same program, in the computer layout (a window of 1600 × 1000) and at a page area 360 px wide, in screenshots this slice pushes as D-418 and D-419 give, to the directory `loop2/warunki-i-laczniki-regul/` of the repository `mariusznazar/screenshots` on its branch `loop2/warunki-i-laczniki-regul`, its report naming the link of each and the layout chosen with its reason. The signs of a rule and a group on the screen of a map run (D-308) keep their colours and their bars beside the lines. The rest of the readability of the list is Slice 13's, and the rule "Program editor" of the styleguide Slice 14's. Each role stands in its meaning (the rule "Each role in its meaning"), and the slice adds no role and no value of a token. The tests come first, in the new file `tests/view/condition-lines.test.mjs`: the lines of a condition of one row, of „all”, of „any” and of brackets in brackets, and the row and the header drawn in them, the signs still at their rows; the tests that read the row of a rule today stay green or follow it where the change moves what they read, each named in the report with why. Walk in the running game, in both layouts, on Programy and on the screen of a map run, To do 3 and To do 7 for the list. The report names each departure from the mockup and why, for the request.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/view/rule-sentence.ts` · `src/browser/program-panel.css` ·
  `tests/view/condition-lines.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:40-40` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:49-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:75-91` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:129-134` Questions to settle ·
  Foundation entries, row 11 · `foundations/decisions.md:10187-10320` D-288 ·
  `foundations/decisions.md:10854-10937` D-308 · `foundations/decisions.md:1692-1720` D-418; D-419 ·
  `foundations/decisions.md:5627-5646` D-396 ·
  `foundations/invariants.md:478-496` browser-view-token-values; browser-view-focus-outline ·
  `foundations/invariants.md:1228-1236` rule-state-from-pick · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-66` Roles; Each role in its meaning ·
  `guidelines/styleguide-browser-view.md:618-792` Two layouts and one threshold between them; Nothing scrolls to the side in the phone layout, and no text crosses its frame; Everything is done by touch, and every control holds the touch target; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1463-1547` Program editor · `.the-way/task-cycle/change/ui_check.md` ·
  `.claude/skills/loop2-play/SKILL.md` · the accepted mockup in
  .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root) (notatka.md and the pictures po/komputer-programy-lista.png, po/komputer-przejscie-lista.png, po/telefon-programy-lista.png, po/telefon-przejscie-lista.png and przed/komputer-programy-lista.png), read only
- **Model:** strongest — the lines of a joined condition and the layout of a rule of one condition are designed within the threshold of the mockup
- **Risk:** none
- **Checks:** the failing tests of `tests/view/condition-lines.test.mjs` first · `npm test -- tests/view/condition-lines.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/rule-signs.test.mjs` ·
  `npm test -- tests/view/group-arrows.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  the measurement of section "Check the phone layout" of `.claude/skills/loop2-play/SKILL.md` at a page area 360 px wide on
  Programy and on the screen of a map run, with a rule whose condition is three brackets deep, its lists
  `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty
- **Depends on:** Slice 5 · Slice 11 · Foundation entries, row 11

### Slice 13 — the whole list of rules reads more clearly

- **Goal:** The editor of a program reads more clearly as a whole, not only where a condition is joined, on Programy and on the screen of a map run, in both layouts (To do 6). Slice 12 put a joined condition into lines; this slice takes from the accepted mockup, with the threshold of question 4, the rest of its layout of the rows of rules and the headers of groups and the notes of its maker that bear on them — the header of a group set apart from the row of a rule, the number of a rule in a column of its own, the parts of a row in roles that part them (the condition, the connective, the action, the time and the count), the space between groups and the line between rules, the buttons of a row in the computer layout in a column of their own at the height of its first line — and the colours of the signs of rules on the screen of a map run stay. Each role stands in its meaning (the rule "Each role in its meaning"): where the mockup gives a part a role whose meaning in the table Roles does not fit it, the slice takes a role that fits or names the question in its report, and it adds no role and no value of a token (the rule "Every value with its source"). „+ reguła” keeps its look (Choice „no dashed look”: "„+ warunek”, „+ nawias” and „+ reguła” take the look D-44 gives them, not the dashed look of the mockup, which D-44 and the styleguide give to „+ postać” alone."). Where the change gives the list an element or a class a test can read, the test comes first in `tests/view/condition-lines.test.mjs`; the tests that read the row of a rule or the header of a group today stay green or follow it where the change moves what they read, each named in the report with why. Walk in the running game, in both layouts, on Programy and on the screen of a map run, To do 6 and To do 7 for the list, every control of a row and a header in the phone layout holding 48 × 48 px. The report names each departure from the mockup and why, for the request.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/program-panel.css` · `tests/view/condition-lines.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:49-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:61-61` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:87-94` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:129-134` Questions to settle ·
  `foundations/decisions.md:10187-10320` D-288 · `foundations/decisions.md:10322-10337` D-292 ·
  `foundations/decisions.md:10399-10456` D-295; D-296 · `foundations/decisions.md:10854-10937` D-308 ·
  `foundations/decisions.md:8835-8896` D-93 · `foundations/decisions.md:5105-5124` D-40 ·
  `foundations/decisions.md:5175-5198` D-44 · `foundations/decisions.md:5627-5646` D-396 ·
  `foundations/invariants.md:478-496` browser-view-token-values; browser-view-focus-outline · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-152` Roles; Each role in its meaning; Every background with its text; No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:504-582` Every value with its source ·
  `guidelines/styleguide-browser-view.md:618-792` Two layouts and one threshold between them; Nothing scrolls to the side in the phone layout, and no text crosses its frame; Everything is done by touch, and every control holds the touch target; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:794-883` Main button, secondary action and tab; A line at a text takes the colour of that text ·
  `guidelines/styleguide-browser-view.md:1463-1547` Program editor · `.the-way/task-cycle/change/ui_check.md` ·
  `.claude/skills/loop2-play/SKILL.md` · the accepted mockup in
  .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root) (notatka.md and the pictures po/komputer-programy-lista.png, po/komputer-przejscie-lista.png, po/telefon-programy-lista.png, po/telefon-przejscie-lista.png and przed/komputer-programy-lista.png), read only
- **Model:** strongest — the readability of the whole list is designed within the threshold of the mockup
- **Risk:** none
- **Checks:** `npm test -- tests/view/condition-lines.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` ·
  `npm test -- tests/view/rule-signs.test.mjs` · `npm test -- tests/view/group-arrows.test.mjs` ·
  `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/view/hints-program-panel.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py` · the measurement of section "Check the phone layout" of
  `.claude/skills/loop2-play/SKILL.md` at a page area 360 px wide on Programy and on the screen of a map run, its lists
  `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty
- **Depends on:** Slice 12

### Slice 14 — the styleguide's rule of the program editor and the screenshots before and after

- **Goal:** First, the rule "Program editor" of `guidelines/styleguide-browser-view.md` says what the rows and headers of the list show after Slices 12 and 13, its examples "Good" and "Bad" standing on them (To do 10); this is the slice's one commit. Slice 13 drew the condition of a row in the role `text`, and the rule "Program editor" still gives it `text-secondary` (about lines 1467, 1475-1477, 1497-1498 and 1523-1526 of the file): the rule says the roles the list draws now. Then the request can show what To do 11 asks: screenshots of the program editor before the change and after it, in the computer layout (a window of 1600 × 1000) and in the phone layout at a page area 360 px wide, in states as alike as can be — a program with several groups and rules, the rows with the signs of a map run, and an open window of a rule; after the change also a rule and a group with a joined condition, a bracket among its parts, and the window of a rule while such a condition is composed; also a condition three brackets deep at 360 px, and the controls „W nawias” and the arrows of a row at work. The screenshots "before" are taken from the base commit 2db16d16, in a worktree of it under the slice's directory for working copies, made and removed as the dispatch's paragraph on working copies gives; those "after" from the slice's head; the state of the game "before" may be composed as `zrodlo/stan-przed.mjs` of the mockup composed it. Each is pushed as D-418 and D-419 give, to the directory `loop2/warunki-i-laczniki-regul/` of the repository `mariusznazar/screenshots` on its branch `loop2/warunki-i-laczniki-regul`, beside those Slice 12 pushed. The report gives for each screenshot its link, the commit, the screen, the layout and the state, pairs before and after side by side, ready for the description of the request; beyond the rule of the styleguide it changes no file.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:49-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:62-66` To do; Acceptance criteria ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:87-91` Questions to settle ·
  `foundations/decisions.md:1692-1720` D-418; D-419 · `foundations/decisions.md:5627-5646` D-396 ·
  `guidelines/styleguide-browser-view.md:1463-1547` Program editor · `src/browser/view/rule-list.tsx` ·
  `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · the mockup's
  zrodlo/stan-przed.mjs in .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root), read only
- **Model:** same — it writes a rule of the styleguide from the screens built, beside taking the screenshots
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `gh api repos/mariusznazar/screenshots/branches/loop2/warunki-i-laczniki-regul` answers with the branch ·
  each link of the report, opened with `?raw=true`, gives the picture it names
- **Depends on:** Slice 13

## Coverage

| What the task requires | Slices or entries |
|---|---|
| Outcome: the player composes the condition of a rule and of a group from several conditions joined by AND and OR, with brackets, has the condition „mam co najmniej N sztuk”, and the editor reads more clearly, also at 360 px | Slices 2 to 14 |
| To do 1 — the condition as a list with one connective, a bracket as a list in a list, any depth; the check refuses an empty list and nothing that only reads oddly; a program too deep refused, never a crash; creature rules keep one condition | Foundation entries, row 1; Slices 4, 5, 6 and 7 (the load and the reader at the boundary) |
| To do 2 — the field „Warunek” as a list in the window, its controls, its order of fields, the bounds of the decisions list | Foundation entries, rows 10, 11 and 12; Slices 8, 9, 10 and 11 |
| To do 3 — the row and the header in lines; the chronicle and the end window in one string from one function | Foundation entries, row 11; Slices 5 (the one string), 8 (its tests in the chronicle and the end window) and 12 (the lines); walked in Slice 10 |
| To do 4 — the pick and the signs by the whole condition; a part outside the repertoire passes over the whole rule or group | Foundation entries, rows 6 and 7; Slices 4 and 5; walked in Slice 10 |
| To do 5 — the condition „Mam co najmniej”: its words, numbers, target, start, reveal, place and greyed cell | Foundation entries, rows 3, 4, 5, 8 and 9; Slices 2 and 3 |
| To do 6 — the whole editor reads more clearly, after the mockup and its three hints | Slices 9 to 13 |
| To do 7 — 360 px with no scroll to the side, nothing over a frame, 48 × 48 px targets, depth unlimited, the indent stopping | Slices 9 to 13 (each with the measurement at 360 px), the stop of the indent in Slice 10; Slice 14 (the screenshot of three brackets) |
| To do 8 — the programs of a previous save pulled after the change; D-401's sentence where the shape needs it | Foundation entries, row 14 (none needed, Choice „no D-401 sentence”); Slice 7 |
| To do 9 — the new entry, D-376, D-23, D-288, D-290, the glossary, the word „condition”, `program-closed-lists`, the test quoting D-288 | Foundation entries, rows 1 to 13; Slices 2 and 6 (`program-closed-lists`), Slice 11 (the test of the window) |
| To do 10 — the rules "Program editor" and "The window of a rule and of a rule group" of the styleguide, the example "Bad" narrowed | Slices 11 and 14 |
| To do 11 — screenshots before and after, both layouts, alike states, the extra ones of the mockup's verdict and of the controls | Slice 12 (one line against two), Slice 14 (the rest) |
| Acceptance criterion — Mariusz judges the editor more readable on the screenshots | Slice 14, for the human at the request |
| The request says: a new „Zawsze” in a list „którykolwiek”; a move of a row zeroes the streak and the count; D-401 needs no sentence; D-376 in the cycle's words; each departure from the mockup | the reports of Slices 7 to 13 and of the foundation step, which the orchestrator puts into the description |
| *Settlements to record*, row 1 | Foundation entries, row 1 |
| *Settlements to record*, row 2 | Foundation entries, row 11 |
| *Settlements to record*, row 3 | Foundation entries, row 10 |
| *Settlements to record*, row 4 | Foundation entries, row 11 |
| *Settlements to record*, row 5 | Slice 2 (the data, Choice „the new kind”) |
| *Settlements to record*, row 6 | Foundation entries, row 3 |
| *Settlements to record*, row 7 | Foundation entries, row 9 |
| *Settlements to record*, row 8 | Foundation entries, row 4 |
| *Settlements to record*, row 9 | Foundation entries, row 5 |
| *Settlements to record*, row 10 | Foundation entries, row 6 |
| *Settlements to record*, row 11 | Foundation entries, row 7 |
| *Settlements to record*, row 12 | Foundation entries, row 14; Slice 7 |
| *Settlements to record*, row 13 | Foundation entries, row 8 |
| *Settlements to record*, row 19 | Foundation entries, row 12 |
| *Questions carried to cycle* — the shape of the condition and the new version | Choices „one stored form”, „depth bound” and „the edits of a joined condition”; Slices 4, 5, 7 and 8 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| „one stored form”: The condition of a program rule and of a rule group is a condition of the closed list, stored as today, or a list `{ connective, parts }` whose `connective` is `all` („wszystkie”) or `any` („którykolwiek”) and whose `parts` are conditions of the closed list or such lists, its keys always in that order. At the top a condition of one row is that condition itself, never a list of it; a list at the top holds two parts or more, or one part that is itself a list. A list within a list is a bracket and holds one part or more. The check refuses an empty list, a top list of one condition of the closed list, a connective outside the data and a list deeper than the bound, and it rewrites nothing, so the editor stores only what the check gives back unchanged. | a list at every level, a condition of one row stored as a list of one — every saved program, every reference program and the reader of a previous save change, the old programs need a translation (D-401) and the reference programs a full `progression` measurement; the check flattening a list of one — the saved game refuses a program the check rewrites, so the game would start anew | the shape stands in the saved game: changing it later raises the version again |
| „connectives in the data”: The two connectives stand in `src/browser/sim/data/conditions.ts` as a list of their own beside `CONDITIONS`, not in it, each with the label of its half of the switch („wszystkie”, „którykolwiek”) and its word at the start of a line of a row („i”, „lub”); `program-closed-lists` keeps its words, and its test gains a kind the data do not list nested in a list. | new words of `program-closed-lists` and of its test through `record-invariant` — an entry more for the same truth | a reader of the invariant may miss that a list has no kind; its test shows it |
| „the new kind”: „Mam co najmniej” is the kind `itemAtLeast` of `CONDITIONS`: label „Mam co najmniej”, description „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.”, unit „szt.”, numbers from 1 to 50 on a step of 1, 1 at first, `defaultItem` Patyk (`stick`), revealed by the first piece of an item some recipe uses (`ingredientCollected`, the event of „Wytwórz”), in the section of „Zapas poniżej” at the place right after it, the conditions after it in that section one place on; it names an item of the backpack as „Zapas poniżej” does, and holds while the count of that item in the backpack is at the number or above it. | another identifier — none considered beyond the name | a rename of an identifier of the saved game, which raises the version |
| „depth bound”: The check refuses a condition whose lists stand more than 100 deep, the top list counting as the first, with the error of the check and never another; the bound is one exported constant of `src/browser/sim/programs.ts`, and an edit of the editor that would cross it changes nothing. | no bound, every function walking the tree by recursion — a crafted or pulled program deep enough overflows the stack and throws where a refusal is due (To do 1); a bound shown to the player as a limit of „+ nawias” — the task keeps the depth unlimited | a player a hundred brackets deep finds „+ nawias” doing nothing; the request names the bound |
| „no D-401 sentence”: An old condition is a condition of the closed list, which the shape takes as it stands, so the reader of a previous save translates no condition and D-401 gets no sentence; settlement 12 is met by a test, and the request says so (To do 8). | a sentence of D-401 on a translation that does nothing | none known; the test of Slice 7 shows the old programs read |
| „reference programs unchanged”: `tests/sim/reference-programs.mjs` stays as it is, since its conditions of one row are conditions of the closed list in the stored form, so no slice changes it and no full `progression` measurement is due before the merge; programs that use the new things are tasks 9 and 10 (*Out of scope*). | rewriting the reference programs to the new shape — a full measurement for no change of play | where a slice does change that file after all, the orchestrator runs the full measurement before the merge |
| „move first”: Before any slice adds to them, Slice 1 moves out of `src/browser/view/program-editor.ts`, which stands at 793 of the 800 lines D-425 allows a file, the functions that build and change a condition and those that word a rule, and out of `src/browser/view/rule-panel.tsx`, 727 lines with `RulePanelView` at 182 of the 200 a function may hold, the grid of a pick and the number row, with no change of behaviour. | each slice splitting a file when it crosses the line — the split would stand inside a change of behaviour, where a review cannot tell the moved code from the new | a move that a later slice finds cut in the wrong place; a second move |
| „the edits of a joined condition”: „+ warunek” appends to a list a row „Zawsze”, and at a condition of one row makes of it a top list „wszystkie” holding that row and „Zawsze”. „+ nawias” appends to a list a bracket holding one row „Zawsze”, its connective the other one than that of the list it stands in, a condition of one row counting as a list „wszystkie”. „W nawias” at a row puts it into a new bracket of that row alone, its connective the other one than that of its list; at a list of two parts or more — the whole condition or a bracket — it puts that list into a new list holding it alone, its connective the other one than that of the list taken in. An arrow moves a row one place within its list, past a bracket whole, never into it, and stands off at the ends of its list; a bracket has no arrows of its own. „Usuń” at a row takes it out; „Usuń nawias” takes a bracket out with what it holds; a bracket whose last part goes goes with it; a top list left with one condition of the closed list leaves that condition standing alone; the only row of a condition of one row cannot be deleted, its „Usuń” standing off. The switch „wszystkie / którykolwiek” stands at a list of two parts or more and nowhere else. An edit after which the stored condition would be what it was changes nothing, so no act that leaves the condition reading the same is a change of the rule; every other edit is one, a move of a row included. | the last row of the whole condition turned into „Zawsze” by its „Usuń” — on a rule „Zawsze → …” the act changes nothing and would stand off all the same; „W nawias” for a row and for the whole condition alone, no bracket taken in — two controls where one serves every list; arrows on a bracket — a control more on each bracket, where moving the rows around it moves it | the controls of the window and their tests change with the edits; their look stays the slices' |
| „no dashed look”: „+ warunek”, „+ nawias” and „+ reguła” take the look D-44 gives them, not the dashed look of the mockup, which D-44 and the styleguide give to „+ postać” alone. | the dashed look of the mockup — a change of D-44 the task does not carry | the look departs from the accepted mockup; the request names it, and a change of D-44 can follow |
| „new tests in new files”: the behaviour each slice adds is tested in a new test file, and an existing test file changes only where its expectation or its quotation of a decision breaks, so that no slice reads the longest test files whole. | the new cases in the files of their subject, `tests/sim/conditions.test.mjs`, `tests/view/program-editor.test.mjs`, `tests/view/rule-editor.test.mjs` — slices over the measure of reading | the tests of one subject stand in two files |
| „one-string sentence in Slice 5”: the one-string sentence of a joined condition comes with the change of the type, as the one function the chronicle and the end window read, and Slice 8 tests it where they read it; the lines of the list come in Slice 12 from the same file. | the sentence left to Slice 12 — the build of Slice 5 needs a sentence of a list, and a stand-in would be replaced | none known |
