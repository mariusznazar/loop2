# Report: executor of slice 1

**Status:** done with concerns

**Commit:** `ac5ee845a` docs: :memo: record the decisions on the records of journeys and their practice (base `52232642d`)
**Files:** `foundations/decisions.md` +132 -43 · `foundations/invariants.md` +10 -0

## Concerns
1. The foundation check exits 1 with 7 errors, although the slice's *Checks* expect none. All 7 are "the quotation stands in no binding sentence", in the five test files the slice's *Goal* announces (`--skip-test-citations` does not skip this kind): `tests/sim/carried-journey.test.mjs:79,103,362` (D-546), `tests/sim/carried-versions.test.mjs:1446` (D-546), `tests/sim/closed-outings.test.mjs:303` (D-546), `tests/sim/journey-beside.test.mjs:195` (D-200), `tests/sim/journey-run.test.mjs:511` (D-200). The check reports no other error.
2. **Plan rows 6, 8 and 13 are not written into D-206, D-402 and D-368.** Those entries hold 599, 600 and 592 of 600 words and are unchanged. Row 6 and row 8 are sentences of the new D-1531. Row 13 is the new D-1533. A later slice that reads D-206, D-402 or D-368 for these needs D-1531 or D-1533 instead.
3. D-447 now holds 599 words and D-546 600, so the next change to either has to split it. To fit, their new wording is terse, in D-546 "the camp tile's too if saved before the records".
4. D-164 is changed although no plan row names it. D-1532 answers what D-164 answered in passing, so its sentence on a change during a journey and its rejected way "no change during a journey" moved to D-1532, as the decisions' template gives ("Changing a decision"). No test quotes the removed sentence. Way rejected: keeping both, which states one rule twice; cost if wrong: one sentence to restore.

## Entries
`row n` is a row of the task's *Settlements to record*.

| Entry | Plan row | Mark | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|---|
| D-1530 new | Foundation entries, row 1 | projected | What a journey pays and what its end costs. | Co podróż wypłaca i ile kosztuje jej koniec. |
| D-1531 new | Foundation entries, rows 2, 6, 8 | the cycle's (row 5, row 6, projected, and the carrying sentence of plan row 6) | The two records, when they stay and when one is zeroed. | Dwa rekordy, kiedy zostają i kiedy jeden się zeruje. |
| D-1532 new | Foundation entries, row 3 | projected (takes the rejected way of D-164) | A change of the program in a journey alters no record, practice or loot. | Zmiana programu w podróży nie zmienia rekordów, wprawy ani łupu. |
| D-1533 new | Foundation entries, row 13 | row 4 (written as a new decision, so accepted at the merge) | The end window tells of a new record, the practice or why none. | Okno końca mówi o nowym rekordzie i o wprawie albo czemu jej nie ma. |
| journey-practice new | Foundation entries, row 4 | projected | Practice of a journey is that earned beyond the threshold, or zero. | Wprawa z podróży to ta zza progu albo zero. |
| D-190 | row 5 of the plan | projected | A death that takes all practice zeroes „Najdalej z powrotem”. | Śmierć kasująca całą wprawę zeruje „Najdalej z powrotem”. |
| D-546 | row 7 of the plan | the cycle's (the exception, To do 11) | A carried journey raises records and pays practice. | Przenoszona podróż liczy rekordy i wypłaca wprawę. |
| D-200 | row 9 of the plan | row 9 | A rank bought on a journey acts at once; „Restart” takes present skills. | Stopień kupiony w podróży działa od razu; „Restart” bierze obecne umiejętności. |
| D-492 | row 10 of the plan | row 9 | No take-back while the journey goes on. | W trwającej podróży nie ma „Cofnij”. |
| D-287 | row 11 of the plan | row 9 | The tab's sentence during a journey, and none after it. | Zdanie zakładki w podróży, po niej brak. |
| D-201 | row 12 of the plan | row 3 | What the journey screen says of practice. | Co ekran podróży mówi o wprawie. |
| D-447 | row 14 of the plan | row 1, row 8 | Records on the Siedziba card, none on Postać. | Rekordy na karcie w Siedzibie, na Postaci brak. |
| D-1013 | row 15 of the plan | row 2 | The switch also picks the strip's records. | Przełącznik wybiera też rekordy pasa. |
| D-1470 | row 16 of the plan | row 2, row 7 | Records on the strip and on the journey page. | Rekordy na pasie i na stronie podróży. |
| D-164 | none | the cycle's | Sentence moved to D-1532. | Zdanie przeniesione do D-1532. |

