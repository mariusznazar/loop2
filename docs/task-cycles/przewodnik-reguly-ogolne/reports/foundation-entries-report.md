# Report — Foundation entries (make-change, foundation step)

**Status:** done with concerns

The concerns: both entries are marked `the cycle's`, each for an added half or whole pair of
examples the check needs; and the search found „Zablokuj” (D-411), a destructive button that the
list of D-507 leaves out, as the row and the handoff fix it (Choices, item 4).

## Files and commits

- `foundations/decisions.md`: +38 −8 lines (`git diff --numstat`; the lines are long paragraphs).
- Commit `87f0cb48` on `task/przewodnik-reguly-ogolne`, on top of the base
  `27e72a9ea4331e85530c3e609c7380b2562de215`: „docs: :memo: the destructive buttons stand in D-507
  of their own question, … and D-508 keeps a sentence about a shared control in the decision for the
  whole browser view …”. Author address checked: `mariusznn@gmail.com`.
- `.the-way` checked at `389d57f135b5a412c9eb4088675ea51271316711`, the commit the gitlink records.

## Entries written

Both new entries stand at the end of the section „Look of the browser view: styleguide, controls,
pictures and fonts”, after D-501. Their numbers are the next free ones: the log held D-504 to D-506
as its highest entries and D-361 as its highest withdrawn number, and no local branch and no branch
of `origin` holds D-507 to D-509.

### D-507 — Which buttons of the browser view are destructive? — `the cycle's` (row 1)

- Meaning (EN): „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj”,
  „Zacznij od zera”, „Odrzuć” of the question „Zapisać, odrzucić, wrócić?”, „Usuń z regułami”,
  „Usuń warunek” and „Usuń nawias” are the destructive buttons of the browser view, and the list
  stands apart from D-44, which keeps the destructive button and its look.
- Znaczenie (PL): przyciskami niszczącymi widoku gry są „Zakończ”, „Usuń”, „Porzuć zmiany”,
  „Przełącz postać na ten program”, „Zatrzymaj”, „Zacznij od zera”, „Odrzuć” pytania „Zapisać,
  odrzucić, wrócić?”, „Usuń z regułami”, „Usuń warunek” i „Usuń nawias”; lista stoi poza D-44,
  która zostaje przy rodzaju przycisku niszczącego i jego wyglądzie.
- Binding sentences: the three sentences of D-44 on the list, word for word, but for the start
  „The buttons … are destructive buttons (D-44).” Sentences 2 and 3 („„Usuń z regułami”, …” and
  „So are „Usuń warunek” …”) keep their wording, so the lines `decision:` that quote them need only
  their number changed. 66 words.
- Moved from D-44: the *Rationale* on which buttons are destructive (the criterion, „Restart”,
  „Zacznij od zera”, „Zatrzymaj”, the „Accepted with it” on „Przełącz postać na ten program”); the
  ways of *Rejected* on them (the interrupted run of an earning loop kept, „Przełącz…” and „Odrzuć”
  as plain buttons, a destructive look only where something would be lost, the group's button
  reading „Usuń” or „✕”); the destructive part of the clause `tests:`; the example
  `violates: „Porzuć zmiany” made as a plain button`. A script compared D-44 at the base with D-44
  and D-507 now, run by run of words removed: every removed run stands in D-507, the only
  differences being the start of the first sentence, „(D-44)” added after „are destructive
  buttons” and „drawn” added in „„Restart” drawn as the plain button”.
- Added from the row: the first sentence of *Rationale* (the row's reason, WAY-19: a destructive
  button added or taken away changes no control the screens build on) and the first way of
  *Rejected* (the criterion in place of the list, which leaves out „Przełącz postać na ten program”
  while the copy holds no unsaved changes and „Usuń” of a position of the trip plan).
- **Why `the cycle's`:** D-507 needs a pair of examples now, because no line `decision:` names it
  yet and the check reports a decision a change adds that nothing holds. No test holds „Porzuć
  zmiany” as a destructive button (searched `tests/view/*.mjs`), so the pair stays after Slices
  12–25 repair the lines. Its `violates` half moves from D-44. Its `complies` half is added. The
  added text, word for word, for the description to quote:
  `- complies: „Porzuć zmiany” made with the shared destructive button;`
- *Relations:* `derives from D-44`, since D-507 says which buttons take the kind D-44 gives.
  *Scope* `browser-view`. *Based on* `none`, as D-44's. *Origin* `none`.
- The clause `tests:` names the tests that hold the list today by lines that still cite D-44. Once
  Slices 12–25 point those lines at D-507, the clause holds; until then it states what those tests
  check (Choices, item 2).

### D-508 — Which sentences about a shared control of the browser view stay in a decision for the whole browser view, and which stand in the decision of one place? — `the cycle's` (row 2)

