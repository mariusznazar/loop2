**State: ready** — two items below wait for your answer (a small display wording and a 25-minute test run); everything else only needs your merge.

## What you will see

A saved game that the game does not accept is no longer lost. When the game refuses a player's saved game (another version, a missing character type, or a badly built document) it still starts a new game, but now the server keeps the refused save as the "previous save" first, whatever its version. Before, such a save was simply overwritten, and only the nightly database copies of the last 7 days could bring it back. This also covers a save fetched after a conflict between two open tabs, and the unsaved state a tab keeps in memory after the session ended.

The game also stops refusing saves only because the rules or the data changed. Loading now refuses only a save that is badly built (wrong keys, wrong types or numbers, unknown identifiers, holes in lists, items that do not match their places, fields of one save that contradict each other, and a character whose Understanding has no "Zawsze" and "Eksploruj"). A well-built save that today's rules would not have produced is loaded as it stands, nothing cut or repaired, and the game treats a number above its limit as "full" or "used up". The chest, the backpack, the trip, the uses of resurrection, the ranks, the points to spend, the blows of a weapon, nature energy and the screens that show them no longer give a negative number, a wrong value or an error for such a state.

The tests of the saved game are lighter: the current document is written out instead of being built from 22 older versions, each older version has one small document, the bad numbers come from one table, and the rule on trust boundaries in the testing guidelines no longer lists test names.

### Underneath

The browser marks the first save after every refused load with a new optional field in the save request, the server moves the stored save into the previous save once, in the same transaction, when it accepts such a marked save; the three copies of the document-checking functions became one set that the load, the reader of previous programs and the account client share.

## For you to decide

### Needed from you

none

### Fix or let through

1. On the screen Postać a rank above the number of prices of its branch no longer breaks the screen, but a screen-reader label of the branch tile still reads "stopnie 3 z 2" while the dots show the branch full. Only a save holding such a rank shows it, which today's game never writes, so the player would meet it after a data change that lowers the prices of a branch. Fixing it in this request costs a small change and a round of review; undoing it, nothing. Making a task of it leaves the odd label until someone does it. Letting it through accepts a wrong label for a case that does not occur today. I recommend letting it through, since nothing breaks. Its weak point: a person using a screen reader would hear a count that does not match the dots. Fix it in this request, make a task of it, or let it through? (Minor findings, 1)
2. An open program condition that the editor leaves as it was is read with the same lenient rule as the load, matched by its kind and number anywhere in the program, not by the rule's position. A typed number that equals one the program already holds skips the range check; the game's own editor cannot produce it and the value is already in the program, so nothing new enters the game, but the exact edge has no test of its own. Fixing it means matching by position, which is a larger change in the program editor and a round of review; undoing it, a revert. Making a task of it costs a later cycle; letting it through accepts the wider match. I recommend letting it through, since it admits no new value. Its weak point: a later change that relies on the stricter reading would be surprised. Fix it in this request, make a task of it, or let it through? (Minor findings, 2)
3. The full set of tests takes 25 minutes on this computer (the invariant tests about 22 minutes, the deployment tests about 16 minutes, the quality tests under 4 minutes), and no open task in your backlog speeds that run up (the open task about the balance measurement is another check). The tests of different folders may run one beside the other, which the times by folder in the record suggest, but this was not tried. A task would find out whether they can run in parallel and shorten the run. Only this cycle's own runs were counted: 1 run, with no other gate run beside it. Make a task of it? (Checks, 3)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. A save refused at load is kept as the previous save only when the server accepts the first save of the new game, and only when that save is marked. The mark is an optional field `afterRefusedLoad` that is sent only as `true`; a missing field means no mark, so a tab left open across the deployment is not refused. A refused save of a higher version than the tab's is not kept as the previous save, because the new game's first save is refused as outdated and the refused save simply stays the current one, so nothing is lost. I did not take a required field, because an open tab would get an error on every save.
5. The mark is kept by the saver of the game until a save is stored, also after a save that found no session and a later sign-in, so a refused save cannot be overwritten without a copy after a lost session. A first version of this lost the mark in exactly that case; a review found it and it was fixed.
6. A refused save replaces the older previous save that stood there (the accepted risk that two refusals in a row, before anyone restores by hand, replace the first refused save, which holds the real progress, with a nearly empty new game). I did not give refused saves a place of their own in the database, as you decided.
7. Fields of one saved game that contradict each other and read no game data (for example the minutes of the actions not adding up to the minute of the run) still make the load refuse the save, as part of its build. I judged each of those as the decision on the load and your answer to question 6 say, and kept eight that a first version of the load had dropped by mistake.
8. The check of a program's condition is split off the file of program editing into a file of its own, and the load reads a stored condition's number and place by type and name only. This was needed because the editor stopped the game when a loaded program held a number outside today's range, and the file would have passed its size limit.
9. The part of the load that checks saves against today's data stays in one file that is still over the size limit; it was 1634 lines of code and is now about 1434, so its exception for size stays unchanged, as your answer to question 5 says.
10. Two review findings were decided for you while the cycle ran, by the advisor of the day on your behalf (2026-12-20): a row of the testing rule names no test file, and the editor reads a condition it left untouched with the load's lenient rule while a typed number is still refused by range.
11. Foundation entries the cycle wrote that you did not see at the task: the third paragraph of the decision on the saved game's refused load now says in a clause that the refused save becomes the previous save once the server accepts the first save after it; the decision on the body of the save request names the optional mark; the decision on what numbers a condition accepts and the one on a place no item fits say that a number or place a stored program already holds is read as the load reads it, and one of them carries a pair of examples for a case no test can hold today (every place has an item); other decisions and the invariant on the energy of nature were corrected where they still described refusals the load no longer makes or moves of the previous save that no longer hold.
12. Changed invariant tests: the new test of the invariant "a state above every limit is borne through the steps of play" (the new invariant, written for this task) holds that the simulation throws nothing and computes no negative number or `NaN`; the test of the invariant on the previous save slot gained cases for the marked save; the invariant on the range of nature energy now allows a loaded state above the cap. The foundation check, run without skipping citations, lists nothing for corrected sentences.