The request names the section of the new entries: "Journeys".

The invariant `journey-practice` keeps the task's sentence word for word. The exception for an older save stands in D-546, named in its *Derives from* beside D-1530. Its test is Slice 4's.

The clause `tests:` of D-201 is removed (its sentences changed). I compared it with the lines `decision:` and the tests in `tests/view/world-area.test.mjs` and `tests/view/character-skills.test.mjs`, reading the role test whole and the others by their lines. The unchecked part keeps the line staying after a completion and adds the journey screen.

## Pairs of examples of the entries marked the cycle's
- D-1531: complies: a journey ended in death 30 tiles from the camp leaving „Najdalej” 30 and „Najdalej z powrotem” as it was; a reset of „Mapy” alone leaving both records. violates: „Najdalej” raised only at a return or a death; a reset of „Mapy” alone setting the records to zero.
- D-546, D-164: no pair added.

## Checks
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, the 7 errors of concern 1.
- `git diff -U0`, added lines read and searched for a path or title of a private note and a name of a person: none (the only hits of the search were the two `+++` file headers).
- Words and sentences per paragraph of each changed and new decision, counted by a script of mine: all within 3 sentences, 300 words a paragraph, 600 a decision. The check reports no excess.
- Not run: any test or test directory (the slice changes only foundation text).

**Own-work check:** the requirement most likely unmet was the limit of 600 words, since three target entries were full. The count above and the check show none over it.

Walk: the slice alters no behaviour a user sees, as it changes foundation text only.

## Choices
- D-200 says a rank is bought on a journey "save while a manual map run goes on", reading the slice's "holds for the traveller too". I did not verify in the code that the purchase is refused at a traveller then.
- D-287: the task's „Po jej końcu tego zdania nie ma” is read as the tab saying nothing of the journey once it has ended. The old sentence would be false then, since „Restart” takes the present skills. The other reading (the old sentence stays after the end) would keep a false statement.
- D-201 adds that the screen says nothing of the threshold where it is 0 (task, To do 9).
- D-1470 leaves the order among equal „Najdalej” (first in the team, To do 7) to code and test, as the settlement row does not give it.
- The decisions hold no exact texts of the new card line, strip or window, which stand in the task (To do 6, 7, 10).
- The *Rationale* of D-1530 to D-1533 is my wording from the task's questions and accepted costs; no source gives it as such.
- No distance, name or reference in the given sentences was found untrue.

## Other places that state what changed
Searched: pause of the journey, skills of the journey, no practice paid, journey has no line of practice, od następnej podróży, the D-164 sentence, `decision:` lines of the changed numbers. Changed in my *Change*: D-164 (moved sentence), and in D-200 *Rationale* "a run keeps" to "a map run keeps", in D-201 "the line does not itself distinguish" to "the line of a map run".
Named only, outside my *Change*:
- `src/browser/view/character-trees.tsx:220`: the old sentence of the tab „Umiejętności”.
- `tests/view/journey-elsewhere.test.mjs:185`: expects that old sentence.
- `src/browser/view/world-area.tsx:179`: comment "A journey has no line of the practice."
- `src/browser/sim/journey.ts:265`: comment on „Restart” taking the skills of the journey.
- `tests/sim/journey-beside.test.mjs:194` and `tests/sim/journey-run.test.mjs:192,510`: test names and a comment with the old rule.
- The five test files of concern 1.

## Reach beyond the dispatch
- D-164 whole and the binding text of D-189, D-199, D-463, and search hits across the log: to find other statements of what changed.
- `.the-way/task-cycle/skill/foundation_step.md:15-75`: marks and the split of a full entry.
- `tests/view` lines of D-201: for the removed clause `tests:`.

## Working copies
`.runs/executor-1/` held two scripts (the edit and the word count); removed.

**Unread material:** none of the dispatch's ranges. The elements' example entries, which `way_of_working.md` step 1 asks for, were not read as such.

**Searches not found or unclear:**
- The slice's *Checks* expect no error from the foundation check with `--skip-test-citations`, while its *Goal* leaves quotations in tests broken, which that switch does not skip.
- The task's „Po jej końcu tego zdania nie ma” does not say whether another sentence stands there.
