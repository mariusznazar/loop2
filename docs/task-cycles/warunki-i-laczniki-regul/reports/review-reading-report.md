FAIL 1c39bdd2d2fcf3047fcc996969c39d42e240cc6e

# Review of a correction — reading of the neighbouring decisions whole — warunki-i-laczniki-regul

Range 2db16d16..1c39bdd2, read in a worktree of 1c39bdd2 of my own
(`.runs/review-reading/wt`, `.the-way` initialized there at c81d2fa3, the commit the gitlink
records). The dispatch: remark 5 of the correction (`reports/correction-1-remarks.md`) — read whole
D-40, D-279, D-93, D-131, D-206, D-308, D-310, D-342, D-396 and D-401 of `foundations/decisions.md`
(each with its *Rationale*, *Rejected* and *Verification*) and judge the change against them, with
weight on a clash with their reasoning, since the next tasks write new lines of the chronicle, the
combat paragraph, the screen Postać and the colour roles.

Counts: 1 blocking finding (Important), 1 Minor finding within the task, 1 out-of-scope note.

## Remarks of the correction

- Remark 5 (read the neighbouring decisions whole): made by this review — all ten read whole at
  1c39bdd2 (D-206 lines 3896-3947, D-401 4306-4323, D-40 5105-5124, D-279 5596-5625, D-396
  5627-5646, D-131 5897-5935, D-93 8830-8891, D-308 10962-11045, D-310 11088-11131, D-342
  12681-12720). The diff of D-40 in the range read whole too: the change rewrote its first paragraph
  and its *Rationale*.
- Remarks 1-4: not judged here; the dispatch bounds this review to remark 5. 1c39bdd2 holds none of
  the correction's commits.

## Findings

### Critical

none

### Important

