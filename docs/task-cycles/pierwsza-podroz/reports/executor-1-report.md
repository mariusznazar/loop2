# Report - executor, slice 1 (foundation entries)

**Status:** done with concerns

## Concerns

1. Word limits (600 words of binding sentences) left no room in D-280, D-447, D-311, D-96, D-305, D-325, D-329 and D-402. Those are unchanged. Rows 2, 4, 6 and 7 are written as new decisions D-1472 to D-1475, which the plan's table does not name. Later slices that quote row 2, 4 (the menu link and the line), 6 or 7 must quote these numbers:
   - row 4: D-1472 (menu link, line of the character) and D-505 (tile);
   - row 2: D-1473;
   - row 6: D-1474;
   - row 7: D-1475.
2. Not stated by any row and left out of the foundation, so the slices take them from the task document: the card's disabled button and „Podróż jest niezakończona. Wróć do niej...” (To do 3), „Podejrzyj podróż” (To do 11), the details of the end window (To do 10), and the kept journey pace through resets (To do 4).
3. D-325 and D-329 (plan row 1): the strip and the journey card are stated in D-1470, which derives from both; neither needed a sentence that fits.
4. Invariant `page-address-fragment` (plan row 14) is unchanged: its sentence („only a screen that D-281 names”) already covers the two new addresses.

## Files and commits

Base cfd1bea365aacb6d822787e4643f59c9f342be5d. Added / removed lines:

- `foundations/decisions.md` 184 / 53 (the removed lines are fields: Verification, Rejected, Relations, and the sentence of the section Journeys; no binding sentence was removed or reworded)
- `foundations/glossary.md` 3 / 3
- `foundations/invariants.md` 1 / 1