## Cost

About 6 hours of cycle time on three models (opus, sonnet, haiku), 15 code reviews of which 7 failed (slice 2 twice, slice 5 three times, slice 17 once and the whole change once) and 8 passed; the table of stages is in the record linked below. The full tests ran once on your computer in 25 minutes and the request waits for the result of the same tests in CI.

## How to merge

Merge with a merge commit, not a squash or a rebase, because the link to the record of this cycle survives only then. The foundation of this repository has waited for a review through 111 merges since the last review; the review is the skill `the-way-review-foundation`, started in a session in this repository; an open task of that review stands in your backlog as "Przegląd fundamentu loop2" and nothing in this request waits for it.

<details>
<summary>W Twoim języku</summary>

**Stan: gotowe** — dwie pozycje poniżej czekają na Twoją odpowiedź (drobne sformułowanie na ekranie i 25-minutowy przebieg testów); reszta wymaga tylko scalenia.

## Co zobaczysz

Zapis gry, którego gra nie przyjęła, nie przepada już bez kopii. Gdy gra odrzuca zapis gracza (inna wersja, brak typu postaci albo źle zbudowany dokument), nadal zaczyna nową grę, ale serwer najpierw zachowuje odrzucony zapis jako „poprzedni zapis”, bez względu na wersję. Dotąd taki zapis był po prostu nadpisywany, a odtworzyć go mogły tylko nocne kopie bazy z 7 dni. Dotyczy to też zapisu pobranego po konflikcie dwóch kart i niezapisanego stanu, który karta trzyma w pamięci po wygaśnięciu sesji.

