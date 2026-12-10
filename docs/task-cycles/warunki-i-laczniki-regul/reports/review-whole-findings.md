# Findings of the review of the whole change (range 2db16d16..de129b92), in the reviewer's words

## Blocking

1. **D-288 says a list in a list and a bracket of a row stand indented with no qualification, while
   the code stops the indent after the fourth list and draws deeper brackets with no further indent
   (WAY-263).**
   - Places: `foundations/decisions.md` D-288, second paragraph („In the window of a rule and of a
     rule group the field „Warunek” is a list: … a list within a list standing indented with a line at
     its left.”), third paragraph („… a bracket indented and in parentheses …”) and its *Verification*
     example under *violates*: „a bracket of the field „Warunek” drawn with no indent”.
     Code: `src/browser/view/condition-field.tsx:120-129` (`INDENTED_LEVELS = 4`, `pastIndent`),
     `src/browser/view/condition-field.tsx:595-608` (class `condition-deep`, label „poziom {n}”),
     `src/browser/program-panel.css:789-815` (`.condition-item-deep`, `.condition-deep` pulled back by
     its own padding and line so that it stands at the indent of its parent);
     `src/browser/view/rule-list.tsx:283-290` and `src/browser/view/rule-sentence.ts:139-160`
     (`INDENTED_LISTS = 4`, `conditionLines(condition, columns)`: a deeper bracket shares the columns of
     the one it is in).
   - What is wrong: a fifth list and every deeper one is drawn at the indent of the list it is in, its
     line on that list's line — set in no further than its parent. That is exactly what the entry's
     own *violates* example names („a bracket … drawn with no indent”), and what the binding sentences
     („a list within a list standing indented”, „a bracket indented”) rule out, since the entry gives
     no level past which the indent stops. The behaviour itself is what the task asks: To do 7, „od
     pewnego poziomu wcięcie przestaje rosnąć, a od którego i jak gracz widzi wtedy głębokość, ustala
     cykl”, and the styleguide's rules, rewritten in this range, carry the stop
     (`guidelines/styleguide-browser-view.md`, rule "Program editor", the bullet „Linie warunku …”:
     „Kolumny dochodzą do czwartej listy …”; rule "The window of a rule and of a rule group", „Pole
     „Warunek””: „Wcięcie rośnie do czwartej listy …”). The decision the change writes states the
     rule more broadly than the code and the guideline do.
   - Why it matters: D-288 is binding and is the entry a later change reads; a reader who follows it
     either takes the stop for a fault and indents every level (which the slice's measurement shows
     crosses the frame at 360 px from the fifth list on, D-396), or cannot tell from the foundation
     that the stop is settled. The test that holds the stop quotes the unqualified sentence while
     asserting the opposite at depth: `tests/view/condition-window.test.mjs:1268-1269`
     (test „the indent of a list in a list grows to the fourth list and no further; a deeper list
     stands at the indent of the list it is in …”, line `decision: D-288 "… a list within a list
     standing indented with a line at its left."`).
   - Evidence: the lines above; `npm test -- tests/view/condition-window.test.mjs` passes (orchestrator
     run at de129b92), so the stop is held by a test that cites a sentence without it.
   - What would meet it: D-288 written through the project skill `the-way-record-decision` with the
     qualification the code and the styleguide carry — the indent of the window and the columns of the
     list grow to the fourth list, the whole condition counting as the first, and a deeper list stands
     at the indent of the one it is in, its depth shown by „poziom {n}” in the window and by „(” on the
     list — and its *violates* example narrowed to the levels that are set in; the request shows the
     words as the cycle's.
   - Slice: spans the plan's *Foundation entries* (be8dff7a, which wrote the sentences), Slice 10
     (2ae116f5, the stop in the window) and Slice 12 (a1ad1414, the stop on the list); neither slice
     carried the qualification back into D-288.
   - Contradiction: yes — D-288 (its binding sentences on the indent of a list in a list and of a
     bracket, and its *Verification* example „a bracket of the field „Warunek” drawn with no indent”).

## Minor, within the task

Each lies within the task unless it says otherwise.

1. **The name a part outside the repertoire gives is not tested where the kind itself is
   undiscovered.** `src/browser/sim/understanding.ts:226` (`lackedByCondition`): StrykerJS's mutant
   `if (repertoire.conditions.includes(condition.kind))` → `if (true)` survived
   (`reports/review-whole-stryker.txt`). Under it a rule „Zapas poniżej 8 szt. · Patyk” (or „Mam co
   najmniej …”, „Tu leży mniej niż …”) whose condition kind is not yet discovered would read
   „jeszcze nieodkryte: Patyk” instead of „jeszcze nieodkryte: Zapas poniżej” (D-310, To do 4: the
   first part outside the repertoire in reading order, the condition before its target). No test of
   `tests/sim/condition-tree.test.mjs` (test at :309) or `tests/sim/joined-program.test.mjs` (:251)
   puts a kind with a target outside the repertoire. A real gap of a required behaviour, hence an
   assertion is due; Minor because the code is right today. Slice 4 (7b748c7d).
2. **`balance/describe.mjs` cannot word a condition of several.** `balance/describe.mjs:28-39`
   (`conditionText`) reads `condition.kind` and throws „describe: the data holds no condition
   undefined” on a list, while its header (lines 1-5) says „A program of the game's shape
   (src/browser/sim/types.ts) comes in”. Today only the reference programs reach it
   (`balance/cli.mjs:488`), and none holds a list, so nothing fails; the first reference program with
   a list (tasks 9 and 10 of the plan) makes `programs` of the balance instrument throw. Named by the
   executor of Slice 5 and left by every slice; it comes from no slice — a gap of the plan, whose
   *Change* lists never named `balance/`. At the edge of the task: the task changes the shape every
   reader of a program condition reads, but the reference programs are out of its scope.
3. **A stale measurement in a comment.** `src/browser/view/rule-list.tsx:283-290` says the text of the
   fourth list keeps 148 px at 360 px and a fifth 120 px; at de129b92 the fourth keeps 140 px (the
   executor of Slice 14 measured 224, 196, 168, 140 px, `reports/executor-14-widths-probe.js`), so a
   fifth would keep about 112 px. The limit of four still holds (140 px over „Przeciwnik ma poniżej”,
   133 px). Made stale by Slice 13 (eda91692).
4. **A count in an invariant test's docstring.** `tests/invariants/test_program_closed_lists.py:35`
   still says „including all ten condition kinds on groups”; Slice 2 (dace0726) made them eleven and
   changed the docstring of `group_programs` (:525) to „eleven”, not this one.
5. **A `decision:` line that quotes what its test does not hold.**
   `tests/sim/program.test.mjs:306`, test „program identities are unique positive integers below the
   next identity counters”, now quotes D-23 „Rule groups stand one level deep, and the player has no
   way to carry out a character's action by hand”; the test checks identities and counters and holds
   neither clause (the executor of Slice 6 says so in its report). A reader of the line takes the
   sentence as tested here. Slice 6 (fc2e8aea).
6. **Two comments still call a rule's row one sentence.** `src/browser/view/chronicle-entries.ts:77`
   („A rule's row as one sentence: „{condition} → {action}””) and
   `tests/view/chronicle-entries.test.mjs:5`; the row is drawn in lines since Slice 12 (a1ad1414),
   whose executor named both and left them.
7. **A bracket that holds the whole condition cannot be taken off.** „W nawias” of a lone row
   (`src/browser/view/condition-edits.ts:386-407`, never off: `src/browser/view/condition-field.tsx:514-518`)
   or of the whole condition gives a top list holding one bracket; its „Usuń nawias” then stands off
   (`condition-field.tsx:480-486`) and no other control unwraps it, so a player who pressed „W
   nawias” by mistake keeps the parentheses for good, or deletes the rows and picks them again. The
   rule acts the same, so only the reading suffers. The plan's Choice „the edits of a joined condition”
   gives no unwrap and the task asks for none (Questions carried to cycle only names the removal of a
   bracket as a change of the rule); the executor of Slice 8 named it. Slices 8 (8be98b54) and 11
   (54ca360d).
8. **The words of the connectives, „→” and the line of a bracket take `text-label`, whose meaning in
   the table Roles is „Nazwa pola albo sekcji, albo data” (D-40).** `src/browser/program-panel.css`
   (rules of `.condition-connective`, `.rule-line-cell`, `.rule-arrow`, the bracket's column line),
   documented in `guidelines/styleguide-browser-view.md`, rule "Program editor" („słowa łączników,
   „→” i numer w `text-label`”). The rule "Each role in its meaning" asks a new meaning of a role to go
   through its decision first. Minor: the same rows already held the number, the time and the count in
   `text-label` at the base, so the table already reads wider than its words, and the player sees the
   three steps of lightness the mockup asked for. Slices 9 (76d5af00), 12 (a1ad1414) and 13
   (eda91692).
9. **The pick under a row four or more lists deep is narrow on a phone.** At the fourth list the open
   part is about 180 px wide and its cells about 88 px, so descriptions under „Opisy” break inside
   words (`reports/executor-10-report.md`, "Problems as observed", screenshot
   `s10-telefon-przejscie-okno.png`). D-396 holds (no text over a frame, targets at 48 px); it reads
   worse than at the top, and the mockup's note gives the pick the whole width. Slice 9 (76d5af00,
   the pull-back by the column of the words alone).
10. **(slice 7 review, Minor 1, kept) The copy and its base of the version-21 document hold no joined
    group and no bracket.** `tests/sim/saved-game.test.mjs:2189-2229` (`joinedProgram`), applied at
    :2242-2243; the slice asked the document to hold them „in its programs, its copy and its base and
    the program of an earning loop”. The copy and base are read by the same `program` function as the
    programs (`src/browser/sim/saved-game.ts:1293-1294`), so no behaviour stays unchecked today. Slice 7
    (3e848792).
11. **(slice 7 review, Minor 2, kept) The version-20 program is read, not appended.**
    `tests/sim/previous-programs.test.mjs:398-412`: no `appendPrograms` follows the read, unlike the
    other „read and appended” cases (:944, :984, :1089), and the comment at :410-412 about version 20
    stands over the assertion for version 21. `appendPrograms` (`src/browser/sim/programs.ts`) takes
    the read program as it stands, so the read decides the content. Slice 7 (3e848792, 0735066e).
12. **(slice 7 review, Minor 3, kept) A test comment points at a document outside the foundation.**
    `tests/sim/saved-game.test.mjs:2945`: „The number 100 is the depth bound of the change's task”;
    `guidelines/testing.md:104-105` („Komentarz testu nie wskazuje dokumentu spoza fundamentu”). After
    the merge „the change's task” names nothing a reader can open. Slice 7 (3e848792).
13. **(slice 7 review, Minor 4, kept) The reader's hostile sweep does not reach a list of conditions,
    and the load's sweep does not assert that it does.** `tests/sim/previous-programs.test.mjs:1361-1382`
    sweeps `DOCUMENT` (:102-114), which holds no list; `tests/sim/saved-game.test.mjs:6173-6193` names
    no place inside a list among those its sweep must reach. Both use `checkProgram`, and the load's
    sweep walks lists today. Slice 7 (3e848792).
14. **(slice 7 review, Minor 5, kept) The trust-boundary rows of `guidelines/testing.md` do not name
    the new cases of the lists.** `guidelines/testing.md:176` (row of `src/browser/sim/saved-game.ts`)
    does not name „a bracket that stands more than 100 deep is refused whole as shape, one that stands
    100 deep loads” nor the `CRAFTED` entries of the lists; `:177` (row of
    `src/browser/sim/previous-programs.ts`) does not name „a program whose conditions stand over the
    bound is skipped and named, a bracket 100 deep is read, and nothing throws”, which carries
    `// invariant: previous-save-programs-reader`. A reviewer of a later change of the boundary reads
    the row to find the direct checks. The plan prescribed the text added; a defect all the same.
    Slice 7 (3e848792).
15. **(slice 7 review, Minor 6, kept) The version-21 document does not hold „Mam co najmniej” in its
    Understanding.** The document's `understanding.conditions` lacks `itemAtLeast`, so no saved-game
    test loads a document holding the condition where the new game puts it (D-386); the slice-7
    reviewer's probe (`reports/review-7-probes.md`, "probe-understanding") shows such a document loads.
    `guidelines/coding-saved-game.md` asks the current document to fill every optional branch; this is
    a value of a list, not a branch. Slice 7 (3e848792).
