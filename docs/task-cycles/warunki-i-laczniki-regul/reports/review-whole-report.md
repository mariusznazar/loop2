FAIL de129b92e4f614befe8e6192cc26b3d38579d0d7

# Review of the whole change — warunki-i-laczniki-regul

Range 2db16d16..de129b92 (20 commits, 42 files), reviewed in the worktree
`the task's worktree`. `git rev-parse HEAD` gave
de129b92e4f614befe8e6192cc26b3d38579d0d7; `.the-way` stands at c81d2fa3, the commit the gitlink records.

Counts: 1 blocking finding (Important), 15 Minor findings, 1 out-of-scope note.

## Findings

### Critical

none

### Important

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

### Minor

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

### Out of scope

- **(slice 7 review, out of scope, now resolved)** `tests/sim/craft-and-tend.test.mjs:809` failed at
  the head and base of slice 7 because Slice 2 made the first moss bring „Mam co najmniej”. Slice 8
  (8be98b54) changed its expectation to the one D-121 gives („The same event brings the condition
  „Mam co najmniej”.”), and the orchestrator's Node run at de129b92 passed 4550 of 4550. No finding
  remains; noted so the cycle can close the slice-7 item.
- StrykerJS left three survivors in lines this range did not change, inside the ranges I gave it:
  `src/browser/sim/understanding.ts:376` (`undiscoveredPart`, an undiscovered action kind),
  `:738` and `:739` (`chillRuleGroupName`, `atChill` and the minutes of exploring). Outside the task;
  `reports/review-whole-stryker.txt`.

## The other survivors of StrykerJS, classified

`reports/review-whole-stryker.txt`, 224 mutants, 211 killed, 13 survived:
- `src/browser/sim/understanding.ts:226` — real gap, Minor 1 above.
- `src/browser/sim/understanding.ts:229` (`itemBelow || itemAtLeast` → `true`) — equivalent: with the
  kind held and the condition outside the repertoire only `hereBelow`, `itemBelow` and `itemAtLeast`
  reach the line, and `hereBelow` returned on the line above.
- `src/browser/sim/program.ts:886` (`throughWinner && winner !== null` → `false` at the group loop) —
  equivalent: the inner loop breaks on the same test, and a group after the winner changes no winner.
- `src/browser/sim/programs.ts:187, 223, 228, 231, 253, 395, 402` (the texts of `ProgramCheckError`) —
  not worth holding: the refusal is held, its words are no requirement.
- `src/browser/sim/understanding.ts:376, 738, 739` — out of the range's lines, above.

## Mismatches the orchestrator passed on, judged

- Slice 2, `tests/sim/discovery.test.mjs` changed outside *Change*: the rows of the first gathered
  stick, berry, fibre, herb and stone and two known states take `itemAtLeast`, the cause D-121's new
  sentence; meets "Changing an existing test" (cause and source named). No finding.
- Slices 4 and 5, `stryker.config.json`: the new test files listed, as `mutation-test-selection`
  requires (Slice 6 added the one Slice 2 left out). No finding.
- Slice 5, `balance/describe.mjs`: Minor 2.
- Slice 6, guidelines of its *Read* unopened: judged against `guidelines/testing.md` and
  `guidelines/coding.md` here — Minor 5; the reformatting of `tests/invariants/test_program_closed_lists.py`
  touches only lines Slice 2 had added without Ruff, so it is no reformat of older code.
- Slice 8, no `condition-tree-edits.ts`: `src/browser/view/condition-edits.ts` stands at 477 lines and
  the size test passes; the plan sent the file there only past a threshold. No finding.
- Slice 11, `src/browser/view/rule-panel.tsx`, D-44 and `src/browser/styles.css` outside *Change*: the
  wiring is needed for the controls; D-44 gains „So are „Usuń warunek” and „Usuń nawias” (D-288).”,
  marked the cycle's, and lost „„Nie pamiętam hasła” and „Ustaw nowe hasło” included,” to stay under
  the 600 words of binding sentences — the meaning stays, since both forms are among „every form”
  (see Declined to judge).