Gra przestaje też odrzucać zapisy tylko dlatego, że zmieniły się reguły albo dane. Wczytanie odrzuca teraz tylko zapis źle zbudowany (złe klucze, typy albo liczby, nieznane identyfikatory, luki w listach, przedmioty niezgodne z miejscami, pola jednego zapisu sprzeczne ze sobą i postać, której Zrozumienie nie ma „Zawsze” i „Eksploruj”). Dobrze zbudowany zapis, którego dzisiejsze reguły by nie wytworzyły, wczytuje się bez zmian, nic nie jest przycinane ani naprawiane, a liczba ponad limitem znaczy „pełne” albo „wyczerpane”. Skrzynia, plecak, wyprawa, użycia wskrzeszenia, rangi, punkty do wydania, ciosy broni, energia natury i ekrany, które je pokazują, nie dają przy takim stanie liczby ujemnej, złej wartości ani błędu.

Testy zapisu są lżejsze: bieżący dokument jest wypisany wprost zamiast budowany z 22 starszych wersji, każda starsza wersja ma jeden mały dokument, złe liczby powstają z jednej tabeli, a reguła o granicach zaufania w wytycznych testów nie wymienia już nazw testów.

### Pod spodem

Przeglądarka oznacza pierwszy zapis po każdym odrzuconym wczytaniu nowym, opcjonalnym polem żądania zapisu, a serwer w tej samej transakcji raz przenosi zapis przechowywany do poprzedniego zapisu, gdy przyjmie taki oznaczony zapis; trzy kopie funkcji sprawdzających dokumenty stały się jednym zestawem, którego używają wczytanie, czytnik poprzednich programów i klient konta.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

brak

### Popraw albo przepuść

1. Na ekranie Postać ranga powyżej liczby cen gałęzi nie psuje już ekranu, ale etykieta dla czytników ekranu przy kafelku gałęzi nadal czyta „stopnie 3 z 2”, gdy kropki pokazują gałąź pełną. Widzi to tylko zapis z taką rangą, którego dzisiejsza gra nie zapisze, więc gracz spotkałby to po zmianie danych obniżającej ceny gałęzi. Poprawka w tym pull requeście to mała zmiana i runda przeglądu; cofnięcie nic nie kosztuje. Zadanie na później zostawia dziwną etykietę, aż ktoś je zrobi. Przepuszczenie przyjmuje złą etykietę w przypadku, który dziś nie występuje. Polecam przepuścić, bo nic się nie psuje. Słaby punkt: osoba z czytnikiem ekranu usłyszałaby liczbę niezgodną z kropkami. Poprawić w tym pull requeście, zrobić z tego zadanie, czy przepuścić? (Minor findings, 1)
2. Warunek programu, którego edycja nie ruszyła, jest czytany tą samą łagodną regułą co wczytanie, dopasowany po rodzaju i liczbie w całym programie, a nie po pozycji reguły. Wpisana liczba równa liczbie, którą program już ma, omija sprawdzenie zakresu; edytor gry nie umie tego wytworzyć, a wartość jest już w programie, więc do gry nie wchodzi nic nowego, ale ta granica nie ma własnego testu. Poprawka oznacza dopasowanie po pozycji, czyli większą zmianę w edytorze programów i rundę przeglądu; cofnięcie to revert. Zadanie na później kosztuje osobny cykl; przepuszczenie przyjmuje szersze dopasowanie. Polecam przepuścić, bo nie wpuszcza żadnej nowej wartości. Słaby punkt: późniejsza zmiana oparta na ściślejszym czytaniu byłaby zaskoczona. Poprawić w tym pull requeście, zrobić z tego zadanie, czy przepuścić? (Minor findings, 2)
3. Pełny zestaw testów trwa na tym komputerze 25 minut (testy niezmienników ok. 22 minuty, testy wdrożenia ok. 16 minut, testy jakości poniżej 4 minut), a w Twoim backlogu nie ma otwartego zadania, które ten przebieg przyspiesza (otwarte zadanie o pomiarze balansu dotyczy innego sprawdzenia). Testy z różnych folderów mogą biec obok siebie, na co wskazują czasy po folderach w rekordzie, ale tego nie sprawdzono. Zadanie ustaliłoby, czy da się je równoległe i skróciłoby przebieg. Policzono tylko przebiegi tego cyklu: 1 przebieg, bez innych przebiegów bramki obok. Zrobić z tego zadanie? (Checks, 3)

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

