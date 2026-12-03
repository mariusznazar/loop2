# Report — the agent of the plan's *Foundation entries*, task mapy-maga

**Status:** done with concerns

The concerns: the plan's row of D-468 asks that its *Rejected* gain the ways of the spec's decisions 1
and 2, and the row of the new decision is silent on *Rejected*; the decisions' template gives an entry
marked `the cycle's` the *Rejected* `unknown` unless a statement of the human names the ways weighed,
so D-468 keeps its *Rejected* as it stood and D-477 reads `unknown` (choice 5 below). And D-327 stood at
its word limit, so three phrases of its second paragraph were shortened with no change of meaning
(choice 2).

## Files and commits

- Commit `888be596` on `task/mapy-maga` (base `0f1152a8`):
  - `foundations/decisions.md` +101 −29 (git counts 150 lines changed with the rewrapped ones)
  - `tests/sim/action-targets.test.mjs` +2 −2, `tests/sim/pressure.test.mjs` +1 −1 — lines `decision: D-310` requoted
  - `tests/view/map-lines.test.mjs` +2 −2, `tests/view/maps-record.test.mjs` +2 −2, `tests/view/maps-screen.test.mjs` +3 −3 — lines `decision: D-327` requoted
- No product code and no assertion changed. The requotes: the three D-310 lines that quoted the whole
  second sentence now end at „jeszcze nieodkryte: {name}” without the full stop, since the sentence
  goes on; the seven D-327 lines read „in five things only” for „in six things only”.

## The entries

Each with its mark, one sentence of its meaning in English and one in Polish.

1. **D-120, changed — `row 1`.** New second paragraph.
   - EN: On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions nor the branches of that skill though it has them, as if the skill were not among its archetype's predispositions, and a rule with such an action is passed over as one outside the repertoire.
   - PL: Na mapie, której dane wymieniają umiejętność jako wygaszoną, postać w przejściu nie używa czynności ani gałęzi tej umiejętności, choćby je miała — jakby umiejętność nie stała wśród predyspozycji jej archetypu — a regułę z taką czynnością gra pomija jak regułę spoza repertuaru.
   - *Relations* unchanged; *Rationale* gains why a map suppresses (a map asking for a program without spells, as in loop); *Rejected* gains Q3's way b (no suppression, Martwa strefa a map of combat).
   - *Verification*: a pair of examples for the new paragraph, kept until the tests of Slices 4 and 5 hold it.
2. **D-310, changed — `row 2` and `row 11`.** The second sentence ends with „…, or, where its action belongs to a character skill that the map of the map run suppresses (D-120), „wygaszone na tej mapie””; a third sentence gives the order.
   - EN: A rule whose action belongs to a skill the map of the map run suppresses reads „wygaszone na tej mapie”, and a rule outside the repertoire for more than one cause names the first of „jeszcze nieodkryte: {name}”, „gałąź niewykupiona”, „wygaszone na tej mapie”.
   - PL: Reguła z czynnością umiejętności wygaszonej na mapie przejścia ma powód „wygaszone na tej mapie”, a reguła spoza repertuaru z kilku powodów pokazuje pierwszy z kolejności: „jeszcze nieodkryte: {name}”, „gałąź niewykupiona”, „wygaszone na tej mapie”.
   - *Relations* gains `derives from D-120`; *Rationale* gains that the word and the order are loop's; *Rejected* gains „for the reason „wygaszone na tej mapie” and the order of the reasons of a rule outside the repertoire, unknown”.
   - *Verification*: the pair widened, kept until Slice 6's tests hold it.
3. **D-289, changed — `row 3` (order from `row 11`).** The list of greyed reasons gains its last item.
   - EN: In the rule panel of a map run, an action of a skill the map suppresses stands greyed with „wygaszone na tej mapie”, or with „gałąź niewykupiona” where it is also a branch the character has not bought.
   - PL: W panelu reguł przejścia czynność umiejętności wygaszonej przez mapę stoi wyszarzona z powodem „wygaszone na tej mapie”, a gdy jest też niewykupioną gałęzią — z powodem „gałąź niewykupiona”.
   - *Relations* gains `derives from D-120`; *Rationale* gains one sentence; *Rejected* gains „…; for an action of a character skill the map of the map run suppresses, unknown”.
   - *Verification*: a pair, kept until Slice 7's test holds it.