- Meaning (EN): a sentence of a decision for the whole browser view about a shared control of
  `src/browser/view/controls/` (its kind, look or roles) stays there even while one place alone
  uses the control, and only the naming of that place leaves, to the decision of that place; what
  one place draws itself, and the values one place gives the roles of a shared control, stand in the
  decision of that place.
- Znaczenie (PL): zdanie decyzji ogólnej widoku gry o wspólnej kontrolce z
  `src/browser/view/controls/` (jej rodzaju, wyglądzie albo rolach) zostaje w niej, nawet gdy dziś
  używa tej kontrolki jedno miejsce, a wychodzi tylko nazwa miejsca, do decyzji tego miejsca; to,
  co rysuje samo jedno miejsce, i przydział wartości do ról wspólnej kontrolki, który robi jedno
  miejsce, stoją w decyzji tego miejsca.
- Search of the foundation (WAY-33) before writing: no entry states the criterion. I searched all of
  `foundations/*.md` for „one place”, „one screen”, „shared control”, „applies the answer”, „of
  that place”, „decision of the place”, „general decision”, „assignment”, „assigns”. I read D-265,
  D-395 and D-501 whole. D-395 says that a shared control takes a rule of one screen from that
  screen, which is about code and not about where a sentence of the log stands. D-501's *Rationale*
  makes a control shared because it stands in more than one place, which does not collide: D-508
  does not say when a control is shared, only where sentences about an existing shared control
  stand. D-44's *Rationale* („Accepted with it: a kind of the shared button that one place of the
  game uses…”) says that such a kind exists, not which decision holds it. So the row is written as
  a decision of its own question, D-508.