4. Odrzucony przy wczytaniu zapis jest zachowany jako poprzedni zapis tylko wtedy, gdy serwer przyjmie pierwszy zapis nowej gry, i tylko gdy ten zapis jest oznaczony. Znacznik to opcjonalne pole `afterRefusedLoad`, wysyłane wyłącznie jako `true`; brak pola znaczy brak znacznika, więc karta otwarta przez wdrożenie nie dostaje odmowy. Odrzucony zapis wyższej wersji niż karta nie jest zachowany jako poprzedni, bo pierwszy zapis nowej gry jest odrzucany jako nieaktualny, a odrzucony zapis po prostu zostaje bieżącym, więc nic nie ginie. Nie wybrałem pola obowiązkowego, bo otwarta karta dostawałaby błąd przy każdym zapisie.
5. Zapisujący grę trzyma znacznik, dopóki zapis nie zostanie przyjęty, także po zapisie, który nie znalazł sesji, i po późniejszym logowaniu, więc odrzucony zapis nie może być nadpisany bez kopii po utracie sesji. Pierwsza wersja gubiła znacznik w tym przypadku; przegląd to znalazł i poprawiono.
6. Odrzucony zapis zastępuje starszy poprzedni zapis, który tam stał (przyjęte ryzyko: dwie odmowy z rzędu, zanim ktoś odtworzy zapis ręcznie, zastępują pierwszy odrzucony zapis, w którym jest prawdziwy postęp, prawie pustą nową grą). Nie dałem odrzuconym zapisom własnego miejsca w bazie, tak jak zdecydowałeś.
7. Pola jednego zapisu sprzeczne ze sobą, które nie czytają danych gry (np. minuty czynności niedające minuty przebiegu), nadal sprawiają, że wczytanie odrzuca zapis, jako część jego budowy. Oceniłem każde z nich według decyzji o wczytaniu i Twojej odpowiedzi na pytanie 6 i zachowałem osiem, które pierwsza wersja wczytania pominęła przez pomyłkę.
8. Sprawdzanie warunku programu przeniosłem z pliku edycji programów do osobnego pliku, a wczytanie czyta liczbę i miejsce zapisanego warunku tylko po typie i nazwie. Było to potrzebne, bo edytor zatrzymywał grę, gdy wczytany program miał liczbę poza dzisiejszym zakresem, a plik przekroczyłby limit rozmiaru.
9. Plik wczytania, który sprawdza zapisy z dzisiejszymi danymi, nadal przekracza limit rozmiaru; miał 1634 linie kodu, a ma ok. 1434, więc jego wyjątek od limitu zostaje bez zmiany, jak mówi Twoja odpowiedź na pytanie 5.
10. Dwie uwagi z przeglądów rozstrzygnął za Ciebie w trakcie cyklu doradca dnia w Twoim imieniu (2026-12-20): wiersz reguły testowej nie zawiera nazwy pliku testu, a edytor czyta warunek, którego nie ruszył, łagodną regułą wczytania, podczas gdy wpisana liczba jest nadal odrzucana według zakresu.
11. Wpisy fundamentu, które cykl napisał, a których nie widziałeś przy zadaniu: trzeci akapit decyzji o odrzuconym wczytaniu mówi teraz w zdaniu, że odrzucony zapis staje się poprzednim po przyjęciu przez serwer pierwszego zapisu po nim; decyzja o treści żądania zapisu nazywa opcjonalny znacznik; decyzje o liczbach, które przyjmuje warunek, i o miejscu, do którego nie pasuje żaden przedmiot, mówią, że liczbę albo miejsce, które zapisany program już trzyma, czyta się tak jak wczytanie, a jedna z nich ma parę przykładów dla przypadku, którego żaden test dziś nie utrzyma (każde miejsce ma przedmiot); inne decyzje i niezmiennik energii natury poprawiono tam, gdzie opisywały jeszcze odmowy wczytania, których już nie ma, albo przeniesienia poprzedniego zapisu, które już nie obowiązują.
12. Zmienione testy niezmienników: nowy test niezmiennika „stan ponad każdym limitem jest znoszony przez kroki gry” (nowy niezmiennik tego zadania) pilnuje, że symulacja nic nie rzuca i nie liczy ujemnej liczby ani `NaN`; test niezmiennika miejsca poprzedniego zapisu dostał przypadki dla oznaczonego zapisu; niezmiennik zakresu energii natury dopuszcza teraz wczytany stan ponad limitem. Kontrola fundamentu bez pomijania cytatów nic nie wylistowała dla poprawionych zdań.

