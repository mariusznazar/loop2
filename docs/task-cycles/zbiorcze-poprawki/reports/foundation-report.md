# Foundation entries — report

Status: done. Commit 86b80c0d, `foundations/decisions.md` only, not pushed. No new number taken (D-931 to D-949 unused).

## Entries

### D-481 — row 1 (Foundation entries, row 1)
- EN: The break of a piece of clothing gives an event and one entry of the chronicle; the break of a shield gives neither.
- PL: Rozpadnięcie ubrania daje zdarzenie i jeden wpis kroniki; rozpadnięcie tarczy nie daje nic.
- Changed: binding sentences, *Verification* (`tests:` dropped), *Rationale*, *Rejected*.
- Pair words added, kept until the tests of Slice 7 hold the sentence: complies „the chronicle of that map run holding one entry of it”; violates „a piece of clothing that breaks with no entry of the chronicle; an entry of the chronicle at the break of a shield”.

### D-340 — row 1 (Foundation entries, row 2)
- EN: Each broken piece of clothing gives its own entry „{Przedmiot} pękł” at the minute of the break, in slot order, after what ended in that minute and before the next action and a death.
- PL: Każda rozpadnięta sztuka ubrania daje własny wpis „{Przedmiot} pękł” w minucie rozpadnięcia, w kolejności miejsc, po tym, co się skończyło, a przed następną czynnością i śmiercią.
- Changed: a new paragraph, *Relations* (derives from D-481), *Verification* (`tests:` dropped), *Rationale*, *Rejected* („as at clothing and a shield” is now „as at a shield”, and the ways of Q6 are added).
- The order and the place in the minute come from To do 14 of the task, not from the row's cell.
- Pair words added, kept until the tests of Slice 7 hold the sentences: complies „a cap and a tunic breaking in one game minute giving „Czapka z włókna pękła” and then the entry of the tunic”; violates „one entry for two pieces broken in one minute; the entry of a broken piece after the start of the next action”.

### D-831 — row 2 (Foundation entries, row 3)
- EN: A creature's answer to a blow, a kick and a throw starts when they hit, with the turn no longer: the time comes from the threat, else the answer is shorter, else it starts with the movement.
- PL: Zwierzę odpowiada na cios, kopnięcie i rzut w chwili trafienia, bez wydłużania tury: czas bierze się z grożenia, inaczej odpowiedź jest krótsza, inaczej rusza razem z ruchem.
- Changed: a new paragraph, *Verification* (`tests:` dropped), *Rationale*, *Rejected*. „no movement goes slower than its own length” stays word for word.
- Pair words added, kept until the tests of Slice 4 hold the sentences: complies „a creature that flinches when the thrown club reaches it, in a turn as long as before”; violates „a creature that flinches while the arm is still drawn back; a turn made longer to hold the flinch”.

### D-370 — row 3 (Foundation entries, row 4)
- EN: In the phone layout the end-of-run window may take all the room under the menu bar and the row of warnings, less 16 px at the bottom; the computer layout keeps a part of the window's height.
- PL: W układzie telefonu okno końca wyprawy może zająć całe miejsce pod paskiem menu i wierszem ostrzeżeń, z odstępem 16 px od dołu; na komputerze bez zmian.
- Changed: the height moved out of the first sentence into a paragraph of its own (limit of three sentences a paragraph), *Verification* (`tests:` dropped), *Rationale*, *Rejected*.
- Pair words added. Unless a test of Slice 6 holds the height, this pair stays and the description should quote it: complies „in the computer layout a window with many rules that never fired as tall as a part of the browser window (...); in the phone layout with no row of warnings the same window ending 16 px above the bottom of the screen”; violates „the window taller than the room it has (...); in the phone layout room kept for a row of warnings that does not stand”.

### D-379 — no mark (*Verification* only; Foundation entries, row 6 of Coverage)
- EN: Meaning unchanged.
- PL: Znaczenie bez zmian.
- **Differs from the task's wording (To do 16) and the handoff:** the sentence with „the six spell trees” is not reworded to „eight”. It stood in the `tests:` clause, and the template says a change that touches *Verification* removes that clause. So the false count is gone and no „eight” stands anywhere. Put this before the human.
- „twenty-one character skills” was true (`tests/sim/spells-data.test.mjs` asserts 21). It left with the same clause.
- The unchecked part and both pairs keep their meaning; „the other prices” reads „some prices of the branches”.

### D-311 — no mark (*Verification* only)
- EN: Meaning unchanged; the „violates” example no longer says „or drawn as the main button”.
- PL: Znaczenie bez zmian; z przykładu „violates” schodzi „or drawn as the main button”.
- Confirmed first: `tests/view/run-header.test.mjs:249` asserts that „Zakończ” has class `button destructive dense` and that only „Pauza”/„Wznów” is `main`, under a `decision: D-311` line.

Row 4 of *Settlements to record* (a comment in a test) was not mine and is not written.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 3 errors, all expected until Slice 7. `tests/sim/clothing.test.mjs:222`, `tests/sim/shield.test.mjs:181` and `:226` quote the old sentence of D-481 („The break of a piece of clothing or of a shield gives no event ...”).
- New sentence those lines can quote: „The break of a shield gives no event of the simulation and no entry of the chronicle, and the record of a turn of an encounter holds nothing of it.” and „The break of a piece of clothing gives one event of the simulation and one entry of the chronicle (D-340).”
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- No tests run.
- Return step: remove from *Verification* of D-481, D-340, D-831 and D-370 what the new tests of Slices 4, 6 and 7 hold.

## Working copies

`.runs/foundation/` (two edit scripts, a search script, its output, a diff) — removed.

## Searches not found or unclear

- D-379: the old unchecked part names „the size of the gain of „Wprawne oko”” and the prices of „Wprawne oko” and „Pełna garść”, while `tests/view/character-skills.test.mjs`, in „the numerical branches of the other trees read as they do today”, seems to check them under a `decision: D-379` line. It was left as it stood, since this change does not alter that part.