- Slice 12, the two comments: Minor 6. Slice 13, measured over the reading limit: no effect found.
  Slice 14, the comment of 148 px: Minor 3.

## Walks (WAY-406)

Each requirement a slice left to a later one has a case and a verdict or a reason: Slice 2 → 3
(To do 5; the greyed cell, the chronicle and end-window line and the pick of unknown items left
unchecked in the running game by Slice 3 with reasons, held by unit tests); Slices 5, 8, 9 → 10
(To do 1, 3, 4 walked in Slice 10: the joined condition built, the character acting by it, the signs,
the chronicle and the end window; the amber „jeszcze nieodkryte: {nazwa}” left unchecked with a reason
— the state held the full Understanding — and held by `tests/sim/joined-program.test.mjs:251`); Slice 9
→ 10 (To do 7 three brackets deep, walked); Slices 12, 13, 14 walked To do 3, 6, 7, 10 and 11. The
walks' judgments that the slices alter what a user sees agree with the change.

## Against the task

- To do 1: the check refuses an empty list, a top list of one condition, a connective outside the data
  and a list over 100 deep, and takes a bracket of the same connective, „Zawsze”, a repeated and a
  contradictory condition (`tests/sim/condition-tree.test.mjs:58-139`); creature rules keep `Condition`
  (`src/browser/sim/combat.ts:43-56`). Met.
- To do 2: switch, rows, „+ warunek”, „+ nawias”, „W nawias” of a row and of a list, arrows, „Usuń
  warunek”, „Usuń nawias”, focus after a deletion, the window opening on the first row and going on to
  the action, every control at 48 × 48 px (measured by Slices 9–11). Met, but for Minors 7 and 9.