## Koszt

Ok. 6 godzin czasu cyklu na trzech modelach (opus, sonnet, haiku), 15 przeglądów kodu, z których 7 dało FAIL (plasterek 2 dwa razy, plasterek 5 trzy razy, plasterek 17 raz i cała zmiana raz), a 8 PASS; tabela etapów jest w rekordzie, do którego link jest niżej. Pełne testy przeszły raz na Twoim komputerze w 25 minut, a pull request czeka na wynik tych samych testów w CI.

## Jak scalić

Scal commitem scalającym, bez squasha i rebase, bo link do rekordu tego cyklu przetrwa tylko wtedy. Fundament tego repozytorium czeka na przegląd od 111 scaleń od ostatniego przeglądu; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium; otwarte zadanie tego przeglądu stoi w Twoim backlogu jako „Przegląd fundamentu loop2” i nic w tym pull requeście na nie nie czeka.

</details>

## Technical changes

Foundation step and entries (872fcaaf, 3c1e57ef, 22c5089b and the corrections in aaa847dd, 8762a7c8, c064d74a): D-213, D-386, D-399, D-206, D-204, D-376, D-459, D-369, and the invariants `previous-save-slot`, the new `over-limit-game-state` and `nature-energy-range`, the glossary term "previous save", the part map (`document-checks.ts`, `program-check.ts`), the rule of trust boundaries in `guidelines/testing.md` (9428641d, 3c4237df) and the rules on checking documents in `guidelines/coding.md` and `guidelines/coding-saved-game.md`.

Code: `src/browser/sim/document-checks.ts` is the one set of checking functions (776c0599, aaa847dd); `src/browser/sim/program-check.ts` holds the program check moved out of `programs.ts` (757aaa0f) plus the lenient reading of a stored condition (26da8612); `src/browser/sim/saved-game.ts` checks only the build of the document (80da033a, 8762a7c8); the simulation and the view lines bear a state above its limits (34090e7c, 5a8f68aa, 5629b0d9, ece89648, c064d74a); the server moves the stored save at a marked save (3cc99126, 48fe1e45); the account client sends the mark (e1fba4b3); the saver, the state store, the game view and the page carry it (a1d1e44e, 4fef4e57, a6f5a050, 77afec05). Tests: the current document written out, one small document per older version and a bad-number table (695f0bda, fc048385), the cases that went with the dropped refusals (6abb6523, dc209dc6, b76dcd0b), and new tests for the shared functions, the admitted states, the states above limits, the view lines and the page mark.

## Checks

- Final gate: the CI run on the last head pushed, whose result stands below once it ends. The same tests ran on this computer on head 22c5089b (before the record's commits): `python -B .the-way/task-cycle/gate_times.py ... -- npm test`, exit 0, 1521 s; the gate included `foundation_check.py` and `check_instructions.py` (0 errors, 0 warnings). Failing on the base: none (taken from the earlier cycle's final gate, `docs/task-cycles/wiedza/cycle.md`, commit 5f4f57d7).
- Long check (3): the gate on this computer, 25 minutes (1521 s; tests/invariants 1320 s, tests/deploy 980 s, tests/quality 220 s, tests/agent_workflow 47 s), 0 other gate runs beside it, on head 22c5089b.
- Not run: the mutation tool (StrykerJS) on the changed simulation files, as the review of the whole change notes; no check failed.
- Own-work checks: each executor's report holds its own; the reviewers repeated mutations that the new tests catch.
- Form check, private-paths check, remarks check, form-of-rounds check, image check: last runs and exit codes are in the record's *Verification* (to be filled when the request opens).
- Working copies left: none. Directories of earlier tasks kept: none.