4. **D-308, changed — `row 4`.** New second paragraph.
   - EN: A rule whose action belongs to a skill the map of the map run suppresses shows as a rule outside the repertoire, with the reason „wygaszone na tej mapie”.
   - PL: Reguła z czynnością umiejętności wygaszonej na mapie przejścia pokazuje się jak reguła spoza repertuaru, z powodem „wygaszone na tej mapie”.
   - *Relations* gains `derives from D-120`; *Rationale* gains one sentence; *Rejected* gains „for a rule with an action of a skill the map of the map run suppresses, unknown”.
   - *Verification*: the pair widened, kept until Slice 6's tests hold it.
5. **D-327, changed — `row 5`.** New second paragraph: „„Odbiera” holds after the caps „gasi: {umiejętność}” in `warning` for each skill the map suppresses, named from the data.” The departures fall from six to five („„Odbiera” has no „gasi: {umiejętność}”” is gone).
   - That „Odbiera” stands on a map without caps that has such lines follows from the first paragraph's „a part the map lacks stands nowhere”.
   - *Rationale*: the sentence „The card has no „gasi: {umiejętność}” because the data of the maps hold no field for it.” is replaced by why the card names them.
   - *Relations* gains `derives from D-120`; *Rejected* gains Q3's way c.
   - *Verification*: the tests clause reads „„Odbiera” with the entry and the exit cap, each marked as a warning, and, on a map that suppresses no skill, nothing else”, and the pair covers the lines „gasi:” until Slice 8's test holds them.
   - EN: The part „Odbiera” of a map's card holds, after the caps, a line „gasi: {umiejętność}” in `warning` for each skill the map suppresses, named from the data, and the card no longer departs from loop's card by lacking it.
   - PL: Część „Odbiera” karty mapy ma za wierszami pułapów wiersz „gasi: {umiejętność}” w kolorze ostrzeżenia dla każdej umiejętności, którą mapa wygasza, z nazwą z danych, a brak tego wiersza wypada z listy odejść od karty starej gry.