- Binding sentences: 2 sentences, 102 words.
- *Rationale* from the row's sources: one criterion instead of settling it anew each time
  (human's „Wiersz 2” answer); a sentence about a shared control speaks of every place the control
  stands in (To do item 6); the screen, not the control, assigns values to roles, and without the
  split a reviewer would take such a sentence for an application on one screen, and a rebuild of the
  body row would change the general decisions (answer and costs of the question „Czy zdania D-39 i
  D-40 o paskach…”).
- *Rejected* holds the ways the human weighed, with the costs kept beside them, written without
  counts: b of the row (no standing criterion); a, c and d under the answer to „Czy rodzaj wspólnej
  kontrolki…”; and a-without-the-split and b under the answer to „Czy zdania D-39 i D-40 o
  paskach…”, which the row's *Source* names as the reason for its second sentence. I left out way c
  of the row (strike the row in loop2 and ask the-way to put the criterion into its template of
  decisions). It is a way of the process, where the rule is recorded, not a way of the product, and
  the template of decisions keeps such a way out of *Rejected*.
- **Why `the cycle's`:** no test can hold a sentence about where the log puts a sentence, so the
  check holds D-508 only by a pair, and the row gives none. The added pair, word for word:
  - `complies: the dashed button and its look kept in the decision on the controls the screens build on (D-44) while one place alone uses it, and the decision of that place saying that its button is the dashed button; the roles of the fill of the bar of the button of a cell of the body row kept in a decision for the whole browser view, and the decision of the body row saying which value fills its bar in which role;`
  - `violates: the kind of a shared button and its look moved into the decision of the one place that uses it; a decision for the whole browser view saying which value of the body row fills its bar in which role, or describing the scale of temperature, which the screen of a map run draws itself.`
- *Relations* `none`, *Scope* `browser-view`, *Based on* `none`, *Origin* `none`.

## Edits of other entries

- **D-44:** the list left its first paragraph. That paragraph now reads „… the pick cell — and the
  destructive buttons (D-507) have their text and their frame in `danger` at rest, in every layout,
  and the background `highlight` besides under the pointer, and „Odbierz” is the plain button …
  (D-39).” Its sentences on „Usuń z regułami”, „Usuń warunek” and „Usuń nawias” are gone. The moved
  *Rationale*, *Rejected*, clause `tests:` and the `violates` example left with the list. The kind
  of the destructive button, its look, the examples on that look (both layouts, a frame in
  `control-border`, a look of its own on the phone) and the rest of D-44 are unchanged, for Slices
  1–5. Binding sentences now 536 words (597 before).
- **D-173:** binding sentence „„Odrzuć” being a destructive button (D-44)” → „(D-507)”; *Rationale*
  „as every button that can drop work is (D-44)” → „(D-507)”.
- **D-311:** binding sentence „„Zakończ” a destructive one (D-44)” → „(D-507)”, the number alone
  (still 599 words).

## Checks

- `python -B .the-way/elements/common/foundation_check.py` at the base, before the edits: exit 0,
  „0 errors”.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` after the edits
  (run after `git add` is not needed, as no new file was made): exit 1, 15 errors, exactly the lines
  the handoff lists and no other:
  - `tests/view/account-screen.test.mjs:2915`, `character-screen.test.mjs:1408`,
    `condition-window.test.mjs:757`, `end-question.test.mjs:259`, `end-window.test.mjs:611`,
    `headquarters-screen.test.mjs:1584` and `:2209`, `program-list.test.mjs:112` and `:580`,
    `program-panel.test.mjs:1431`, `rule-editor.test.mjs:483`, `rule-window.test.mjs:540`,
    `run-header.test.mjs:208`, `trip-plan.test.mjs:505`: „the quotation stands in no binding
    sentence of `D-44`”;
  - `tests/view/run-header.test.mjs:209`: „the quotation stands in no binding sentence of `D-311`”.
- The same command without the switch: exit 1, the same 15 lines, the same output.
- No report of a limit of words or sentences, and none of a decision that nothing holds.
- Not run: `npm test` and every other full gate, which the handoff holds back; no test file
  changed in this stage.

## Own-work check

- Requirement most likely missed: „Żaden sens zdań wiążących nie ginie” together with row 1's
  „lista … stoi cała w decyzji własnego pytania … z częścią *Rationale* D-44 o przyciskach
  niszczących i przykładami z jej *Verification*”. Some part of D-44 on the list could have been
  dropped or left behind in the move.
- Check: a one-off Python script, in the working directory `.runs/foundation-entries/`, compared
  D-44 at the base with D-44 now, word by word (`difflib`), split each removed run at „;” and at
  sentence ends, and looked for each piece in D-507: `python -B .runs/foundation-entries/moved_check.py <out>`,
  exit 0.
- What it showed: 12 pieces found word for word. 3 were reported missing only at the edge of a run:
  the first sentence of the list, whose end is now „… are destructive buttons (D-44).”; the
  destructive clause of `tests:`, whose cut included the word „and” before the clause on a
  discovery's band, which stays in D-44; and „„Restart” as the plain button …”, now „„Restart” drawn
  as the plain button …”, the verb added because the clause no longer follows „„Pauza” and „Wznów”
  drawn …”. No meaning was lost. The words D-44 gained are „destructive”, „(D-507) have” and
  „drawn”.

## Walk through the running product

The change alters no behaviour a user sees in the running product. It changes only the decision
log, no code, and the handoff says no walk is needed.

## Working copies

- `.runs\foundation-entries\`: held
  the outputs of the foundation check, the comparison script `moved_check.py`, its output and the
  commit message file. I removed it by its full path before returning. Nothing remains; the outputs
  needed are quoted above.

## Reaches beyond the dispatch

- `.the-way/elements/common/way_of_working.md`, `.the-way/elements/decisions/skill/read.md`,
  `decide_entry.md`, `.the-way/elements/decisions/template.md`, `.the-way/elements/common/rules.md`,
  `.the-way/elements/decisions/examples.md` and the-way's WAY-03 (its example): the decisions'
  `SKILL.md` names them for step 1.
- `.the-way/elements/common/foundation_check.py`, lines 60–119 (its docstring): to learn what holds
  a decision for the check, which decided that both new entries needed a pair.
- `foundations/decisions.md` D-265, D-395 and D-501, whole: the search of row 2 (WAY-33).
- D-411's first paragraph, and the headings of D-245, D-288 and D-179: hits of the search for
  „destructive” and for „derives from D-44”.
- `foundations/part_map.md`, the line that gives `foundations/**` its part: to know whether the
  styleguide of `browser-view` applied. It does not; the decision log is not of that part.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' ':!tests' | xargs -0 rg -n -o -U ".{0,100}destructive.{0,120}"`,
and `grep -n "D-44[^0-9]"` and `grep -n "derives from D-44"` over `foundations/decisions.md`, and
`git grep -n "decision: D-44 "` and `"decision: D-173 .*D-44\|decision: D-311 .*D-44"` over the
tests.

Changed, inside my *Change* (`foundations/decisions.md`): D-44, D-173 (binding sentence and
*Rationale*) and D-311 (binding sentence), as the plan's table gives.

Named only, outside my *Change* or outside what the table gives:

- `foundations/decisions.md` D-411 (line about 4856), „„Zablokuj” is a destructive button”: a
  destructive button the list of D-507 does not hold (Choices, item 4).
- `foundations/decisions.md` D-245 („„Zatrzymaj” is a destructive button that acts at once on the
  click”, *Relations* `derives from D-44`), D-288 (*Relations* `derives from D-44`, and in its
  *Rationale* „one destructive button does two”) and D-179 (*Relations* `derives from D-44`). Each
  still derives rightly from D-44 for the kind. Each may also want `derives from D-507` where it
  states a button of the list. That is a link, not a meaning; I added none.
- `foundations/decisions.md` D-279 („the frame of a destructive button (D-44)”, about line 5676) is
  about the look, so D-44 stays right.
- Product code and guidelines that name D-44 for a button of the list or repeat the list, for the
  slices that touch them: `src/browser/styles.css:429` (comment „The destructive button:
  „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten …”), `src/browser/view/program-panel.tsx:596`
  („„Usuń” deletes the program: a destructive button (D-44)”), `src/browser/program-panel.css:868`
  („destructive ones (D-44)”), `src/browser/view/condition-field.tsx:15` („„Usuń nawias” (D-288,
  D-44)”), `src/browser/view/end-question.tsx:46`, `guidelines/coding-browser-module.md:341` (the
  kind `destructive` and what it is for), and the test comment `tests/view/end-question.test.mjs`
  before line 259 („(D-44: it loses the copy's changes)”).
- The 15 lines `decision:` the check reports: Slices 12–25.

No code was taken over.

## Unread material

- `plan.md`: not read, as the handoff limits reading of the plan to what my *Read* names; its
  *Foundation entries* table was read as the handoff copies it.
- Frozen task: read lines 35–51, 86–112 and 214–228 only, as named.
- D-173 and D-311 read whole. D-39, D-40 and D-44 read whole at their given ranges.
- The glossaries (product's and the-way's): not read whole; I searched the product glossary for
  „shared control”, „destructive”, „application” and „general decision” (two hits, collapser and
  switch of a setting, read).

## Searches not found or unclear

- An entry of the foundation that already states the criterion of row 2: not found (search above).
- A test that holds „Porzuć zmiany” as a destructive button: not found in `tests/view/*.mjs`.
- Unclear: in D-44's old *Rejected*, which button „a destructive look for it where something would
  be lost and a plain one elsewhere” refers to, „Przełącz postać na ten program” or „Odrzuć”. I kept
  the way in D-507 in the same order and words, after „Odrzuć”, as D-44 had it.

## Choices, with the way rejected and its cost if wrong

1. **D-44 names D-507 in its binding sentence** („the destructive buttons (D-507) have …”), so a
   reader of the kind finds the list. Rejected: no reference. Cost if wrong: one parenthesis, which
   Slices 1–5 may reword.
2. **The clause `tests:` of the list moved to D-507 now**, though the lines `decision:` still cite
   D-44 until Slices 12–25. Rejected: leaving it in D-44, which no longer holds the list, or dropping
   it until the lines stand, which loses the record of which tests hold the list. Cost if wrong: a
   clause that names tests a moment early; the check does not read it.
3. **The discovery band's plain buttons, and „Pauza” and „Wznów” as the main button, stayed in
   D-44's `tests:`.** „Restart” as plain and „Zakończ” as destructive moved to D-507. Rejected:
   moving the whole clause. Cost if wrong: a clause in the wrong entry, words only.
4. **„Zablokuj” (D-411) left out of D-507's list**, as the row and the handoff fix it („the whole
   list of destructive buttons D-44 holds today”). The list is worded as D-44 worded it, „… are
   destructive buttons”, not as the only ones, so it does not collide with D-411. But the question
   of D-507 is „Which buttons of the browser view are destructive?”, and a reader of D-507 alone
   does not learn that „Zablokuj” is one too. **Recommendation:** add it to D-507's third sentence,
   „So are „Usuń warunek” and „Usuń nawias” (D-288), and „Zablokuj” of the screen of the list of
   accounts (D-411).”, and leave D-411 as it is.
   - If it is added: D-507 answers its question whole, and a new destructive button is added in one
     place. It costs a sentence beyond the row, already `the cycle's`, and the line
     `condition-window.test.mjs:757`, which Slices 12–25 repair anyway, quotes the longer sentence.
   - If it is not added: the list is incomplete from its first day, and nothing in the log leads
     from D-507 to D-411.
   - Undo is cheap either way.
   - I did not add it without the orchestrator, because the handoff fixes the list.
5. **Both entries marked `the cycle's`** for the pairs, as `foundation_step.md` gives for a pair the
   row does not give. Rejected: marking them `row 1` and `row 2` with the pairs unnamed. Cost: the
   request puts both before the human at the merge. Under the template, their *Rejected* keeps the
   ways that moved from D-44 (D-507) or that the human weighed (D-508), not `unknown`.
6. **Row 2 is written as a decision**, as its column *Goes to* names it and the human accepted it,
   though the template's first question of „Where it goes” („Is it an instruction for how an agent
   works?”) could send a rule about where the log puts a sentence to an instruction file. I name it
   for the orchestrator. I did not reopen it: the row's ways b and c, which the human rejected,
   were the ways that kept it out of the log.
