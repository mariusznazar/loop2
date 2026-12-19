# Foundation entries, part A — report

Status: done with concerns

Commits on `task/samouczek`:
- `f55a7bd7` — `foundations/decisions.md`, `foundations/glossary.md`: D-482 replaced, D-518 to D-530 added in the section "Tutorial", D-517 withdrawn, two glossary terms.
- `e8fd20b2` — four lines `decision: D-482` re-pointed in tests that outlive the old tutorial (see "Reaches beyond the handoff").

## Numbers for the next writers

| Number | Question (short) | Carries (plan row / task row of *Settlements to record*) |
|---|---|---|
| D-482 | How does the game teach a new player? | plan row 1 (projected, replaced whole in place) |
| D-518 | How does the game show the player how a character picks a program rule? | plan row 2 (projected) + plan rows 42, 47 (task rows 19, 24) |
| D-519 | Which map run the player starts begins paused? | plan row 3 (projected) |
| D-520 | At which visit do the steps of the first visit stand? | plan rows 25, 41 (task rows 1, 18) |
| D-521 | How do the steps of Mapy go from the catalogue to the page of a map? | plan row 26 (task row 2) |
| D-522 | Does the step „Wyposażenie” change the tab? | plan row 39 (task row 16) |
| D-523 | When does the window of the first skills stand? | plan rows 27, 28 (task rows 3, 4) |
| D-524 | When does the window of the first bracket stand? | plan row 29 (task row 5) |
| D-525 | Step of a later moment / first play of the animation while the element is hidden | plan row 30 (task row 6) |
| D-526 | How many hints of the tutorial stand at once? | plan row 33 (task row 9) |
| D-527 | Where does the step of a rule that cannot start stand? | plan rows 32, 46 (task rows 8, 23) |
| D-528 | When does a hint stand again once the hints are brought back? | plan rows 37, 40 (task rows 13, 17) |
| D-529 | What stays in reach while a step or a window stands? | plan rows 43, 44, 45 (task rows 20, 21, 22) |
| D-530 | In which form does a text of the tutorial take the character's name? | plan row 36 (task row 12) |
| D-517 (withdrawn) | — | plan row 31 (task row 7); successors D-525 · D-482 |
| glossary „hint of the tutorial” | — | plan row 22 (projected) |
| glossary „step of the tutorial” | — | plan row 23 (projected) |

The rule-state-from-pick row (plan row 20) needs D-518 in its *Derives from*: D-518's *Verification* already names `invariants: rule-state-from-pick`.

## Entries

### D-482 — projected (plan row 1)
- EN: The game teaches a new player along a path and at moments, with steps, windows and the first play of the animation of the pick, whose texts, places and moments stand in the game's data, counted as shown once and brought back by the player, a step of a first visit or a window taking everything under it out of reach and a step of a later moment leaving everything in reach.
- PL: Samouczek prowadzi ścieżką: kroki z podświetleniem przy pierwszej wizycie w Siedzibie, na Postaci, na Mapach i na pierwszej wyprawie, okna na środku ekranu przy nowej części gry i pierwszym nawiasie, pojedyncze kroki w późniejszych chwilach. Teksty stoją w danych gry i mogą mówić, co gracz robi dalej, a na pierwszej wyprawie krok na kliknięcie gracza dopisuje regułę „Zawsze → Eksploruj” tak, jak dopisuje ją D-123.
- Binding sentences, *Scope*, *Based on*, *Relations*, *Rationale* and *Rejected* word for word as projected. *Verification*: the projected `tests: TODO — …` is replaced by a pair alone, since no line `decision:` stands yet; the projected pair stays, with these items added, kept only until the tests of this change hold the sentences (the return step drops them):
  - added to complies: „the steps of the first visit of Siedziba standing one after another over the dimmed screen, each with its number, „Dalej” and „Pomiń”, and counting as shown together after the last of them or after „Pomiń”; the step of a chill standing at the cell of temperature while the map run goes on and closing when the chill ends”
  - added to violates: „a hint counted as shown that never stood on the screen; a hint brought back that stands again only at the first occurrence of its moment in a game”
  - The line opening the pair reads „an agent compares a change with the decision:” in place of the projected „For what a new or changed text … an agent compares a change with the part no test holds:”, which returns once the tests stand.