- To do 3: lines in the row and the header; the chronicle and the end window from `ruleSentence` /
  `conditionSentence` in one string (`src/browser/view/rule-sentence.ts:85-95`). Met, but for
  Important 1 (the entry's words).
- To do 4: `judgeProgram` judges the whole condition; a part outside the repertoire passes over the
  whole rule or group (`src/browser/sim/program.ts:844-905`, `src/browser/sim/understanding.ts:206-250`).
  Met, but for the gap of Minor 1.
- To do 5: data row, numbers, start item, reveal, place, greyed cell (Slices 2 and 3). Met.
- To do 6, 7, 11: the mockup's direction taken with named departures (reports of Slices 9–13), the
  stop of the indent measured at 360 px, screenshots before and after on `mariusznazar/screenshots`
  (`reports/executor-14-report.md`). The acceptance criterion is the human's.
- To do 8: the reader takes an old condition as it stands; D-401 gets no sentence (plan row 14,
  `tests/sim/previous-programs.test.mjs`). Met.
- To do 9: D-491 written; D-23, D-121, D-126, D-127, D-288, D-289, D-290, D-306, D-376, D-423 and the
  glossary entry „program rule” changed; `program-closed-lists` and `program-rule-pick` keep their
  words, their tests reach a list; the test of `tests/view/rule-window.test.mjs` follows the new D-288
  sentence; D-376 carries the cycle's words, marked in `reports/foundation-report.md`. Met, but for
  Important 1.
- To do 10: the two rules of the styleguide rewritten, the example "Bad" narrowed. Met.
- *Settlements to record*, rows 1–13 and 19: each stands in its entry or in the data
  (`src/browser/sim/data/conditions.ts:140-153` for row 5). Met.
- Trust boundary (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`): the check
  bounds its recursion before reading parts (`src/browser/sim/programs.ts:215-238`), refuses with
  `ProgramCheckError` alone, drops keys beside `connective` and `parts` (so the load's `matches`
  refuses them as shape), and visits holes (`Array.from`); the load and the reader are tested with
  lists 100, 101 and far deeper. No finding beyond Minors 13 and 14.
- Operation that cannot be undone: the only change of `src/browser/sim/saved-game.ts` is
  `SAVED_GAME_VERSION` 20 → 21 and its comment; no server, deployment or migration file changed. The
  change only prepares the discard of version-20 saves at the deploy that follows the merge (D-206),
  and the reader of a previous save reads version 20 and 21.
- Reserved choices: none taken (no dependency, `package.json` and `package-lock.json` unchanged).
- Code made for a test: none found.
- Screenshots among the commits: none (no image file in the range).
- Changed invariant tests: `tests/invariants/test_program_closed_lists.py`,
  `tests/invariants/test_program_rule_pick.py`, `tests/invariants/test_simulation_inputs.py`.
- Structure: `python -B .the-way/task-cycle/change_file_sizes.py 2db16d16 de129b92` (exit 0): the
  largest growth `src/browser/view/condition-field.tsx` 679 (new), `src/browser/program-panel.css`
  693 → 1003, `src/browser/sim/programs.ts` 926 → 1016, `src/browser/view/rule-panel.tsx` 882 → 729,
  `src/browser/view/program-editor.ts` 1020 → 773. The invariant `function-and-file-size` is not marked
  violated, and its test passes at the head (below), so the change pushed nothing over a threshold;
  no finding of structure.

## Declined to judge

- The pairs of examples „until a test holds …” left in D-121, D-126, D-127, D-288, D-289, D-290,
  D-306, D-423 and D-491, which now stand beside tests holding those sentences — the cycle's return
  step removes them, as `reports/foundation-report.md` hands on; not a slice's work.
- The trimming of D-44's second paragraph to keep its binding sentences under 600 words — the meaning
  stays and the executor of Slice 11 puts it before the human; whether to accept the words is the
  human's at the merge.
- The editor's bound of 100 lists against To do 1 („Edytor nie ogranicza głębokości nawiasów”) — the
  plan's Choice „depth bound”, and D-491 carries the qualification („A condition nested so deep that
  the game does not read it is refused …”); the request is to name the bound.
- The colour of the bracket's line (`text-label`) beside „(” in the colour of the condition, against
  the styleguide's rule "A line at a text takes the colour of that text" — the line marks a level of
  the structure, not a text set apart; a matter of taste with no consequence for the player found.
- Firefox, Edge and a real phone — D-396 leaves them to a person.

## Checks run

| Command or method | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD`; `git ls-files --stage -- .the-way` | 0 | de129b92; c81d2fa3 both |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, head) | 0 | 0 error, 0 warn, 126 info |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 2db16d16 de129b92` | 0 | table, 42 files, +5939 lines |
| `npm test -- tests/quality/test_function_and_file_size.py` (16:11:15–16:11:24) | 0 | 2 tests OK at the head |
| `python -B .the-way/elements/common/decision_index.py --output … --sections`, then with the five sections, four parts and 32 decisions named below | 0 | index: 78 in full, 351 by heading |
| StrykerJS on the changed lines of `program.ts`, `programs.ts`, `understanding.ts` (command in `reports/review-whole-stryker.txt`), 16:13:33–16:20:05 | 0 | 224 mutants, 211 killed, 13 survived, classified above |
| Reading of the code: `src/browser/sim/*` diff whole; `condition-edits.ts`, `condition-field.tsx`, `rule-sentence.ts` whole; diffs of `rule-panel.tsx`, `rule-list.tsx`, `styles.css`, `program-panel.css` (searched for literal values: none) | — | Important 1, Minors 1–9 |
| Not run: the base run of the size test (the head passes and the invariant is not violated, so nothing at the head can be pushed over a threshold); the Node and quality tests (the orchestrator ran them at de129b92: 4550 of 4550, and every file of `tests/quality/`, pass); the full `npm test` and the full `progression` measurement (the dispatch forbids both; `tests/sim/reference-programs.mjs` is unchanged, so no measurement is due) | — | — |

No check ran longer than 15 minutes; StrykerJS ran 6 min 15 s with `concurrency` 4 of
`stryker.config.json`, on a computer with 20 cores.

## Reaches beyond the dispatch

- `balance/describe.mjs` whole and `balance/cli.mjs` by search: whether the balance instrument reads a
  program condition (Minor 2). `guidelines/coding-balance-instrument.md` read by its headings only.
- `src/browser/sim/combat.ts:40-60`: whether creature rules or the program's combat pick read
  `conditionHolds`.
- `src/browser/view/program-editor.ts:650-680`: `conditionFields` and `ruleFields` on a list.
- `tests/sim/condition-tree.test.mjs:1-195`, test names of the new test files, the diff of
  `tests/invariants/test_program_closed_lists.py`, `tests/sim/program.test.mjs:295-340`,
  `tests/view/condition-window.test.mjs:1262-1275`, `tests/view/condition-lines.test.mjs:222-232`,
  `tests/sim/saved-game.test.mjs:2935-2960`: the tests behind the findings.
- `.the-way/task-cycle/skill/foundation_step.md:20-60`: where the mark `the cycle's` of D-376 stands
  (in the writer's report, not in the log).
- The user's rule file for scripts, before the shell scripts of this review.

## Working copies

- `.runs/review-whole/` in the reviewed worktree held the decision index and its section list, the
  word diff of `foundations/`, the diff of the styleguide, the extract of the twelve changed decisions,
  the logs of the size test, the foundation check and StrykerJS. What the report needs is kept as
  `reports/review-whole-stryker.txt`; the directory was removed.
- StrykerJS made its sandbox under `.stryker-tmp/` and removed it itself, and wrote
  `.runs/stryker/mutation.json`, the tool's own output, which stays as the testing guidelines give.
- `npm test` rebuilt `dist/`, the product's own build output. No tracked file changed.

## Unread material

12 decisions of the index read whole: D-23, D-44, D-121, D-126, D-127, D-288, D-289, D-290, D-306,
D-376, D-423, D-491 (those the change writes). The other 66 listed in full were read by their binding
sentences in the index; the 351 listed by heading were run through. Of those bearing on the change
and not read whole: D-40 and D-279 (bear on Minor 8 and the declined colour question), D-308 and D-310
(signs and reasons; binding sentences read), D-93, D-131, D-342 (resets and the chronicle; binding
sentences read), D-396 (binding sentences read), D-206 and D-401 (binding sentences read).

Guideline files not read whole:
- `guidelines/styleguide-browser-view.md`: read the diff of the range whole, lines 12-66 (Roles),
  862-917 (a line at a text, a typed name, focus) and 1600-1668 (the window); not read: 67-861 but the
  diff, 918-1462, 1669-2584 (other screens, hints, scene, body row, Siedziba, chronicle, end window,
  accounts, examples).
- `guidelines/coding-browser-module.md`: lines 1-245 (files and rules) read; 246-435 (examples) not.
- `guidelines/testing.md`: read whole but the long rows 178, 185, 191, 193 and 241 of the tables,
  read by their first 200 characters, and rows 176-177, read through the diff.
- `guidelines/coding-saved-game.md`: read whole, one long line cut at 600 characters.
- `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`:
  read whole.
- Invariants of the touched parts: only `function-and-file-size` read whole; `program-closed-lists`,
  `program-rule-pick`, `save-version` and `previous-save-programs-reader` read through the diff, the
  tests and the slice-7 review, not whole. Glossary: „program rule” through the diff only.
- Part map: the entries browser-view, simulation, build-tools, product-foundation and test-helpers
  read whole.

## Searches not found or unclear

- The mark `the cycle's` of D-376, which To do 9 asks: not in `foundations/decisions.md`; found in
  `reports/foundation-report.md`, which is where `.the-way/task-cycle/skill/foundation_step.md` puts it.
- No slice of the plan names `balance/describe.mjs`; no test of `tests/balance/` feeds it a list.
- No test asserts the reason of a rule whose condition kind with a target is undiscovered (Minor 1).