## Foundation entries

D-213 changed (row 1, 7, 9): the load refuses only a badly built document, its one exception a state in which the game cannot go on (today the Understanding without "Zawsze" and "Eksploruj", D-403). D-386 changed (row 2): limits of the balance are kept by the simulation at the move, a state above a limit reads as full or used up. New invariant `over-limit-game-state` (row 3): the simulation throws nothing and computes no `NaN` or negative number from a state above its limits. D-399 changed (row 4): a third move of the stored save into the previous save, at an accepted marked save. `previous-save-slot` changed (row 4). Glossary "previous save" changed (row 4). D-206 changed (row 5, the cycle's): the browser marks the first save after every refused load, the server keeps the refused save once it accepts that save. D-204 changed (the cycle's): the body of the save request holds the optional mark. D-376 and D-459 changed (the cycle's, the human's decision on N-1): a number or place a stored program already holds is read as the load reads it; D-376 carries a pair of examples for a case no test holds today. D-369, D-50, D-58, D-64, D-120, D-140, D-210, D-401, D-402, D-435 and `nature-energy-range` corrected where they stated refusals or moves that no longer hold (the cycle's). `guidelines/coding.md` rule on checking a document from outside (row 6). Row 8 (D-425) not written: the file keeps 1434 lines of code, so the exception stays.

## Minor findings

1. `src/browser/view/character-trees.tsx:89` — the screen-reader label of the branch tile reads "stopnie 3 z 2" for a rank above the prices while the dots show the branch full (review of the fix of the whole change, N-1).
2. `src/browser/sim/program-check.ts` and the editing paths — the match of "an untouched condition" is by kind and value, not by position; no test holds its edge (review of Slice 5's fix, M-1; accepted by the review of the whole change, M-4).
3. `tests/sim/over-limit.test.mjs:14` — the header comment line is about 190 characters and needs rewrapping (review of the fix of the whole change, N-2).
4. Slice reviews: the Minor findings of the reviews of Slices 2, 14, 15, 16, 17, 18 and 19 that the whole-change review took into its list were fixed in c064d74a; those it did not take in stand in the reports `reports/review-slice-<n>-report.md`.

## Findings outside the task's scope

1. The label "stopnie 3 z 2" and the display of an over-limit chest or backpack as it stands (for example "1065 / 60") are not negative numbers and were left (report of Slice 10).
2. `tests/sim/saved-game.test.mjs` and the other save tests still quote some `decision:` lines that no longer guard their case; the quotes of the whole test set are the task of group B (task "Out of scope").

## Course of the cycle

- **Task and sources:** the task of group A of the code-quality audit of 2026-12-13 (one task folding three others), independent; sources: the audit reports named in its *Context*, main at 04a71844.
- **Process pin:** `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`, not moved.
- **Spec:** none, no open design choice (the form of the mark was a choice of how, Choice 1 of the plan).
- **Route:** planned slices (19 slices, plus Slice 5a added during the cycle), because the change spans the server, the browser, the simulation, the load, tests, guidelines and foundation entries.
- **Plan:** `docs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` in the record.
- **Choices:** 13 choices of the plan and the orchestrator's choices of the cycle, in the questions table of the record.
- **Blocking findings left:** none after the review of the fix of the whole change. Two blocking findings were left after the review of a fix during the cycle (N1 of Slice 2 and N-1 of Slice 5) and were decided by the advisor of the day on your behalf; F-1 was closed by the cycle within that decision.
- **Record:** pending (the link by the SHA of the commit that adds it comes with the next edit of this description).