1. **The lines of a bracket take the text role `text-label`, which D-40 — rewritten by this change —
   gives to words alone, and D-279, cited for it, does not cover them.**
   - Places: `src/browser/program-panel.css:774-777` (`.condition-bracket`, the line at the left of
     a bracket in the window, `var(--text-label)`); `:436-438` (`.rule-line-cell + .rule-line-cell`,
     the line of a bracket's column in a rule's row and a group's header, `var(--text-label)`);
     `:808-814` (`.condition-deep`, the top and bottom lines of a list past the fourth, which with its
     left line draw „[”, `var(--text-label)`). The same column on the list holds „(” in the colour of
     the condition: `:431-434` (`.rule-line-cell.opens { color: inherit }`) under `:354-357`
     (`.rule-condition { color: var(--text) }`), `src/browser/view/rule-list.tsx:297-311`. The
     styleguide the change writes: `guidelines/styleguide-browser-view.md:1498-1500` („Kolumna
     nawiasu ma po lewej linię … w `text-label`, jak nawias w oknie (D-279); przy jego pierwszym
     warunku stoi w niej „(” w kolorze warunku”) and `:1688-1693` („Nawias … z linią po lewej w
     `text-label`, w kolorze słów łączników obok (D-279) … głębokość pokazują linie w `text-label` u jej
     góry i dołu”); the comments `program-panel.css:395-398`, `:714-717`, `:785-787`.
   - What is wrong: D-40, as this change rewrote it (`foundations/decisions.md:5107`), gives
     `text-label` „the name of a field or section, a date, or a word joining conditions, or a
     condition to an action, „i”, „lub” or „→””, and its new *Rationale* sentence accepts only that
     „`text-label` stands at words that are no name of a field and no date” (`:5123`). D-40 names
     every use of a text role at something that is no text one by one („though it is no text”, its
     paragraphs 2 and 3; „Accepted with it: a role of the kind text stands at something that is no
     text”), and its *violates* list holds the pattern of a role used for a line outside its meaning
     („`condition-unmet` used for the line between two sections”). A line of a bracket is in none of
     them. The code and the styleguide lean on D-279 instead, but D-279 gives a frame or a bar „drawn
     at a text to set it apart” „the colour of that text” (`:5598-5601`), and its *violates* example
     is a bar in one text role beside a sentence in another („the bar of the answer in
     `text-secondary` beside its sentence in `text`”). On the list the bracket's line stands in the
     column whose first line is „(” in `text`, and what it sets apart are the bracket's conditions,
     in `text`; by D-279 it would take `text`, not the colour of the words of the following lines.
     The top and bottom lines of a deeper list stand at no text at all: they draw a shape. The
     styleguide thus states D-279 more broadly than D-279 does („w kolorze słów łączników obok”), and
     the code gives a text role a use that the entry the change rewrote does not give it — the rule
     "Each role in its meaning" (`guidelines/styleguide-browser-view.md:62-66`) asks such a use to go
     through its decision first.
   - Why it matters: the player sees nothing wrong today. The cost falls on the next task in the
     queue, which writes the colour roles (task 2, screen Postać and colour roles): its agent reads
     D-40 and D-279 for the meaning of `text-label` and finds no line of a bracket in either, so it
     either "fixes" the line or carries the gap on, and its review can stop on it — the very
     question the review of the whole change set aside as taste. A changed value of `text-label`
     also moves these lines with no entry saying it should.
   - Evidence: the lines above; the binding sentences and the *Rationale* of D-40 and D-279 quoted
     above. No test holds the colour of any of these lines (`grep` of `tests/` for
     `condition-bracket`, `rule-line-cell`, `condition-deep` with a colour: none).
   - What would meet it: either D-40 gets, through `the-way-record-decision`, a clause naming the
     line of a bracket of a condition — in the window, in a rule's row and a group's header, and the
     top and bottom lines of a list past the fourth — in `text-label`, with its „Accepted with it”
     (a text role at a line, so a change of that role's value moves it), shown in the request as the
     cycle's words; or the lines take the colour of the text D-279 points to (`text`, or
     `currentColor` of the bracket's conditions). Either way the styleguide's two sentences stop
     citing D-279 for the colour of the words beside the line.
   - Contradiction: yes — D-40 (its first paragraph and *Rationale* as this change rewrote them, and
     the styleguide rule "Each role in its meaning" that rests on it) and D-279 (its binding sentence
     „takes the colour of that text”, cited by the code for a line that does not stand at a text of
     that colour).

### Minor

1. **The new part of D-40's binding sentence — „i”, „lub” and „→” in `text-label` — has neither a test
   nor an example.** D-40's *Verification* (`foundations/decisions.md:5118-5120`) still holds
   „the date of a row written in `text-label`” and nothing on the words of a connective; no test of
   `tests/view/` reads the colour of `.condition-connective`, `.rule-line-cell` or `.rule-arrow`
   (`grep` above; `tests/view/condition-lines.test.mjs` and `tests/view/rule-editor.test.mjs:251`
   read their text only). The base gave this part nothing, so WAY-419 does not make it blocking; but
   task 2 changes the colour roles next, and moving these words to another role would fail no check.
   A complies example („the words „i”, „lub” and „→” of a rule's row in `text-label`, the condition in
   `text` and the action in `text-strong`”) or a test through the real stylesheet would hold it.

### Out of scope

1. **The combat paragraph writes „Mam co najmniej” without its item.** Beyond the task: creature
   rules keep one condition and the data give none of them this kind. `src/browser/view/combat-line.ts:60-69`
   (`conditionText`) names an item only for `hereBelow` and `itemBelow`; the change added
   `itemAtLeast` to the type `Condition` that creature rules share
   (`src/browser/sim/data/creatures.ts:6`), so a creature rule with it would read „Mam co najmniej 5
   szt.” with no item, and with no decimal comma or „·” unlike the rule sentence of
   `src/browser/view/rule-sentence.ts:60-78`. Task 7 rewrites the combat paragraph; it is the place
   to take it up.

## Reading of the ten decisions against the change

What each decision's reasoning asks of the change, and what the change does; none but D-40 and
D-279 gives a finding.

- **D-206** — version raised to 21 (`src/browser/sim/saved-game.ts:129-133`), a document of another
  version discarded as before. Its *Rationale* asks the choice to be looked at again „when a release
  that changes the shape of the save is planned after players other than the game's author hold
  saved game states on the server”; the last count it records is of 2026-11-13. This change changes
  the shape; see Declined to judge.
- **D-401** — the reader takes a version-20 program as it stands (a condition of the closed list is
  the form a one-condition condition keeps), so no translation is added and its sentence on
  translation stays true; its *Verification* „a document of each version from 1 to the game's
  current one read” is kept for 21 (`tests/sim/previous-programs.test.mjs`, test „a document of each
  readable version …”); „throws for no value a document can hold” holds past the depth bound, the
  depth checked before the parts are read (`src/browser/sim/programs.ts`, `checkConditionList`;
  test with 100000 lists). Its *Rationale* („each later change that rewrites a former action adds a
  row to the translation”) is not reached: no action was rewritten.
- **D-40** — the words, the condition in `text` and the action in `text-strong` stand in the three
  steps of lightness the rewritten *Rationale* gives (`program-panel.css:354-369`, `:422-429`,
  `:745-751`); the switch „wszystkie / którykolwiek” marks its chosen half with the shared selected
  button, not with `highlight` alone (its *violates*); the lines: Important 1; the test: Minor 1.
- **D-279** — the open row's line in `selected` (`program-panel.css:766-772`) fits its sentence on the
  line of what is chosen in its group; the bracket's lines: Important 1.
- **D-396** — the controls of the rows are shared buttons, so they take its 48 px; nothing is done by
  dragging or hovering alone; the indent stops at the fourth list after a measurement at 360 px,
  where a fifth crossed the frame (its sentence „no text over the border of its frame”); the stop is
  now written into D-288 at 1c39bdd2. Remark 4's text wider than its box at 360 px is the
  correction's.
- **D-131** — a change of any part of the condition, a move of a row included, sets the streak and the
  beaten attacks to zero (`tests/view/condition-edits.test.mjs`, „a move of a row sets the streak and
  the count of its rule to zero”). Its *Rationale* („an act that leaves the program as it was changes
  nothing the map checks”) and *Rejected* („every act … setting the streak to zero, an act that leaves
  the program the same included”) lean the other way for a move that leaves the rule acting the same;
  the task settles the reset (To do 2, last bullet) and the request says it (body, line „Moving a row
  of a condition sets the streak …”), and the binding sentence compares the copy's rules, which
  differ. No finding.
- **D-93** — the count starts again when any part of the condition changes and survives a change of
  its group's condition, counts kept by rule identity; `reconcileCounts` compares canonical content,
  and every list the editor and the check build has the keys `connective` then `parts`
  (`src/browser/view/condition-edits.ts:171, 350, 376, 398, 404, 430, 474`), so a rule of the same
  condition keeps its count after „Zakończ”.
- **D-308** — a rule with any part outside the repertoire is amber with its reason whether or not its
  condition holds, the repertoire checked before the condition (`src/browser/sim/program.ts`,
  `judgeRule`), and a group with such a part counts as one whose condition does not hold, its rules
  dark with no reason (`judgeProgram`); tests `tests/sim/joined-program.test.mjs:251-300`. The question
  its *Rejected* left open („what „holds” means for a condition outside the repertoire needs
  settling”) is settled by D-126 and D-127 as the change rewrote them.
- **D-310** — „jeszcze nieodkryte: {name}” names the first part outside the repertoire as the row
  reads, the kind before its target (`src/browser/sim/understanding.ts`, `lackedByCondition`,
  `undiscoveredConditionPart`); its order of causes is kept, `outsideReason` unchanged; the case of an
  undiscovered kind with a target is now tested (`tests/sim/condition-tree.test.mjs`, „a kind with a
  target that is not held is named by its kind …”).
- **D-342** — a change of a rule's condition gives „Zmieniono regułę n.m: „…” na „…””, the whole
  sentence before and after in one string, brackets in parentheses; a change of a group's condition
  gives „Zmieniono grupę „…”” (`tests/view/condition-edits.test.mjs:440-459`). The quotation marks
  around the two sentences keep „na” readable even with „i” and „lub” inside them, as its *Rationale*
  wants. For task 7, which writes new lines of the chronicle: the sentence of a rule comes from one
  function, `conditionSentence` in `src/browser/view/rule-sentence.ts:85-95`.

## For the correction

Remark 3 asks „Usuń nawias” to take off the parentheses of a bracket that holds the whole condition.
By D-131, D-93 and D-342 as read above, and by the task (*Questions carried to cycle*: a bracket of
one row „czyta się „(…)” … a jego dodanie albo zdjęcie jest zmianą reguły”), that act changes the
copy's rule: it sets the streak and the rule's count to zero and gives „Zmieniono regułę n.m: „(… i …)
→ …” na „… i … → …””, and for a group „Zmieniono grupę „…””. The review of the correction can check
the unwrap against these.

## Declined to judge

- D-206's re-look condition (other players holding saved games when a change of shape is planned):
  the project definition settles that the game starts anew after this change of shape (task,
  *Context*: „Migracje zapisu gry: po wdrożeniu zmiany kształtu zapisu gra dalej zaczyna się od
  nowa.”), and whether other players hold saves now is an operator's count, not a property of the
  code.
- The reset on a move of a row that leaves the rule acting the same, against D-131's reasoning:
  settled by the task and stated in the request (above).
- Remarks 1-4 of the correction: outside this dispatch.

## Checks

- `npm test -- tests/view/condition-lines.test.mjs` in the worktree of 1c39bdd2 — exit 0 (10 tests,
  10 pass).
- `npm test -- tests/sim/joined-program.test.mjs` — exit 0.
- `npm test -- tests/view/condition-edits.test.mjs` — exit 0.
- Manual: the CSS of the bracket's lines and of „(” read at the lines named in Important 1; `grep` of
  `tests/` for a colour of `condition-bracket`, `rule-line-cell`, `condition-deep`,
  `condition-connective`, `rule-arrow` — none found.
- Not run: the full suite (the cycle's own run; the dispatch forbids it) and the `progression`
  measurement (forbidden; no reference program changed).
- No command ran longer than 15 minutes (the three focused runs took about 8 s together, 17:24:30 to
  17:24:38).

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md`, rules "Each role in its meaning" (lines 55-66) and "A line
  at a text takes the colour of that text" (lines 862-883), and lines 1490-1505 and 1684-1696 of the
  rules "Program editor" and "The window of a rule and of a rule group" — to see what the change
  wrote about the colour of the bracket's lines and what rule it rests on.
- `foundations/decisions.md` D-491 (lines 9033-9065) — the shape of a condition the ten decisions are
  judged with.
- The diff of `foundations/decisions.md` in the range, D-40 and D-44 hunks — to see what the change
  rewrote in D-40.
- `reports/review-whole-report.md`, its Important 1, Minor 1 and 8, Declined to judge and Unread
  material — to know what the reviewer of the whole change read and set aside.
- `src/browser/view/combat-line.ts:55-84` — the combat paragraph that task 7 rewrites.
- `gh pr view 211` (body) — whether the request states the reset on a move of a row.

## Working copies

- A worktree of 1c39bdd2 at `.runs/review-reading/wt`,
  with `.the-way` initialized at c81d2fa3 and a junction `node_modules` to the cycle worktree's
  `node_modules`; the junction removed alone first, then the worktree removed with
  `git worktree remove --force --force` (exit 0) and `git worktree prune`; `git worktree list` no
  longer names it, the cycle worktree's `node_modules` stayed intact, and the empty directory
  `.runs/review-reading/` was removed. No remainder.

## Unread material

none — the ten decisions of the dispatch read whole, each with its *Rationale*, *Rejected* and
*Verification*; the task read whole; the method's `SKILL.md` and `fix.md` read whole.

## Searches not found or unclear

- A test that holds the colour of the words of a connective, of „→” or of a bracket's line: none in
  `tests/`.
- Whether D-279's „a frame or a bar drawn at a text to set it apart” reaches a line that marks a
  level of a structure: unclear in the entry itself; Important 1 reads it as the code's styleguide
  sentence states it and finds it does not fit on the list, where the line's column holds „(” in
  another colour.
