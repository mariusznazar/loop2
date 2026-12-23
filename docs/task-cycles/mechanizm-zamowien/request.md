**State: ready** — the items under "Fix or let through" wait for your answer; the result of the run on the server is added below once it finishes.

## What you will see

The game gains the machinery of orders, and no player sees it yet: no map uses it until a later task adds the first order.

On a map that is an order, the goal is to make a number of things on that map, in that run:

- The page of the map shows a bar for each thing to make, and the header of the run shows one bar with their count. The map is solved when the things are made and the other conditions hold in the same minute.
- A change of the program or a switch to another program ends the count, as it ends the streak. A change of the trip plan alone does not.
- Only pieces made on that map count. "Wyrzuć" takes a piece that does not count first.
- A map can list things that you cannot take in. The page, the sending card, the header, the menu and the window at the end of a run say which.
- The sending card warns when the picked character could never make a thing of the order.

The saved game gets the version 28. A running expedition or loop saved before the change ends when the game is opened; characters, chest and programs stay.

![The page of an order, computer](https://github.com/mariusznazar/screenshots/blob/b440035aa72e94bf28ccea0d17e649df555e3421/loop2/mechanizm-zamowien/order-map-page-1280.png?raw=true)

![The page of an order, phone](https://github.com/mariusznazar/screenshots/blob/b440035aa72e94bf28ccea0d17e649df555e3421/loop2/mechanizm-zamowien/order-map-page-phone.png?raw=true)

![The header of a run of an order, phone](https://github.com/mariusznazar/screenshots/blob/b440035aa72e94bf28ccea0d17e649df555e3421/loop2/mechanizm-zamowien/order-run-header-phone.png?raw=true)

The pictures show maps given an order for the check alone.

### Underneath

A made piece carries a mark while it stays in its map run, and the run keeps the number of made cords; both are saved.

## For you to decide

### Needed from you

none

### Fix or let through

1. One extra check of the tests' strength did not finish: a tool breaks the code on purpose and sees whether a test notices. Its last part, on lines this change did not touch, was stopped after 30 minutes; the other runs beside it were not counted. If a weakness hides there, the person working on that code later meets it as a fault no test catches. Running it again costs a session and will be stopped again unless it ends sooner; undoing it, nothing. A task to make this check fast enough to finish costs a later session, and whether it can run in parallel is not known beyond the three processes it already used; the backlog was not searched for such a task. Letting it through costs nothing now; undoing it, nothing. I recommend letting it through, since the parts on the changed lines finished and showed no gap. Its weak point: the unchanged lines stay unmeasured. Run it in this request, make a task of speeding it up, or let it through? (Checks, 1)
2. The changed screens were not put side by side with the same screens of the earlier game, and the header of an order on a computer has no picture after its last change of layout. You would notice a difference in look only when the first order appears. Doing it now costs a session with a browser and a round of review; undoing it, nothing. A task for the comparison at the first order costs a later session; undoing it, nothing. Letting it through accepts the look as it is; undoing it, a later correction. I recommend doing it at the task of the first order, when a player can see these screens. Its weak point: a wrong look would then be fixed under a task that is about content. Do it in this request, make a task of it, or let it through?
3. A saved game of the previous version was opened only from a copy made for the tests, never from one stored on a server. If the carrying failed, a player would lose a running expedition and more on the day of the release. Checking it now costs a few minutes of your time; undoing it, nothing. A task for it costs a later session; undoing it, nothing. Letting it through accepts the risk; undoing it, a correction after someone has lost progress. I recommend checking it by hand, since it is the one thing every player meets. Its weak point: the test server holds few old saves. Check it in this request, make a task of it, or let it through? (Checks, 4)
   1. Before the change is deployed, play on the test server and leave one expedition running.
   2. After the deployment, open the game again in the same account.
   3. You should see the notice of a new version, and your characters, chest and programs should stay.
4. Two small flaws of the screens remain. On a phone, the button that closes a group of rules is smaller than the size the product asks for, which a player tapping it may feel today. On a phone, a map that asked for three kinds of things at once would break two labels of the header into two lines; no map does that now. Also, during a check with a made-up server answer the page kept sending the save again without stopping; a real server does not give that answer. Fixing them now costs one correction with its review; undoing it, nothing. Tasks cost later sessions; undoing them, nothing. Letting them through costs nothing now. I recommend a task for the small button and letting the other two through. Its weak point: the labels will have to be met again when such a map is designed. Fix them in this request, make tasks of them, or let them through? (Findings outside the task's scope)
5. The reviewer of the whole change read only the statement and scope of the 84 earlier decisions it selected, and did not open in full eight that concern the change. A clash with the reasons behind one of them would show later, to whoever builds on it. A fresh reader of the rest costs one more session; undoing it, nothing. A task costs the same later. Letting it through costs nothing now. I recommend letting it through, since the reviewer read the parts the change alters. Its weak point: a clash in an unread part would stay hidden. Read the rest in this request, make a task of it, or let it through?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. The saved game takes the version 28, as your advisor of the day ordered, and not the number on the main branch plus one as the task says. If the task of spells merges first, that one takes 28 and this one is raised to 29.
7. On a map that asks both for things to make and for things in the backpack, the sentence that they are counted in the same minute stands once, in the row of the backpack, not under both bars. The other place would have said it twice.
8. The sending card says that the picked character will not solve the map also on a map already solved. This follows the wording of the task; another wording would be a new choice.
9. In the header on a computer, the column of an order is wider than the column of the streak, so that its words stay on one line.
10. The cycle corrected some earlier decisions that you did not see in the task: that "Wyrzuć" on an order does not simply take the piece that came first; where the sentence of the same minute stands; and that the warning beside "Restart" is now more than one line. (Foundation entries)
11. The tests of two rules of the product gained cases for the new behaviour, the tests of the saved game now refuse the version 27 as older, and a test of the fields of an older save now runs for two versions. No expectation was loosened. (Foundation entries)

## Cost

About six and a half hours of agents working, of which about one and a half without waiting for tools. 155 million tokens, 146 million of them read from the cache: Sonnet 121 million, Opus 27 million, Haiku 8 million. Reviews: the spec failed once and passed; two risky parts were reviewed on their own; the review of the whole change failed once on one blocking finding, fixed and passed; the foundation step and the merge of the main branch each passed. The table of stages is in the record.

## How to merge

Merge with a merge commit, keeping the commits: the link to the record of the cycle survives only so. The foundation has waited for a review through 132 merges since the last one; the review is the skill `the-way-review-foundation`, started in a session in this repository. Add its task to the backlog, with `review-foundation` and `loop2` in its name, if it is not there; the backlog was not searched. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — punkty z „Do poprawienia albo przepuszczenia” czekają na Twoją odpowiedź; wynik testów na serwerze dopiszę po ich zakończeniu.

## Co zobaczysz

Gra dostaje mechanizm zamówień, a gracz jeszcze go nie widzi: żadna mapa z niego nie korzysta, dopóki późniejsze zadanie nie doda pierwszego zamówienia.

Na mapie-zamówieniu celem jest zrobić określoną liczbę rzeczy na tej mapie, w tym przejściu:

- Strona mapy pokazuje pasek dla każdej rzeczy do zrobienia, a nagłówek przejścia jeden pasek z ich liczbą. Mapa jest rozwiązana, gdy rzeczy są zrobione i pozostałe warunki są spełnione w tej samej minucie.
- Zmiana programu albo przełączenie na inny zeruje licznik, tak jak zeruje passę. Sama zmiana planu wyprawy go nie zeruje.
- Liczą się tylko sztuki zrobione na tej mapie. „Wyrzuć” bierze najpierw sztukę, która się nie liczy.
- Mapa może wymienić rzeczy, których nie da się na nią wnieść. Mówią o nich strona mapy, karta wysyłania, nagłówek, menu i okno po zakończeniu.
- Karta wysyłania ostrzega, gdy wybrana postać nigdy nie zrobi rzeczy z zamówienia.

Zapis gry dostaje wersję 28. Trwająca wyprawa albo pętla zapisana przed zmianą kończy się przy otwarciu gry; postacie, skrzynka i programy zostają.

Zrzuty ekranu są wyżej, przy opisie po angielsku; pokazują mapy, którym dodano zamówienie tylko na czas sprawdzenia.

### Pod spodem

Zrobiona sztuka ma znak, dopóki zostaje w swoim przejściu, a przejście pamięta liczbę zrobionych sznurów; jedno i drugie trafia do zapisu.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Do poprawienia albo przepuszczenia

1. Jedno dodatkowe sprawdzenie siły testów nie dobiegło końca: narzędzie celowo psuje kod i patrzy, czy któryś test to zauważy. Ostatnią część, na liniach, których ta zmiana nie ruszała, przerwano po 30 minutach; innych przebiegów obok nie liczono. Jeśli kryje się tam słabość, osoba pracująca później nad tym kodem trafi na błąd, którego żaden test nie łapie. Ponowne uruchomienie to jedna sesja i znów zostanie przerwane, jeśli nie skończy się szybciej; cofnięcie: nic. Zadanie przyspieszające to sprawdzenie to sesja w przyszłości, a czy da się je zrównoleglić bardziej niż na trzy procesy, nie wiadomo; backlogu pod kątem takiego zadania nie przeszukałem. Przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo części na zmienionych liniach się skończyły i nie pokazały luki. Słaby punkt: niezmienione linie zostają niezmierzone. Uruchomić teraz, założyć zadanie czy przepuścić?
2. Zmienionych ekranów nie zestawiono z tymi samymi ekranami poprzedniej gry, a nagłówek zamówienia na komputerze nie ma zrzutu po ostatniej zmianie układu. Różnicę w wyglądzie zauważysz dopiero przy pierwszym zamówieniu. Zrobienie tego teraz to sesja z przeglądarką i runda recenzji; cofnięcie: nic. Zadanie przy pierwszym zamówieniu to sesja w przyszłości. Przepuszczenie oznacza przyjęcie wyglądu; cofnięcie to późniejsza poprawka. Polecam zrobić to w zadaniu pierwszego zamówienia, gdy gracz zobaczy te ekrany. Słaby punkt: zły wygląd trzeba będzie wtedy poprawiać w zadaniu o treści. Zrobić teraz, założyć zadanie czy przepuścić?
3. Zapis poprzedniej wersji otwierano tylko z kopii przygotowanej do testów, nigdy z zapisu leżącego na serwerze. Gdyby przeniesienie zawiodło, gracz straciłby postęp w dniu wydania. Sprawdzenie to kilka minut Twojego czasu; cofnięcie: nic. Zadanie to sesja w przyszłości. Przepuszczenie oznacza przyjęcie ryzyka; cofnięcie to poprawka po czyjejś stracie. Polecam sprawdzić ręcznie, bo to jedyna rzecz, którą spotka każdy gracz. Słaby punkt: na serwerze testowym jest mało starych zapisów. Sprawdzić teraz, założyć zadanie czy przepuścić?
   1. Przed wdrożeniem zagraj na serwerze testowym i zostaw jedną trwającą wyprawę.
   2. Po wdrożeniu otwórz grę ponownie na tym samym koncie.
   3. Powinien pojawić się komunikat o nowej wersji, a postacie, skrzynka i programy powinny zostać.
4. Zostają dwie drobne wady ekranów. Na telefonie przycisk zwijający grupę reguł jest mniejszy, niż wymaga produkt, co gracz może odczuć już dziś. Na telefonie mapa prosząca o trzy rodzaje rzeczy naraz złamałaby dwa napisy w nagłówku na dwie linie; żadna mapa tego teraz nie robi. Do tego przy sprawdzaniu z wymyśloną odpowiedzią serwera strona w kółko wysyłała zapis; prawdziwy serwer takiej odpowiedzi nie daje. Poprawka teraz to jedna korekta z recenzją; cofnięcie: nic. Zadania to sesje w przyszłości. Przepuszczenie dziś nic nie kosztuje. Polecam zadanie na mały przycisk i przepuszczenie dwóch pozostałych. Słaby punkt: do napisów trzeba będzie wrócić przy projektowaniu takiej mapy. Poprawić teraz, założyć zadania czy przepuścić?
5. Recenzent całej zmiany przeczytał z 84 wybranych wcześniejszych decyzji tylko treść i zakres, a ośmiu dotyczących zmiany nie otworzył w całości. Sprzeczność z uzasadnieniem którejś wyszłaby później, u kogoś, kto na niej buduje. Doczytanie przez świeżego czytelnika to jedna sesja. Zadanie to to samo później. Przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo recenzent czytał to, co zmiana rusza. Słaby punkt: sprzeczność w nieprzeczytanej części zostałaby ukryta. Doczytać teraz, założyć zadanie czy przepuścić?

### Przyjmujesz przez scalenie

Scalenie oznacza zgodę na te punkty; jeśli któryś Ci nie pasuje, napisz który.

6. Zapis gry dostaje wersję 28, jak nakazał doradca dnia, a nie „numer z main plus jeden”, jak mówi zadanie. Jeśli zadanie o czarach wejdzie pierwsze, ono weźmie 28, a to zostanie podniesione do 29.
7. Na mapie, która prosi i o rzeczy do zrobienia, i o rzeczy w plecaku, zdanie o tej samej minucie stoi raz, w wierszu plecaka. W drugim miejscu padałoby dwa razy.
8. Karta wysyłania mówi, że wybrana postać mapy nie rozwiąże, także na mapie już rozwiązanej. Wynika to z brzmienia zadania; inne brzmienie byłoby nowym wyborem.
9. W nagłówku na komputerze kolumna zamówienia jest szersza od kolumny passy, żeby jej słowa mieściły się w jednej linii.
10. Cykl poprawił kilka wcześniejszych decyzji, których nie widziałeś w zadaniu: że „Wyrzuć” na zamówieniu nie bierze po prostu sztuki, która przyszła pierwsza; gdzie stoi zdanie o tej samej minucie; i że ostrzeżenie przy „Restart” ma teraz więcej niż jedną linię.
11. Testy dwóch reguł produktu dostały przypadki na nowe zachowanie, testy zapisu odrzucają teraz wersję 27 jako starszą, a test pól starego zapisu działa dla dwóch wersji. Żadnego oczekiwania nie poluzowano.

## Koszt

Około sześciu i pół godziny pracy agentów, z czego około półtorej bez czekania na narzędzia. 155 milionów tokenów, w tym 146 milionów czytanych z pamięci podręcznej: Sonnet 121 mln, Opus 27 mln, Haiku 8 mln. Recenzje: specyfikacja raz odrzucona i przyjęta; dwie ryzykowne części sprawdzone osobno; recenzja całości raz odrzucona na jednej blokującej uwadze, poprawionej i przyjętej; krok fundamentu i dołączenie main przyjęte.

## Jak scalić

Scal commitem scalającym, zachowując commity: tylko wtedy przetrwa link do zapisu cyklu. Fundament czeka na przegląd od 132 scaleń; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium. Jeśli nie ma go w backlogu, dodaj zadanie z `review-foundation` i `loop2` w nazwie; backlogu nie przeszukałem. Nic w tym PR na to nie czeka.

</details>

## Technical changes

Orders: a solving condition can ask for pieces made on the map (`madeHere`), and a map can list items that do not go in (`keepsOut`); no map of the data has either.

- Data, types and rungs of a map: `eeef40b9`, `fb76470a`. Entry filtering: `37a61926`. A judging test of the craftsman: `99628910`.
- The mark, the counts and the saved game: `f78dae27`, `f200aad6` (new module `src/browser/sim/made-here.ts`), `8de7113b`, `7669b61e`, `0670fbfa`, `cf56318e`.
- Screens: `69948751`, `6372d1bb`, `ab3f554a`, `511d6910`, `1ebf8732`, `91b1ec35`, `3fa3d58f`, `58554b27`, `46a81f11`, `ff014613`.
- Version 28, with the document of version 27 kept whole in the tests: `32239d86`.
- Fix of the whole-change review: `5b635ac2` (the nine new test files listed for the mutation tool), `5354c7ce` (one component for the warnings), `1b51e6b1` (shared test fixture), `4e51316c`.
- Foundation: `29afff4a`, `d16cf44a`, `da5f7f8a`, `31365f90`. Merge of main with task 5: `55eea958`.

## Checks

1. The extra strength check of the tests stopped unfinished. StrykerJS over the whole changed functions (reviewer, `32239d86`): parts A and B exit 0, 864 mutants, 3 survivors on changed lines, none worth a test; part C, the survivors against the tests left out, stopped at the limit of 30 minutes with no result; other runs beside it not counted.
2. The final gate is the CI run on the last head; its result is added here. The full gate did not run on the author's computer, by the start order, and no gate ran on the base.
3. On the merged tree (`55eea958`): build, type check, foundation check, instruction check, all `tests/sim`, `tests/view`, `tests/quality` and invariant files exit 0, save four container invariant tests; the reviewer of the merge ran all 32 browser tests and 593 focused tests, all passing. Not run there: the container tests, `tests/balance/`, top-level `tests/*.test.mjs`; CI is their first run.
4. A saved game of version 27 was carried in a browser from a test document, not from a server's store; a solved, not yet settled order was checked by a test only (no map holds an order); the phone layout of the notice was not checked.
5. The screens were looked at headless on laid maps before the merge, and the order measurement was repeated by the reviewer of the merge in both layouts. No comparison with the screens of the earlier game, and no picture of the computer header after `46a81f11`.
6. No `progression` measurement: the change touches no curve, price, healing or reference program. With no order in the data, 321 runs over 29 maps equal those of the base (slice 9).
7. Own-work checks: each slice's report names the requirement most likely missed and the check that would catch it; all passed. Form check, private-path checks, remarks check and rounds check: see the record.
8. Directories of earlier tasks stand because the script could not tell they are unneeded (it ran as a dry run: other sessions' worktrees are only read here): krajobrazy-map, rekwizyty-zasobow, ruch-osobno-od-rysunku, skutki-w-walce-i-czary, skutki-w-walce-i-czary-fundament, strona-przegladu-rysunkow, testy-karty-i-python, testy-w-przegladarce, wlasny-mag-i-wilk, wlasny-rzemieslnik-niedzwiedz-i-lis, wytwarzanie-rzemieslnika, and a base copy. Their branches and reasons are in the record; nothing here waits for them.

## Foundation entries

Written from the settlements of the task (row) or projected from the project definition:

- D-131 (row 7): every change that ends the streak ends the count of made pieces; cold and hunger do not.
- D-133 (row 3): the header shows the made pieces in one bar after the others.
- D-136 (projected): work a condition asks for counts only where done on that map in that run, and made pieces count while the character has them.
- D-179 (row 1): what the map's list keeps out does not go into the backpack.
- D-187 (rows 1, 12): a map can list items that do not go in; they take no place, and the gear is not affected.
- D-188 (row 5): the clipped plan is counted without listed items, and the list is shown on the page, in the card and beside „Restart”.
- D-302 (row 6): on an order the rule panel names the count too.
- D-327 (rows 1, 3, 4; the cycle's in part): the page shows a bar for each item to make, the list and the warning; where a row of backpack pieces carries the sentence of the same minute, it is not written again.
- D-329 (rows 4, 5): the sending card holds those warnings.
- D-439 (row 1): a judging's take list is cut by the map's list too.
- D-448 (row 8): work done on the map is a rule of a solving condition, as combat is.
- D-469 (row 9): a run keeps, beside the count of a counted item, how many were made there.
- D-474 (row 2): „Wyrzuć” takes a piece that does not count first.
- D-484 (rows 2, 9): the same for „Wyrzuć”, and every action takes uncounted pieces of a counted item first.
- D-23 (the cycle's): on an order, „Wyrzuć” does not simply take the piece that came first; D-474 says which.
- D-311, D-368, D-515 (the cycle's): beside „Restart” stand the warnings of D-188, more than the clipped plan.
- Invariant `trip-transfer` (row 1): the take list passes over the items the map keeps out. Invariant `trip-plan-progress` (row 7): a change of the trip plan alone leaves the count of made pieces.
- Glossary `order map` (row 11): a game map whose solving condition asks for pieces of an item made on it in the map run.

Changed tests of invariants and of decision sentences: the tests of `trip-transfer` and `trip-plan-progress` gained cases; `save-version` gained version 27 as a refused one; the fields test of `saved-game-reader` runs for versions 26 and 27; the `decision:` quotations followed the changed sentences. No assertion was lost.

## Minor findings

- The test of the fields of version 27 adds about 80 seconds to the tests, and each later version adds as much (`tests/sim/carried-fields.test.mjs`); the plan asks for the check, so nothing was changed.

## Findings outside the task's scope

- „Zwiń grupę” on a phone is 40×40 px against the 48 px of D-396 (seen in the walk of slice 12).
- Two header labels wrap at 360 and 390 px when an order asks for three items; only laid data does (slice 11).
- With a made-up revision in the server's answer the page resent the save about 60 times in 3 seconds; a real server does not give that revision (slice 14).

## Course of the cycle

- **Task and sources:** loop2: mechanizm zamówień, a plan item of project 3; the task document and the start order, with the version number later set by the advisor of the day.
- **Process pin:** `49639a422dcbe4d2b8e4b1ed68c20b922b8250ad`.
- **Spec:** written, for the shape of the data, the mark and the counts; it is in the record.
- **Route:** planned slices; the base was the branch of task 5 before it reached main, merged in afterwards.
- **Plan:** 14 slices and the foundation entries; in the record.
- **Choices:** 14 other choices, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after it is committed.