6. **D-466, changed — `the cycle's`** (from the plan's *Choices*). Only *Verification*: the order the tests hold reads „… Las — głębiej IV, Pustkowie, Zbocze, Las — matecznik, Las — jar, Martwa strefa”.
   - EN: The tests of the order of the game maps' data name Pustkowie right after Las — głębiej IV and Martwa strefa right after Las — jar.
   - PL: Testy kolejności danych map wymieniają Pustkowie zaraz po Lesie — głębiej IV, a Martwą strefę zaraz po Lesie — jar.
7. **D-468, changed — `the cycle's`** (from the spec). Both quoted sentences stay word for word.
   - Paragraph 1 gains: „The function that takes the stock brings out a candidate's supply by manual runs of the map that supplied the candidate's own stock where no one map completes the list „Zabierz” (D-477).”
   - New paragraph 2: the row without the thing is the best of the programs measured other than the thing program and those the caller names as holding the thing, which stay in the check and in every candidate's measurement.
   - *Rationale*: loses the accepted cost (the row with the club holds no club, with its two measurements, which move to D-477) and gains why the holders are named by the caller and the weak point of that.
   - *Rejected*: unchanged (choice 5).
   - *Verification*: a pair for the holders, kept until Slice 12's tests hold it.
   - EN: Both rows of a wall's comparison take their stock by the check's function, which feeds a candidate by its supplier where no one map completes the list, and the row without the thing is the best program other than the thing program and the programs the caller names as holding the thing, those staying in the check.
   - PL: Oba wiersze porównania ściany biorą zapas tą samą funkcją co sprawdzenie, która dokarmia kandydata przejściami jego dostawcy, gdy żadna jedna mapa nie domyka listy „Zabierz”, a wiersz „bez rzeczy” to najlepszy program poza programem z rzeczą i programami, które wywołujący wskaże jako też mające rzecz — te zostają w sprawdzeniu.
8. **D-477, new — `the cycle's`** (from the spec): „How does the balance instrument bring out the stock of a program's list „Zabierz”?”.
   - Placed at the end of the section „Balance measurement”, after D-468. D-477 is free on every branch that holds the base; D-476 is the highest number there.
   - Scope `balance-tools`; *Relations* `derives from D-438 · derives from D-448 · derives from D-468`; *Origin* none; *Rejected* `unknown`.
   - *Verification*: a pair, kept until Slice 11's tests hold it.
   - EN: The mode `progression` takes the stock of a program's list from one-map attempts from an empty chest; only where none completes the list and a candidate's map lays a missing item does that candidate get one fed attempt — its supplier's runs fill the chest before each of its runs, a closing fill brings the rest of the list, all within the bound of stock runs and one level deep — and a fed attempt is taken only where it is strictly better.
   - PL: Tryb `progression` bierze zapas listy „Zabierz” z prób jednej mapy od pustej skrzynki; dopiero gdy żadna nie domyka listy, a mapa kandydata ma brakującą rzecz, kandydat dostaje jedną próbę zasilaną — przed każdym jego przejściem skrzynkę uzupełniają przejścia jego dostawcy, na końcu domknięcie dokłada resztę listy, wszystko w dotychczasowym limicie przejść i na jeden poziom w głąb — a taka próba wchodzi tylko, gdy jest ściśle lepsza.

The pairs of examples are all of the kind „kept only until a test of the same change holds the
sentence”, so none of them makes an entry `the cycle's`. The return step removes each pair, or the part
of it that the test then holds, and names those tests in the clause `tests:`. Rows 6 to 10 are data
with a comment, for Slice 2, and no entry was written for them.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` on the base, before any edit — exit 0, `0 errors`.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` after the entries — exit 0, `0 errors` (run twice, before and after the last wording fix).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors` (run three times, the last after the commit).
- Positive control: the D-310 line of `tests/sim/pressure.test.mjs:528` put back to its old quotation, which ends with the full stop. The check then exits 1 with `tests/sim/pressure.test.mjs:528: the quotation stands in no binding sentence of D-310`. The line was then restored.
- `npm test -- tests/sim/action-targets.test.mjs` exit 0 (15 pass); `npm test -- tests/sim/pressure.test.mjs` exit 0 (16 pass); `npm test -- tests/view/map-lines.test.mjs` exit 0 (17 pass); `npm test -- tests/view/maps-record.test.mjs` exit 0 (10 pass); `npm test -- tests/view/maps-screen.test.mjs` exit 0 (53 pass).
- Not run: `npm test` whole, by the handoff's rule of this session; `python -B .the-way/instruction-files/check_instructions.py`, since no instruction file changed — it is left to the one command, unchecked here.

## Own-work check

- **The requirement most likely unmet:** that every row is written whole with its own meaning, and that no
  test line, guideline, skill or code still states a sentence these entries changed.
- **The checks:**
  1. Each row's sentence of *Settlements to record*, set beside its entry:
     - row 1: data list → suppressed; neither actions nor branches; as if not among predispositions; passed over as outside the repertoire (D-126);
     - row 2: the reason „wygaszone na tej mapie”;
     - row 3: greyed in the panel with that reason;
     - row 4: shows as outside the repertoire with that reason;
     - row 5: the line „gasi: {umiejętność}” in „Odbiera”, and the departure dropped;
     - row 11: the order of the three reasons, for a rule (D-310) and for a cell (D-289, where only two of them can meet, since the pick holds nothing undiscovered).
  2. The foundation check, with the positive control above.
  3. `git grep -n -i -E "gasi|six things|sześć|wygasz|suppress"` over `guidelines`, `.claude`, `.agents`, `src`, `balance` and the invariants and glossary.
- **What they showed:** every row holds its meaning, the check passes, and the control fails as it
  should. The search found no statement left stale; its only hits were a styleguide line of the camp
  and a map's text „sześć pokonanych napaści”.
- The section „The screen Mapy” of `guidelines/styleguide-browser-view.md` does not yet name the
  lines „gasi:”. The plan's *Choices* leave that to the return step.

## Walkthrough

This change alters no behaviour a user sees: it changes the decision log and comments of tests, and no
code the game runs.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-119, D-126, D-150, D-181 and D-380 read whole. They name D-120, D-308 or
  D-310 in *Relations* (record-decision step 4.4); none needs an edit.
  - D-150 names which skill a combat action grows.
  - D-126 is unchanged in meaning.
  - D-380 lists refusals of the game's check, not reasons of a rule outside the repertoire.
  - D-181 is unrelated.
- `foundations/decisions.md`: D-438, D-448 and D-449 read whole, for collisions with D-477 and D-468.
  None was found: D-438's „no wait for an earning loop” holds, since a fed attempt is made of manual
  runs within the existing bound.
- `foundations/invariants.md`, `rule-state-from-pick`, read whole: its *Derives from* names D-308 and
  D-310. No edit: the reason still comes from the picking function.
- `foundations/glossary.md`, the entries predisposition, archetype, Understanding, repertoire, overlay,
  wall and rung: whether „suppress” needs an entry (choice 8).
- the-way's `foundations/decisions.md`: WAY-03, which `elements/decisions/examples.md` names; WAY-114
  whole; the part of WAY-134 on the rejected options of a row. These settled how *Rejected* is filled
  (choices 4 and 5).
- `.the-way/task-cycle/remarks_check.py`, its docstring, for the form of this report.
- The index of the selection, written by `decision_index.py` into the working directory, with the
  sections „Balance measurement”, „Maps: their content, time and solving” and „Rule panel and the
  signs of a rule”, the parts simulation, browser-view and balance-tools, and the decisions of the
  handoff.

## Working copies

`.runs/foundation/` in the worktree held:

- the index of decisions;
- a word counter of binding paragraphs;
- the outputs of the checks;
- the five test logs;
- a word diff;
- the commit message file.

It was removed with `rm -rf` by its full path before returning. Nothing of it is kept in
`reports/`: no finding rests on a probe.

## Unread material

- `.runs/task-cycles/mapy-maga/spec.md`, lines 1–99 (*Intent*, *Goals and non-goals*,
  *Constraints*). The handoff named its *Decisions* and *Foundation entries*, which were read whole, with
  *Units and interfaces* and *Left to the maker*.
- `.the-way/elements/common/reaching_another_skill.md`, which the decisions' skill gives for the first
  hand-over to another skill. No hand-over came: no invariant, glossary term or other element was
  written.

## Searches not found or unclear

- The plan's row of D-468 says its *Rejected* gains the ways of the spec's decisions 1 and 2. But
  `elements/decisions/template.md` gives the *Rejected* of an entry marked `the cycle's` `unknown`
  unless a statement of the human names the ways weighed, and no human statement names the spec's ways.
  The template was followed: D-468's *Rejected* is unchanged and D-477's reads `unknown`. Unclear
  whether the plan meant to override the template.
- The ways not chosen under Q3 (b: no suppression; c: no line „gasi:”) are kept by the source of rows 1
  to 5 alike, though each answers one part of Q3. Following WAY-134 (ways that answer another part of
  the question do not enter), b went to D-120 and c to D-327. The new parts of D-289, D-308 and D-310
  read `unknown`.
- D-327 stood at 592 of its 600 words of binding sentences, its first paragraph at 300. The line
  „gasi:” fits only as a paragraph of its own after shortening three phrases of the second paragraph:
  - „where they do not fit beside it” → „where they do not fit”;
  - „a picker of a character” → „a character picker”;
  - „stays at the top of the card” → „stays at the top”.

  The decision now counts 300, 19 and 280 words.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-310: the second sentence extended at its end and a third sentence for the order, three test lines requoted to end before the full stop | the second sentence left whole and the new reason only in a new sentence — the second sentence would then read as a closed list without the new reason | three comment lines changed; no assertion |
| D-327: the line „gasi:” as a paragraph of its own, and three phrases of the second paragraph shortened to stay within 600 words | the line inside the first paragraph — over 300 words | the review reads three rewordings of an approved decision outside the task; their meaning is unchanged |
| D-120: the suppression as a second paragraph, worded from row 1 alone; neither discovery (D-119 already gives it) nor the end of the suppression with the map run written into it | a sentence on discovery from *To do* 3 — a part the row does not give, which would mark the entry `the cycle's` | a reader infers from D-119 that discovery is untouched |
| Q3's way b in D-120's *Rejected*, way c in D-327's, `unknown` for the new parts of D-289, D-308 and D-310 | both ways in all five entries | the review may hold that each row's source keeps both ways; adding them is a line per entry |
| D-468: *Rejected* unchanged; the spec's reasons stated as reasons in *Rationale*, and the two measurements of Zbocze moved from D-468's *Rationale* to D-477's; D-477's *Rejected* `unknown` | the spec's ways not taken written into *Rejected*, as the plan's row says | the spec's ways — such as the measured stock given anew before each run — stand in no entry, so a later agent may propose one again; the return step can add them if the orchestrator rules so |
| D-477 at the end of „Balance measurement”, with `derives from D-438 · D-448 · D-468` | a new section; no relation | none to the product |
| No glossary entry for „suppress”: the sentence of D-120 defines it where it is used | an entry through `record-glossary-term` | a later reader meets the word without an entry; one entry to add |
| One commit for all entries and requotes | a commit per group of entries — needs a staged part of one file, which the interactive tools here cannot do | none to the product |

## Questions

none