Commits: 41f1a79532342d2a572a69e56e6327501160fb8c, 3f8578671 (not pushed).

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` - exit 0, 0 errors.
- `python -B .the-way/elements/common/foundation_check.py` - exit 0, 0 errors; no quotation of a test reported as standing in no entry.
  - One listed line, to name in the request: `design-token-contrast` reads `test` and its sentence changed while `tests/invariants/test_design_token_contrast.py` did not. It now also says: the role of each land D-41 gives has at least 3:1 against `tile-hidden`, and `character` has at least 3:1 against that role.
- `python -B .the-way/instruction-files/check_instructions.py` - 0 error, 0 warn.
- Not run: any test file (no code changed; the slice's Checks name none), `npm test`.
- No invariant test was altered.

## Own-work check

Requirement most likely missed: a row loses meaning or a quoted sentence moves when a full decision cannot take a sentence. Check: each of rows 1-17 and the project decision has an entry below, and the full foundation check finds every test quotation. Result: passes.

## Walk

None: the slice alters no behaviour a user sees.

## Entries

Mark and plan row, then the meaning in English and in Polish. "Table row n" means `Foundation entries, row n`.

| Entry | Mark | Table row | English | Polski |
|---|---|---|---|---|
| D-1470 (new) | row 1 | 1 | The journey strip above the regions of Mapy leads to the journey page with its card, or to the journey's screen; the card has no judging, loop, practice line or list of rules not carried out. | Pas „Podróż” nad krainami prowadzi na stronę podróży z kartą albo na ekran podróży; karta nie ma oceny, pętli, linii o wprawie ani listy reguł. |
| D-272 | the cycle's (row 1 plus labels) | 1 | The journey's pictures and the short labels on them are allowed, as is the character on the card's tile. | Obrazki podróży i krótkie napisy na nich są dozwolone, także postać na kafelku karty. |
| D-1473 (new) | the cycle's (row 2, narrows D-311) | 2 | The journey screen is laid out as a map run's, with land and distance in place of the condition bar. | Ekran podróży jest jak ekran przejścia, z krainą i odległością zamiast paska warunku. |
| D-368 | rows 3 and 5 | 3, 5 | The journey's end window says how far the character went and, after death, where it died; after the opening solve „Otwarte: podróż →” comes first. | Okno końca podróży mówi, jak daleko postać zaszła i gdzie zginęła; po otwierającym rozwiązaniu pierwszy jest „Otwarte: podróż →”. |
| D-1472 (new) | the cycle's (row 4, narrows D-447) | 4 | The journey has its own menu link beside the map run's, and the character's line says land and minute. | Podróż ma własny odnośnik w pasku, a linia postaci mówi krainę i minutę. |
| D-505 | the cycle's (row 4 plus endings) | 4 | A character on a journey takes no pick and its tile says the land, and how the journey ended. | Postać w podróży jest nie do wybrania, a kafelek mówi krainę i jak podróż się skończyła. |
| D-53 | row 5 | 5 | „Otwarte: podróż →” leads to the journey page. | „Otwarte: podróż →” prowadzi na stronę podróży. |
| D-1474 (new) | the cycle's (row 6, narrows D-96) | 6 | With a journey and no map run in the save, signing in opens the journey's screen. | Gdy w zapisie jest sama podróż, po zalogowaniu otwiera się jej ekran. |
| D-1475 (new) | the cycle's (row 7, narrows D-305) | 7 | In a journey the mark has only two reasons: contradicting conditions and a covering „Wędruj”. | W podróży znak ma tylko dwa powody: sprzeczne warunki i zasłaniające „Wędruj”. |
| D-130 | row 8 | 8 | A journey has its own „1×”/„2×” switch and the choice is saved. | Podróż ma własny przełącznik „1×” i „2×”, pamiętany w zapisie. |
| D-164 | row 9 | 9 | A map run and a journey each have their own copy, changed apart. | Przejście i podróż mają każde swoją kopię, zmienianą osobno. |
| D-171 | row 9 | 9 | The journey screen shows its copy as the map run screen does. | Ekran podróży pokazuje swoją kopię jak ekran przejścia. |
| term „trip plan” | row 9 | 9 | What a character takes into a map run or a journey and brings out. | Co postać bierze na przejście albo w podróż i co wynosi. |
| term „camp program” | row 9 | 9 | Opposed to the map program, which serves a map run, a journey or a loop. | W przeciwieństwie do programu na mapę, także w podróży. |
| D-310 | row 10 | 10 | Journey texts say „w tej krainie”, „w odkrytym świecie”, „podróż”. | Napisy podróży mówią „w tej krainie”, „w odkrytym świecie”, „podróż”. |
| D-172 | row 10 | 10 | The line about a changed saved program says „w tej podróży”. | Linia o zmienionym programie mówi „w tej podróży”. |
| D-287 | the cycle's (row 10 plus the task's wording) | 10 | The screen Postać of a journey's character says the journey sentences in the tabs Wyposażenie and Umiejętności. | Ekran Postać mówi w zakładkach zdania o niezakończonej podróży. |
| D-118 | the cycle's (row 11, narrows D-402) | 11 | Solving „Las — głębiej” teaches „Idź — obóz”, also after loading an older save and after resetting „Odkrycia” alone. | Rozwiązanie „Las — głębiej” daje „Idź — obóz”, także po wczytaniu starszego zapisu i po wyzerowaniu samych „Odkryć”. |
| D-548 | row 11 | 11 | Carrying adds „Idź — obóz” where that map is solved. | Przeniesienie zapisu dodaje „Idź — obóz” przy rozwiązanej mapie. |
| D-41 | row 12 | 12 | A known tile of a journey takes its land's colour, as on the scene. | Odkryty kafelek podróży ma kolor krainy, jak na scenie. |
| D-42 | row 12 | 12 | Each land colour has at least 3:1 against `tile-hidden`. | Każdy kolor krainy ma co najmniej 3:1 wobec nieodkrytego. |
| invariant `design-token-contrast` | row 12 | 12 | The land roles join the checked pairs. | Role krain wchodzą do sprawdzanych par. |
| D-207 | row 13 | 13 | A journey is saved at the same moments as a map run. | Podróż zapisuje się w tych samych chwilach co przejście. |
| D-281 | row 14 | 14 | `#/mapy/podroz` and `#/postac/{n}/podroz` name the journey's page and screen. | Te dwa adresy to strona i ekran podróży. |
| D-283 | row 15 | 15 | Leaving the journey screen pauses it. | Wyjście z ekranu podróży ją zatrzymuje. |
| D-338 | row 16 | 16 | A journey has its own chronicle. | Podróż ma własną kronikę. |
| D-339 | row 16 | 16 | The journey's chronicle lives and loads as the map run's. | Kronika podróży żyje i wczytuje się jak kronika przejścia. |
| term „chronicle” | row 16 | 16 | The page's record of a map run or a journey. | Zapis strony z przejścia albo podróży. |
| D-344 | row 17 | 17 | A return gives the chronicle entry „Postać wróciła do obozu”. | Powrót daje wpis „Postać wróciła do obozu”. |
| D-1471 (new) | the cycle's (projected; Relations and Verification were TODO) | 18 | Journeys open at the solving of „Las — głębiej”, with every land from the first one. | Podróże otwiera rozwiązanie „Las — głębiej”, ze wszystkimi krainami od razu. |

Verification of the altered entries that had the clause `tests:` (D-130, D-283, D-338, D-339): the clause is removed, and the parts no test holds are named. D-130, D-283, D-338 and D-339 were judged by the quotations of their `decision:` lines and the names of the tests under them; the test bodies were not read one by one against each clause.

## Added pairs of the cycle's entries, word for word

The pairs of D-1472 to D-1475 hold until the tests of the later slices stand; D-1471's fills a field the projected entry left `TODO`. D-1470 (row 1) has the same kind of temporary pair.