### D-518 — projected, with task rows 19 and 24 (plan rows 2, 42, 47)
- EN: The animation of the pick lights up the rows of the program from the top with the marks of the function that picks the rule, plays by itself the first time the copy holds two rules and at each click on its button, pausing the map run until „Wznów”; during the play the button and „Pokaż jeszcze raz” start it again, „Rozumiem” stops it, „Wznów” ends it and resumes, „Restart” and „Zakończ” end it with the map run; on an ended map run the button plays the last minute with no pause and no step.
- PL: Animacja wyboru reguły zapala wiersze programu od góry ze stanem z funkcji wyboru, gra sama przy pierwszych dwóch regułach i na żądanie, a wyprawa stoi wtedy na pauzie do „Wznów”; w czasie odtworzenia przycisk i „Pokaż jeszcze raz” zaczynają od nowa, „Rozumiem” zatrzymuje, „Wznów” kończy i wznawia, „Restart” i „Zakończ” kończą razem z wyprawą; na skończonej wyprawie przycisk gra ostatnią minutę bez pauzy i bez kroku.
- Paragraph 1, *Scope*, *Based on*, *Relations* as projected; paragraphs 2 and 3 are task rows 19 and 24, the row 24 reading kept in the binding sentence („the pause of the first paragraph holding only a map run that still goes on”), as the human ordered it written. *Rationale*: projected, plus the reasons of rows 19 and 24 from punkt 9 and Q21 (the human's reason for b1). *Rejected*: projected, plus Q21 a with the human's reason; Q21 b2 left out as a way of the process (a reading).
- *Verification*: `invariants: rule-state-from-pick.` as projected; the projected `tests: TODO` replaced by a pair kept until the tests stand:
  - complies: the animation playing by itself when the copy first holds two program rules, with its step „Jak {imię} wybiera regułę”, the map run paused while it plays and after it until „Wznów”; „Pokaż jeszcze raz” during the play starting it again from the top; „Wznów” during the play taking the marks off and resuming the map run; after a death, once the end-of-run window is closed, its button playing the marks of the last game minute with no step
  - violates: the map run passing game minutes under the marks while the animation plays; a click on its button during the play that lets the play run on from where it stood; the marks left standing after „Wznów”; its button gone from the header of the program of a map run that has ended

### D-519 — projected (plan row 3)
- EN: The first map run the player starts in a game, and the first after the hints are brought back, begins paused at its first game minute until „Wznów”, skipped steps or not; every other map run, a restart included, begins running.
- PL: Pierwsza wyprawa w grze — i pierwsza po przywróceniu podpowiedzi — startuje na pauzie i stoi do „Wznów”, także gdy gracz pominie samouczek; każda inna wyprawa, także restart, rusza od razu.
- All fields as projected except *Verification*, whose `tests: TODO` is replaced by a pair kept until the tests stand:
  - complies: the first map run of a new game standing paused at its first game minute, its clock still, until „Wznów”, after „Pomiń samouczek” too; a „Restart” of that map run beginning running
  - violates: the first map run passing game minutes under the window „Jak myśli {imię}”; the first map run after „Pokaż podpowiedzi od nowa” beginning running; the second map run of a game beginning paused

### D-520 — the cycle's (task rows 1, 18)
- EN: The steps of the first visit of Siedziba, Postać and Mapy stand at the first visit, and after a bring-back at the next, at which each can stand — a character at the camp, on Postać the character shown — and also during a visit once that comes true, counting as shown only once they stand; a visit of Mapy that begins on the page of a map is no such visit, the steps waiting for the catalogue and standing from „1 z 3”.
- PL: Kroki pierwszej wizyty Siedziby, Postaci i Map stają przy pierwszej (po przywróceniu — następnej) wizycie, w której każdy może stanąć — postać w obozie, na Postaci pokazana postać — także w trakcie wizyty, gdy to zacznie być prawdą; wizyta Map zaczęta na stronie mapy nie jest taką wizytą, kroki czekają na katalog i stają od „1 z 3”.
- *Rejected*: Q17 b with its lack; Q17 a2 left out as a reading only. Pair (kept until the tests stand):
  - complies: Siedziba of a new game, its team empty, standing with no step beside the field of the first character's name, and its first step standing right after „Załóż”; the steps of Postać standing once the character the screen shows comes back to the camp during the visit; a reload on the page of a map in the middle of the steps of Mapy leaving that page with no step and the steps standing from „1 z 3” at the next visit of the catalogue
  - violates: the steps of Siedziba counted as shown at a visit of a team with no character at the camp; the step „Pierwsza wyprawa” standing at a card that holds no „Wybierz mapę →”; the second step of Mapy standing first on a page of a map entered by its address

### D-521 — the cycle's (task row 2)
- EN: „Dalej” of the first step of Mapy opens the page of the first map of the catalogue that waits, else Skraj lasu, where steps 2 and 3 stand; „Pomiń” leaves the player on the catalogue; that „Dalej” is none of D-330's three clicks and changes none.
- PL: „Dalej” pierwszego kroku Map otwiera stronę pierwszej czekającej mapy katalogu, a gdy żadna nie czeka — Skraju lasu, i tam stoją kroki 2 i 3; „Pomiń” zostawia gracza na katalogu; to „Dalej” nie jest żadnym z trzech kliknięć D-330.
- *Rejected*: Q3 a and Q3 c with their lacks against the mockup; Q3 b2 left out as a reading only. Pair:
  - complies: „Dalej” of „1 z 3” in a new game opening the page of Skraj lasu with „2 z 3” at its section „Cel”; „Dalej” where every open map is solved opening the page of Skraj lasu; „Pomiń” of „1 z 3” leaving the catalogue on the screen with no step
  - violates: the first step of Mapy waiting for the player to click the circle of a map; „Dalej” of the first step opening the page of a map that is solved while another map waits; the circle of the map no longer opening its page during the steps

### D-522 — the cycle's (task row 16)
- EN: The step „Wyposażenie” picks the tab „Wyposażenie” where it is not picked, and the tab stays picked after the steps.
- PL: Krok „Wyposażenie” wybiera zakładkę „Wyposażenie”, gdy nie jest wybrana, i po krokach zostaje ona wybrana — samouczek nie przywraca poprzedniej.
- *Rejected*: `unknown` (the row's source keeps no way). Pair:
  - complies: the step „Wyposażenie” standing on Postać with „Umiejętności” picked picking „Wyposażenie” and lighting up its content; after „Rozumiem” of the last step „Wyposażenie” still picked
  - violates: the step „Wyposażenie” lighting up a tab whose content is hidden; the tab „Umiejętności” picked again after the last step

### D-523 — the cycle's (task rows 3, 4)
- EN: The window of the first skills stands at the first entry to Postać on which the tab „Umiejętności” stands, with that tab; where it and the steps of Postać fall on one entry, the steps stand first and the window after the last step or „Pomiń”.
- PL: Okno pierwszych umiejętności staje przy pierwszym wejściu na Postać, na którym stoi zakładka „Umiejętności”; gdy przypada razem z krokami Postaci, najpierw stoją kroki, a okno po ostatnim kroku albo po „Pomiń”.
- *Rejected*: Q4 b, c, d1 and Q13 b, c with their lacks; Q4 a2 and d2 left out as readings only. Pair:
  - complies: the window „{imię} nabiera wprawy” standing at the first entry to Postać that shows the tab „Umiejętności”, before any click on that tab; on an entry that holds the steps of Postać too, the window standing after „Pomiń”
  - violates: the window standing only at the first click on the tab „Umiejętności”; the window standing over the first step of Postać

### D-524 — the cycle's (task row 5)
- EN: The window of the first bracket stands when a bracket first stands in the editing of a rule or of a rule group, made by the player or found in the program, and the map run goes on under it.
- PL: Okno pierwszego nawiasu staje, gdy w edycji reguły albo grupy reguł pierwszy raz stoi nawias — zrobiony przez gracza albo zastany w programie — a wyprawa biegnie dalej.
- *Rejected*: Q5 b and c1 with their reasons; Q5 c2 left out as a reading only. Pair:
  - complies: the window „Warunki w ramkach” standing at the first opening of the editing of a rule group whose condition holds a bracket, the clock of the map run going on under it; the window standing at the first „+ nawias” of the player
  - violates: the window standing only at a bracket the player makes, not at one already in the program; the map run paused while the window stands

### D-525 — the cycle's (task row 6)
- EN: A step of a later moment and the first play of the animation stand only while their element is on the screen; while it is hidden they neither stand nor count as shown, and they stand when it comes back while the moment lasts, the animation when the list comes back with two rules still in the copy, pausing the map run then.
- PL: Krok późniejszej chwili i pierwsze odtworzenie animacji stoją tylko, gdy ich element jest na ekranie; póki jest schowany, nie stoją i nie liczą się jako pokazane, a stają, gdy element wraca, jeśli chwila trwa — animacja, gdy wraca lista programu, a kopia wciąż ma dwie reguły, i wtedy wyprawa staje w pauzie.
- *Rejected*: Q6 c with the reason the source keeps (it goes against D-482's „at the element it speaks of”); Q6 a2 (a reading) and Q6 b (the choice left to the cycle, a way of the process) left out. Pair:
  - complies: the step of a discovery standing at the band once „Gotowe” brings back the list, where the band still stands; the step at an amber bar of a rule in a folded group standing once the group is unfolded, where the bar is still amber; the animation playing by itself once the list comes back, where the copy that reached two rules in the editing still holds them
  - violates: a step of a later moment standing over the editing of a rule; a step counted as shown while the tab „Program” of the phone layout is not picked; the first play of the animation lost because the second rule was added in the editing

### D-526 — the cycle's (task row 9)
- EN: One hint of the tutorial stands at a time; a hint whose moment comes while another stands waits, uncounted, and stands after it while its moment lasts, waiting hints in the order their moments began.
- PL: Naraz stoi jedna podpowiedź; ta, której chwila przychodzi, gdy stoi inny krok albo okno, czeka, nie licząc się jako pokazana, i staje po jego zamknięciu, jeśli chwila trwa; czekające stają w kolejności rozpoczęcia chwil.
- *Rejected*: Q15 b1 with its cost; Q15 b2 left out as a reading only. Pair:
  - complies: at the band of a discovery that names the campfire, the step of a discovery standing first and the step on the campfire after its „Rozumiem”; a step of a discovery waiting under the window of the first bracket and standing once that window closes, where the band still stands
  - violates: two steps standing one under another at one element; a step counted as shown while a window stands over its place

### D-527 — the cycle's (task rows 8, 23)
- EN: A rule whose action goes on while another wins starts no moment of a rule that cannot start; the step stands only at an amber bar, at the highest on the screen, moves to the highest other amber bar when its bar stops being amber, and the moment lasts while any bar is amber.
- PL: Reguła, której czynność trwa, gdy wygrywa inna, nie zaczyna chwili reguły, która nie może ruszyć; krok stoi tylko przy bursztynowym pasku — najwyższym na ekranie — przechodzi do najwyższego innego, gdy jego pasek przestaje być bursztynowy, a chwila trwa, póki jakikolwiek pasek jest bursztynowy.
- *Rejected*: Q14 (2.1) b and Q20 a with their reasons; Q14 (2.1) a2 left out as a reading only; Q14 (2) b not taken, since row 8 says the rules that start the moment are not its matter. Pair:
  - complies: a rule whose action goes on under its bar in `running`, an amber reason beside it, starting no step until its action ends and its bar turns amber; with rule X amber from minute 5 and rule Y from minute 7, the step standing at X and moving to Y when X stops being amber
  - violates: the step „Pomarańczowy pasek” standing at a bar in `running`; the step closing when its rule stops being amber while another bar on the screen stays amber

### D-528 — the cycle's (task rows 13, 17)
- EN: A moment that lasts when the hints are brought back is their next occurrence, so its step stands at once; brought back, the window of the first skills stands at the next entry to Postać with the tab, and the window of the first bracket at the next editing with a bracket, at once if one is open, or when the player closes the still open menu „Konto”.
- PL: Chwila, która trwa w chwili przywrócenia podpowiedzi, jest ich następnym wystąpieniem, więc krok staje od razu; przywrócone okno umiejętności staje przy następnym wejściu na Postać z zakładką, a okno nawiasu przy następnej edycji z nawiasem — od razu, gdy jest otwarta, a przy otwartym menu „Konto” po jego zamknięciu.
- *Rejected*: `unknown` (neither row's source keeps a way). Pair:
  - complies: „Pokaż podpowiedzi od nowa” clicked while the band of a discovery stands, and the step of a discovery standing at that band once the menu „Konto” closes; the window of the first skills standing again at the next entry to Postać that shows „Umiejętności”; the window of the first bracket standing at the closing of the menu „Konto”, over an editing with a bracket opened before the click
  - violates: the step of a discovery waiting for the next discovery though the band still stands; the window of the first skills never standing again once the hints are brought back; the window of the first bracket standing over the open menu „Konto” and its sentence „Podpowiedzi wrócą, gdy przyjdzie ich chwila.”

### D-529 — the cycle's (task rows 20, 21, 22)
- EN: While a step of a first visit or of the first map run or a window stands, the menu bar is dimmed and out of reach and the row of warnings stays light; Escape does nothing there and presses „Rozumiem” at a step of a later moment, closing first what the player opened beside it; scrolling stays, the frame moving with its element, and Space and Enter press a step's button.
- PL: Póki stoi krok pierwszej wizyty, krok pierwszej wyprawy albo okno, pasek menu jest przyciemniony i poza zasięgiem, a wiersz ostrzeżeń jasny; Escape nic tam nie robi, a przy kroku późniejszej chwili naciska „Rozumiem”, najpierw zamykając to, co otworzył gracz; przewijanie zostaje, ramka idzie za elementem, a Spacja i Enter naciskają przycisk kroku.
- *Rejected*: Q18 (1) a, a′, b, (2) b and (3) b, each with its cost or lack. Pair:
  - complies: under a step of Siedziba the item „Mapy” of the menu bar dimmed and taking no click, a warning of a failed save under the bar standing light; Escape at a step of a chill closing it, and at a step of the first map run doing nothing; with the menu „⋯” open beside a step of a chill, a first Escape closing the menu and a second the step; the strip of a region scrolling by the wheel under the first step of Mapy, its frame moving with it
  - violates: „Pokaż podpowiedzi od nowa” reached during the steps of the first map run; Escape at a window pressing „Pomiń samouczek”; the page standing still at the wheel while a step stands

### D-530 — the cycle's (task row 12)
- EN: A text of the tutorial takes the character's name only in the nominative and holds no word whose form follows the sex of the character or of the player.
- PL: Imię postaci wchodzi do tekstu samouczka tylko w mianowniku, a tekst nie ma słów zmieniających się z płcią postaci albo gracza.
- *Rejected*: `unknown` (the row's source keeps no way). Pair:
  - complies: „Samouczek · 1 z 3 · To jest {imię}”; „Wybierz mapę dla tej postaci.”; „Tu postać działa sama”
  - violates: „Wybierz mapę dla {imienia}”; „Tu {imię} działa sama”; „Bursztynowe czekają na ciebie, zielone już rozwiązałeś”

### D-517 — withdrawn (task row 7, plan row 31)
- EN: The decision on the hints of the column of the program during the editing leaves the log; D-525 gives the same more widely, and the second place of the step on the campfire stands in D-482.
- PL: Decyzja o podpowiedziach kolumny programu w czasie edycji wychodzi z dziennika; to samo, szerzej, mówi D-525, a drugie miejsce kroku o ognisku stoi w D-482.
- Row in „Withdrawn identifiers” with successors `D-525 · D-482`.

### Glossary „hint of the tutorial” and „step of the tutorial” — projected (plan rows 22, 23)
- Written word for word as projected, at the end of `foundations/glossary.md`, *Not* `none`.
- EN / PL: as the projected meanings — „Podpowiedź samouczka to krok, okno albo pierwsze samoczynne odtworzenie animacji wyboru reguły, którymi gra uczy nowego gracza; pokazuje się raz i wraca dopiero po przywróceniu podpowiedzi.” / „Krok samouczka to ramka, która podświetla jeden element ekranu, z tekstem i przyciskami, a krok pierwszej wizyty ma też numer wśród kroków ekranu i przycisk pominięcia.”
- Uses of „hint(s) of the tutorial” in the foundation (D-04, the decision on saving right after a hint counts as shown, D-280, D-40, D-44, D-499, the *Rationale* of D-329 and the *Rejected* of the decision at line 12669 before the change) keep a meaning the definition holds; D-40, D-44 and D-499 change under plan rows 5, 6 and 18, which are not mine. „step(s) of the tutorial” had no use before the change.

## Questions taken to the human's side as recommendations

1. **D-482 kept whole, nothing moved out of it.** The handoff says to move from D-482 into the new decisions the part on the same matter. I did not: row 1 writes D-482 whole as the human approved it, the task gives the move as optional („może przenieść”), and the template moves a part only to make room for a sentence; here each row goes to a new decision anyway. Moving sentences would make D-482 differ from the approved projected wording, and the slices that quote D-482 would cite numbers that no longer hold those sentences. Cost of leaving it: some matters have their base in D-482 and their detail in a new decision, which each new decision links with `derives from D-482`. Undoing is cheap: the move can still be made before the merge.
2. **Row 7 found D-517, not a sentence of D-288.** Task 5 wrote that sentence as its own decision, D-517 („narrows D-482”). Taking the sentence off is therefore withdrawing D-517, with successors D-525 and D-482. Its *Rationale* and *Rejected* were not carried into D-525, because they argue about the old frame with „✕”, which the new D-482 no longer has. D-525's *Rejected* holds Q6 c, which is the same way as D-517's first rejected way.
3. **Grouping.** The 19 settlement rows assigned to me went into eleven new decisions, one per matter (table above). Row 17 sits whole in D-528, next to row 13, because both say when a hint brought back stands again.
4. **Rationale of the cycle's decisions.** I wrote it from each row's answer, its reading and its „Przyjęte z tym” cost, and from the reasons its *Not chosen* ways keep. Where a sentence is my own inference (for example D-527: „so that no amber bar on the screen is left with its step lost”), the human sees it at the merge.
5. **D-518 paragraph 3** keeps Q21's reading inside the binding sentence, as the human ordered that it be written as a row of this task.

## Reaches beyond the handoff

- **Test quotations re-pointed.** I re-pointed four lines `decision: D-482` in tests that are not files of the old tutorial: `tests/sim/saved-game.test.mjs` lines 2284 and 6459, `tests/view/run-screen-phone.test.mjs:651` and `tests/view/state-store.test.mjs:486`. They now quote the new third paragraph of D-482, with the same meaning. This follows the note under the plan's table *Foundation entries*. The handoff's boundary allows test lines only „where the assignment says so”, and the assignment itself names none.
- **Quotations left stale on purpose.** I did not re-point `tests/view/shared-controls.test.mjs:3438` and `:3482`, or `tests/view/state-store.test.mjs:455` and `:475`. They test the old frame with „✕” and the moments of the old hints „whoGoes” and „streak”, which the new D-482 no longer has, so a new quotation would claim something the tests do not test. The slices that replace the frame and the hint data have to rewrite them.

## Unread material

- `.the-way/elements/decisions/examples.md` and `.the-way/elements/glossary/examples.md`, with the example entries they name. Step 1 of the way of working asks for them; I did not read them.
- `.the-way/elements/common/reaching_another_skill.md`, `.the-way/elements/decisions/skill/projected.md`, `.the-way/elements/glossary/skill/projected.md`. Projected mode does not apply, and no hand-over was needed.
- The invariants skill and the part-map skill: none of my entries is of those kinds.
- `.runs/task-cycles/samouczek/reports/decision-index.md`: not read.
- These related decisions I read only through the task document's quotations, not whole: D-308, D-199, D-501, D-368, D-447, D-329, D-122, D-51 and D-132 (D-132 by its heading alone). D-397 I read by its heading and first sentence.
- I read these whole: D-482 (old), D-517, D-288, D-18, D-21, D-123, D-280 (binding part and the start of *Verification*), D-285 (binding part and the start of *Verification*), D-330, and the projected entries of the definition, found by their headings.

## Searches not found or unclear

- Row 7 names „sentence of D-288”, but the log holds that sentence as its own decision D-517; I withdrew D-517.
- Which slices delete or rewrite `tests/sim/saved-game.test.mjs`, `tests/view/run-screen-phone.test.mjs`, `tests/view/state-store.test.mjs` and `tests/view/shared-controls.test.mjs` is unclear within this handoff's reading, which gives the plan's *Foundation entries* section alone.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` after both commits: exit 1, 96 errors, none in my entries' form or limits. They fall into three groups:
  - **Old-tutorial test files.** Stale `decision: D-482` quotations in `tests/sim/hints.test.mjs`, `tests/view/hint-frame.test.mjs`, `hint-moments.test.mjs`, `hint-tracker.test.mjs`, `hints-maps-screen.test.mjs`, `hints-program-panel.test.mjs` and `hints-run-screen.test.mjs`. The plan note keeps these until their slices delete them.
  - **References to the withdrawn D-517.** In `guidelines/styleguide-browser-view.md:1498` and `:1524` (styleguide slice), `src/browser/view/controls/react-hint.tsx:10` and `:32` (deleted with the frame), `src/browser/view/program-panel.tsx:433` (a code comment, which the slice that removes the hint stack of the program column has to change), and `tests/view/hints-program-panel.test.mjs` (ten lines).
  - **The four stale quotations named above**, in `shared-controls.test.mjs` and `state-store.test.mjs`.
- No `npm test` run: only comment lines of tests changed.
- No CI runs on this branch for these commits; nothing else ran the tests.

## Working copies

- `.runs/foundation-a/` held the drafted block (`tutorial-block.md`), the splice script (`splice.py`) and two outputs of the check (`check1.txt`, `check2.txt`). It was no worktree and no clone, and it was removed before return.