- D-1471 - complies: „a character going on a journey into a world with Martwa strefa while the player has solved no map of that land”; violates: „a journey of a team that has not solved „Las — głębiej””. Relations: `derives from D-1161 · derives from D-180`.
- D-1472 - complies: „the screen of a map run holding the link to the journey of another character”; violates: „one link of the menu bar that leads to the journey while it hides the link to the map run”.
- D-1473 - complies: „the header of the screen of a journey naming the land and the distance from the camp after the minute”; violates: „a screen of a journey with the program under the world in a window 1280 px wide”.
- D-1474 - complies: „a sign-in with a map run and a journey saved opening the map run”; violates: „a sign-in with a journey alone saved opening Siedziba”.
- D-1475 - complies: „a rule of a journey under conditions that cannot hold together showing the mark”; violates: „a rule of a journey marked because it asks for more sticks than the character can gather”.

Sentences the cycle added beyond the rows:

- D-272: „The page of a journey has a picture of the three lands at its top ... „Wyślij w podróż” too.” and „The label „Las · Pustkowie · Martwa strefa” on that strip and, at the lower edge of the picture of that page, „Podróż” and „Świat bez końca, za każdym razem nowy” are such short labels too ...” (task To do 2, 3; mock-up `pytanie-4a.png`).
- D-505: the endings „ · postać zginęła” and „ · postać wróciła” (task To do 3).
- D-287: the two sentences „Podróż jest niezakończona. ...” (task To do 7).

## Precedence recorded (WAY-25), with the passages that give the outcome

- D-118 narrows D-402: row 11 „Kto ma rozwiązaną mapę „Las — głębiej”, ten zna „Idź — obóz”: od jej rozwiązania, od wczytania starszego zapisu i po wyzerowaniu samych „Odkryć”.”
- D-1472 narrows D-447: row 4 „Do podróży prowadzi z każdego ekranu własny odnośnik w górnym pasku, obok odnośnika do przejścia mapy, a linia postaci mówi krainę i minutę podróży.”
- D-1473 narrows D-311: row 2 „Ekran podróży jest ekranem przejścia mapy, a w miejscu paska warunku stoją kraina i odległość od obozu.”
- D-1474 narrows D-96: row 6 „Po wczytaniu gry otwiera się przejście mapy, jeśli jest, a sama podróż otwiera swój ekran.”
- D-1475 narrows D-305: row 7 „W podróży znak reguły, która na pewno nie ruszy, ma tylko dwa powody: sprzeczne warunki i zasłaniające „Wędruj”.”

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| New decisions for rows 2, 4, 6, 7, all in the section Journeys | Moving parts out of the full decisions to make room | Entries move to other numbers or sections |
| D-1470 states only row 1 | Writing the whole of To do 2 and 3 into it | The details stay only in the task document |
| D-280, D-447 not altered for row 4 | A sentence in them (over the limit) | A reader of D-280 alone does not see the journey link |
| D-505 carries the tile's line, with no minute | Minute on the tile (D-505 gives none, task To do 3 gives none) | One sentence to change |
| D-1475 says „as it does in a map run”, taking over the timing and clearing of the mark (task To do 9) | The two reasons alone with no timing | One clause to change |
| D-283 says no stage („Do zadania podroz-w-tle”) | Naming the later task | The later task edits the sentence |

## Places

**Other places that state what changed:** searched „takes into a map run”, „brings the Understanding back”, „record the page keeps”, the sentence of the section Journeys, „map run or an earning loop.”, „`tile-revealed` a place known”, „„Odkrycia” alone”. Found and changed: the three glossary definitions. Named, outside my Change, not changed: tests quoting D-41 (`tests/view/world-area.test.mjs:758`) and D-402 (`tests/sim/camp-programs.test.mjs:493`, `tests/view/start-anew-window.test.mjs:234`), whose quotations still stand word for word; `tests/invariants/test_design_token_contrast.py`, which Slices 5 and 11 extend for the land roles. The search was by these phrases, not by every distinctive word of each row.

**Reach beyond the dispatch:**

- D-212, D-546, D-1147 and the lines of the log that name a journey: searched, to see what is already stated.
- Mock-ups `pytanie-4a.png` and `pierwsza-podroz-1.png`: to see which text stands on a picture (D-272).
- `definicja_projektu_7_loop2.md`, In scope and the projected entry: the whole projected entry of D-1471 and the ways not chosen (points 21, 24, 29, 30).
- The `read.md`, `decide_entry.md`, `draft.md`, `write.md` files beside the element skills.

**Working copies:** `.runs/slice-1/.runs/executor-1/` held an edit script and two check outputs; removed with the directory.

**Unread material:** the elements' `examples.md` files; `elements/common/projected_mode.md`; `decision_index.py` was not run (the dispatch named the ranges). D-212 and D-546 were read only in part.

**Searches not found or unclear:**

- `task-cycle/skill/foundation_step.md` asks for the mark `the cycle's` on an entry that records a new precedence, and also says a link written into Relations does not make an entry `the cycle's`; I took the first for D-118 and D-1472 to D-1475.
- The plan's table assigns rows to decisions whose word limit leaves no room for a sentence.
