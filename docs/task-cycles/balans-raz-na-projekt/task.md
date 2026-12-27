---
title: "loop2: mierzyć balans map raz, na końcu projektu, zamiast przy każdej zmianie"
status: draft
created: 2026-12-26
updated: 2026-12-26
tags: [zadanie]
related: "the note of the project in the author's backlog"
---

## Po co to

- **Jak jest dziś:** zmiany umiejętności, leczenia i programów wzorcowych (programów, którymi narzędzie pomiarowe gra każdą mapę) oraz każda nowa mapa czekają przed scaleniem na pomiar wszystkich map.
- **Kto to odczuwa:** Mariusz, bo zadania stoją w kolejce do pomiaru i blokują się nawzajem.
- **Co jeśli nic:** z każdą nową mapą pomiar trwa dłużej, a projekt 6 (obóz i kucharz) będzie szedł coraz wolniej.

# loop2: mierzyć balans map raz, na końcu projektu, zamiast przy każdej zmianie

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Zmiany umiejętności, leczenia i programów wzorcowych (programów, którymi przyrząd balansu gra każdą mapę) oraz każda nowa mapa czekają dziś przed scaleniem na pomiar wszystkich map. Zadania Mariusza stoją przez to w kolejce i blokują się nawzajem, a z każdą mapą pomiar trwa dłużej.

### To do

Zmieniają się instrukcje i opisy decyzji. Kod gry, kod przyrządu i liczby gry zostają.

1. **Bez pomiaru wszystkich map przed scaleniem.** Żadna zmiana, która zmienia rozgrywkę, go nie wymaga: ani nowa mapa, ani progi wprawy, gałęzie i ich ceny, leczenie, ani programy wzorcowe. Zmiana, która nie dodaje ani nie zmienia mapy, nie robi przed scaleniem żadnego pomiaru.
2. **Krótkie sprawdzenie mapy.** Zadanie, które dodaje albo zmienia mapę, czyli dodaje albo zmienia jej wiersz w danych map, robi przed scaleniem jeden pomiar zawężony do tych map: `progression --maps <mapy> --tuning-seeds 1-100 --saved <wspólny katalog zapisów>`; katalog jest ten, który skill podaje dziś.
   - Scalenie wstrzymuje tylko `no` w kolumnie `Can be solved`.
   - Gdy na ziarnach 1–100 nikt mapy nie przechodzi, ten sam pomiar idzie bez `--tuning-seeds`, na 1–500, i on rozstrzyga (D-438 liczy 1–500).
   - Gdy i wtedy jest `no`, zadanie zmienia liczby tej mapy najmniejszą zmianą; gdy to nie wystarcza, staje w zablokowanej prośbie o scalenie i pyta człowieka.
   - `Harder than the opener` i linia o regułach najlepszego programu (D-488) stoją w opisie prośby o scalenie i niczego nie wstrzymują.
   - Gdy sprawdzenie stanu do scalenia, razem z ewentualnym przebiegiem 1–500, liczy się ponad 30 minut, opis prośby podaje jego czas, żeby było widać, kiedy przestaje być krótkie. Prób przy strojeniu się nie wlicza.
   - Polecenie, które może trwać ponad 30 minut, uruchamia sesja prowadząca, bo jej agent przerywa je po tym czasie. To samo dotyczy pomiarów z punktu 3.
3. **Pomiar na końcu projektu.** Projekt, który zmienił rozgrywkę, ma przed zamknięciem jedno zadanie: pomiar wszystkich map i poprawki liczb. Zadanie stoi w planie projektu; gdy go tam brak, sesja, która zamyka projekt, dopisuje je przed zamknięciem.
   - Najpierw szybki pomiar z `--saved`; po nim poprawki i kolejne szybkie, aż każda mapa spełnia trzy warunki: `Can be solved`, `Harder than the opener` i linię o regułach.
   - Na stanie po poprawkach jeden pełny pomiar (`--full`) do `.runs/pomiary/full/` i porównanie go z szybkim, jak dziś. Bez niego projektu się nie zamyka.
   - Zapasy trudności (dzisiejsza część „The margins of the maps”) ogląda to zadanie, nie każda zmiana: bliską parę mierzy drugi raz, a spadek liczy wobec poprzedniego pełnego pomiaru: z pliku albo z tabel w prośbie o scalenie lub w zapisie cyklu. Gdy nie ma żadnego z nich, opis prośby mówi, że spadku nie policzono.
   - Zmianę spoza projektu mierzy najbliższy kończący się projekt.
4. **Co wolno poprawić na końcu projektu.** Tylko to, co wniósł albo zmienił ten projekt: jego mapy, progi, ceny i rzeczy, najmniejszą zmianą. Tak samo to, co od poprzedniego pełnego pomiaru wniosła zmiana spoza projektu. Program wzorcowy wolno zmienić tylko wtedy, gdy wniosła go albo zmieniła jedna z tych zmian. Pozostałe mapy i programy zostają. Gdy to nie wystarcza albo trzeba by usunąć mapę z gry, zadanie staje w zablokowanej prośbie i pyta człowieka.
   - Poprawka tego, co wniosła zmiana spoza projektu, i każda zmiana programu wzorcowego stoją w opisie prośby o scalenie osobno, z wynikiem mapy przed i po, żeby było widać, że mapę poprawił program, a nie jej liczby.
5. **Przebudowa kodu symulacji, która nie ma zmieniać gry.** Zamiast dwóch pełnych pomiarów: każdy program wzorcowy gra mapę, dla której jest napisany, poleceniem `sweep` na ziarnach 1–500, przed zmianą i po niej, z tymi samymi flagami.
   - Flagi dają mu to, czego używa: `--ranks` gałęzie z `REFERENCE_PROGRAM_NEEDS` i te, które otwierają czynności z jego reguł, na najwyższym stopniu, bo wtedy gra więcej kodu; `--gear` jego wyposażenie; `--chest` rzeczy z jego listy „Zabierz” w podanych tam liczbach.
   - Program rzemieślnika na mapie, którą mierzy mag (dziś jeden, `slopeFlintCamp` na Zboczu), dostaje nakładkę `--overlay`, która wpisuje tej mapie `measuredBy: "craftsman"`. Bez niej `sweep` gra nim magiem, który nie umie krzesać ognia. Cykl sprawdza jednym uruchomieniem, że nakładka działa.
   - Wyniki zapisane przez `--out`, z wierszem każdego ziarna, mają być identyczne.
   - Gdy przebudowa dotyka kodu zaklętych rzeczy, zostają dwa pełne pomiary `progression --full`, bo `sweep` zaklętych rzeczy nie gra; dwa programy, które je noszą (dziś `slopeRidgeWarmTunic` i `forestLairFlameClub`), grają w nim bez zaklęć, i instrukcja to mówi.
   - Instrukcja mówi, czego ten dowód nie obejmuje: programu grającego na innej mapie niż własna i kodu, który działa tylko przy zdobytej wprawie; to widać dopiero w pomiarze na końcu projektu.
   - Czas jest w instrukcji nazwany szacunkiem (kilka–kilkanaście minut na stronę), dopóki nie zmierzy go pierwsza taka przebudowa.
6. **Nocny pełny pomiar znika** z instrukcji.
7. **Miejsca do zmiany** (szukać po nagłówkach, bo wcześniejsze zadania je przesuną):
   - `AGENTS.md`, akapit „A change of the curves of practice, the tiers of the branches…”: nowa zasada z punktów 1–3 zamiast dzisiejszej, krótko, z odesłaniem do skilla;
   - `.claude/skills/loop2-balance/SKILL.md` i taka sama co do znaku kopia `.agents/skills/loop2-balance/SKILL.md`: część „Adding a rung of the ladder and checking it” od zdania „Then check the rung before it enters the game through a merge” (krótkie sprawdzenie dotyczy każdej nowej albo zmienionej mapy, nie tylko szczebla) oraz „Changes that need a measurement before the merge” z częściami „The margins of the maps” i „Who makes the full measurement”; nagłówki, które przestają być prawdą, dostają nowe nazwy, a odesłania do nich idą za nimi;
   - `guidelines/coding-simulation-module.md`, akapit „Zmiana symulacji, która nie ma zmieniać rozgrywki”: dowód z punktu 5;
   - `foundations/decisions.md`: D-438, D-448, D-449 i D-980, tak jak podaje *Decisions in play*.

### Acceptance criteria

- Każde polecenie, które instrukcja podaje na nowo, zostało raz uruchomione na małym przypadku i działa z podanymi flagami. Pomiaru wszystkich map to zadanie nie robi.
- Po zmianie żadne miejsce w repozytorium nie każe mierzyć wszystkich map przed scaleniem zmiany rozgrywki ani nie odsyła do nocnego pomiaru.

### Questions to settle

- 0. Kiedy mierzy się wszystkie mapy?
  - Answer: raz, na końcu projektu, z jednym zadaniem na poprawki liczb; w zadaniu z mapą tylko krótkie sprawdzenie tej mapy. Przyjęty koszt: mapa, którą zepsuła zmiana, wychodzi dopiero na końcu projektu, trudniej wtedy znaleźć winną zmianę, a gracz może po drodze trafić na mapę za łatwą albo za trudną.
  - Source: Mariusz, 2026-12-26: „nie wiem czy nie powinniśmy robić balansu raz na projekt po prostu zamiast co chwilę”; na propozycję tej zasady odpowiedział „tak”
- 1. Czym jest krótkie sprawdzenie nowej mapy?
  - Answer: pomiar `progression` zawężony do nowych map, na ziarnach 1–100, z zapisami; blokuje tylko „nie da się przejść”. Słaby punkt: po zmianie kodu gry liczy od nowa także mapy przed nową, więc jego czas rośnie z liczbą map; dlatego powyżej 30 minut czas trafia do opisu prośby.
  - Not chosen:
    - `sweep` jednym programem, kilka sekund — postać, zapas i ubranie wpisuje agent ręcznie, więc wynik może dotyczyć postaci, jakiej gracz tam nie ma; zaklętych rzeczy nie obsługuje; cofnięcie tanie
  - Source: doradca dnia za Mariusza, 2026-12-26: „1 a: zapisz w instrukcji też granicę: gdy sprawdzenie nowej mapy trwa ponad 30 minut, cykl podaje czas w opisie prośby o scalenie”; niepotwierdzone przez Mariusza
- 2. Czym dowodzi się, że przebudowa kodu symulacji nie zmienia rozgrywki?
  - Answer: każdy program wzorcowy gra własną mapę na 500 ziarnach (`sweep`) przed i po, z identycznymi wynikami; pełny pomiar zostaje tam, gdzie przebudowa dotyka zaklętych rzeczy.
  - Not chosen:
    - dwa pełne pomiary, jak dziś — najmocniejszy dowód, ale 35 minut albo więcej każdy
    - same testy — zero czekania, ale na końcu projektu nie da się odróżnić skutku przebudowy od zamierzonych zmian gry
  - Source: doradca dnia za Mariusza, 2026-12-26: „2 b: dowód mówi wprost, czego nie obejmuje (program na cudzej mapie); wyłapie to pomiar na końcu projektu. Czas zmierzy pierwsza przebudowa, a do tego czasu szacunek ma być nazwany szacunkiem.”; niepotwierdzone przez Mariusza
- 3. Które liczby wolno zmienić w zadaniu na końcu projektu?
  - Answer: tylko to, co wniósł albo zmienił ten projekt, najmniejszą zmianą; gdy to nie wystarcza, zadanie pyta człowieka. Słaby punkt: czasem prościej byłoby poprawić starą mapę.
  - Not chosen:
    - dowolna mapa — mniej pytań, ale stare mapy zmieniają się pod przyrząd, a graczowi zmienia się mapa, którą już zna; cofnięcie średnie
  - Source: doradca dnia za Mariusza, 2026-12-26: „3 a: bez uwag”; niepotwierdzone przez Mariusza
- 4. Co z nocnym pełnym pomiarem i ze zmianami spoza projektów?
  - Answer: nocny znika; zmianę spoza projektu mierzy najbliższy kończący się projekt. Słaby punkt: winnej zmiany szuka się wśród wszystkich od poprzedniego pomiaru.
  - Not chosen:
    - nocny jako sam zapis, który niczego nie wstrzymuje — pokazuje, której nocy mapa się zepsuła, ale zajmuje ok. 50 minut w kolejce nocnych wdrożeń
  - Source: doradca dnia za Mariusza, 2026-12-26: „4 a: nocny znika, bo zajmuje kolejkę nocnych wdrożeń, a na to Mariusz się skarżył”; niepotwierdzone przez Mariusza
- 5. Czy zasada obejmuje też „Zbocze — odkrywkę”, zadanie 15 projektu 3?
  - Answer: tak, jak każde zadanie, którego cykl rusza po scaleniu tej zmiany. Mariusz wymienił piec, nowe mapy maga i projekt 6, a po staremu zostawił wydobycie i trudniejszą Martwą strefę; odkrywka jest rozszerzeniem jego słów.
  - Not chosen:
    - odkrywka jeszcze po staremu — jeden pomiar wszystkich map więcej i wyjątek w instrukcji
  - Source: doradca dnia za Mariusza, 2026-12-26: „5 a: zapisz jako rozszerzenie słów Mariusza, niepotwierdzone”
- 6. Czy na końcu projektu wolno poprawić liczby, które wniosła zmiana spoza projektu?
  - Answer: tak, najmniejszą zmianą, wymienioną osobno w opisie prośby. Słaby punkt: projekt poprawia cudzą zmianę.
  - Not chosen:
    - za każdym razem pytać Mariusza — ostrożniej, ale zamknięcie projektu czeka
  - Source: doradca dnia za Mariusza, 2026-12-26: „6 a, 7 a, 8 a, 9 tak”; niepotwierdzone przez Mariusza
- 7. Czy zadanie końcowe może usunąć z gry mapę, której poprawki liczb nie pomagają?
  - Answer: nie, pyta człowieka, bo gracz mógł ją już rozwiązać. Słaby punkt: zamknięcie projektu czeka na odpowiedź.
  - Not chosen:
    - usuwa trudniejszy stopień samo, jak dziś pozwala D-449 — bez czekania, ale mapa znika graczowi
  - Source: doradca dnia za Mariusza, 2026-12-26: „6 a, 7 a, 8 a, 9 tak”; niepotwierdzone przez Mariusza
- 8. Czy zadanie końcowe może zmienić program wzorcowy?
  - Answer: tylko taki, który wniósł albo zmienił ten projekt albo zmiana z pytania 6; każda taka zmiana stoi w opisie prośby osobno, z wynikiem mapy przed i po. Słaby punkt: mapę da się „naprawić” lepszym programem zamiast liczbami.
  - Not chosen:
    - żadnego — prościej, ale źle napisany program nowej mapy kończy się pytaniem do Mariusza
  - Source: doradca dnia za Mariusza, 2026-12-26: „6 a, 7 a, 8 a, 9 tak”; niepotwierdzone przez Mariusza

## Context

Start cyklu i to, co się przed nim zmieni:

- Cykl rusza dopiero po scaleniu wydobycia rzemieślnika, ręcznego usuwania rzeczy ze skrzynki, wzorca testów Strykera i trudniejszej Martwej strefy; czyta stan `main` od nowa. Wydobycie i Martwa strefa kończą się po staremu, a ich dokumenty opierają się na dzisiejszych częściach skilla, dlatego ta zmiana nie może wejść przed nimi.
- Wydobycie (gałąź `task/wydobycie-rzemieslnika`, odczyt przy e373072b, przed scaleniem) według swojego planu zmieni w obu kopiach skilla `loop2-balance` listę map, liczbę programów wzorcowych, opis zapasu rudy i znak map, na których rzeczy z rudy się nie liczą. Zmienia też D-438 (piąty akapit), D-466, D-477 i D-982 oraz tabelę plików w `guidelines/coding-simulation-module.md`.
- Prośba o scalenie wydobycia ma zapytać o dopisanie D-954 (gałęzie „Wydobycia”) do listy decyzji w akapicie `AGENTS.md`, który to zadanie przepisuje. Nowa treść obejmuje wszystkie gałęzie, więc takiej listy nie potrzebuje.
- Trudniejsza Martwa strefa zmieni w skillu akapit „A reference program that holds a thing or a spell, written for Martwa strefa” w części „Comparing a wall with and without its thing” i doda dwa programy wzorcowe. Tego akapitu to zadanie nie rusza.
- Stryker zmieni dwa zdania w `guidelines/testing.md` o liście plików testów; usuwanie ze skrzynki według swojego dokumentu nie zmienia balansu. Miejsc z punktu 7 oba nie dotykają.

Zapisane czasy (nic nie mierzono na potrzeby tego opisu):

- Na 29 mapach i 8 wątkach szybki pomiar trwał 12 min 10 s, z pustym katalogiem zapisów 13 min 20 s, z pełnym zapisem niezmienionej gry 15 s, a pełny 34 min 45 s (skill `loop2-balance`, część „Timing”). Dziś map jest 37, więc trwa to dłużej.
- Pomiar zawężony do Zbocza — żlebu, `--tuning-seeds 1-100` na 2 wątkach z własnym katalogiem zapisów, trwał ok. 6 minut (raport wykonawcy 26 cyklu wydobycia, w `.runs` jego kopii repozytorium).
- Zmniejszenie liczby ziaren nie skraca wystarczająco pełnego pomiaru: `--full` na dziesięciu mapach i ziarnach 1–20, na 2 wątkach, przerwano po ok. 18 minutach bez wyniku (ten sam raport).
- `sweep` na 500 ziarnach trwa kilka sekund (skill, „Timing”), a programów wzorcowych jest 55; stąd szacunek z punktu 5.
- Agent cyklu przerywa polecenie po 30 minutach (opis https://github.com/mariusznazar/loop2/pull/263), więc pełny pomiar uruchamia sesja prowadząca, nie jej agent.

Pozostałe:

- Cały dokument przyjął 2026-12-26 doradca dnia za Mariusza („9 tak (opis, zasady i ustalenia przeczytane)”), niepotwierdzone przez Mariusza.
- `sweep` ustawia stopnie gałęzi bez sprawdzania punktów (`balance/engine.mjs`, funkcja `buildSkills`), więc do punktu 5 wystarczą `--ranks`. Mapę programu, jego gałęzie i wyposażenie podają `REFERENCE_PROGRAM_MAPS` i `REFERENCE_PROGRAM_NEEDS` w `tests/sim/reference-programs.mjs`; gałęzi, które otwierają czynności z reguł programu, tam nie ma i trzeba je dodać. Wyposażenie stoi tam bez miejsc, a `--gear` ich wymaga, więc trzy opatrunki rozpisuje się na trzy kieszenie.
- `guidelines/testing.md`, `guidelines/coding-balance-instrument.md` i `foundations/invariants.md` przejrzano: nie mówią, kiedy mierzyć mapy, więc zostają. `check-map`, sprawdzenie szkicu mapy przed definicją paczki, też zostaje.
- Na tej zasadzie stoi definicja projektu 6 (`definicja_projektu_6_loop2.md`, „Inputs and constraints”), a jego plan ma już zadanie końcowe nr 15, `balans-projektu-6`.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-438, treść wiążąca bez zmian: „each next map can be solved with what the maps before it gave — practice, items, a better program” oraz „solves at least one of the seeds 1 to 500”. W *Verification* dochodzi, kiedy się to sprawdza: nową albo zmienioną mapę krótkim sprawdzeniem przed scaleniem, wszystkie mapy na końcu projektu.
- D-448, treść wiążąca bez zmian: „A map is harder than the map that opens it”. W *Verification* przykład naruszenia „a map that measures not harder than the map that opens it let into the game with no change of this decision” mówi po zmianie o projekcie zamkniętym z taką mapą, bo do końca projektu mapa może stać w grze bez tego sprawdzenia.
- D-449, zmienia się. Dziś: „A map already in the game keeps its numbers when a new map overturns the check of D-438 or D-448 for it: the new map is retuned or, where it stands in a line of rungs, that line is shortened.” Po zmianie nową mapą jest każda, którą wniósł albo zmienił kończący się projekt albo zmiana spoza projektu od poprzedniego pełnego pomiaru, choć stoi już w grze; na końcu projektu poprawia się ją, a nie mapy starsze. Usunięcie takiej mapy rozstrzyga człowiek.
- D-488, bez zmian: „a map fails where its best reference program has in its content a rule whose action a branch opens that the character built for the map did not buy”. W krótkim sprawdzeniu nie wstrzymuje scalenia, na końcu projektu jest warunkiem.
- D-980, treść wiążąca bez zmian: „The mode `progression` of the balance instrument makes a quick measurement unless its command asks for a full one”. W *Rationale* zdanie „every change of the game's numbers waits for this measurement” przestaje być prawdą; po zmianie na pomiar czeka sprawdzenie nowej albo zmienionej mapy i koniec projektu, który zmienił rozgrywkę.
- D-427, bez zmian: „Beside each program the file names the map it is written for” — z tego korzysta punkt 5.
- D-429, bez zmian: „The results of the measurements of the balance instrument do not enter the repository.”
- D-981, bez zmian: zapisany wynik bierze się „only where the result has the same fingerprint”.

## Settlements to record

Candidates: 8 shown, 8 accepted — 2026-12-26

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Wszystkie mapy mierzy się raz, na końcu projektu, który zmienił rozgrywkę, z jednym zadaniem na poprawki liczb; żadna zmiana rozgrywki nie czeka na to przed scaleniem. | skill or instruction file: `AGENTS.md`, `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md` | pytanie 0 | które zmiany dalej czekają na pomiar |
| 2 | Nową albo zmienioną mapę sprawdza przed scaleniem pomiar zawężony do niej, na ziarnach 1–100; wstrzymuje tylko „nie da się przejść”, a czas ponad 30 minut trafia do opisu prośby. | skill or instruction file: jak w wierszu 1 | pytanie 1 | `sweep` z postacią wpisaną ręcznie albo wstrzymywanie na „nie jest trudniejsza” |
| 3 | Przebudowa symulacji dowodzi, że nie zmienia gry, identycznym wynikiem `sweep` każdego programu wzorcowego na jego mapie, a przy kodzie zaklętych rzeczy dwoma pełnymi pomiarami. | guidelines: coding (`guidelines/coding-simulation-module.md`); kroki w skillu `loop2-balance` | pytanie 2 | dwa pełne pomiary albo same testy |
| 4 | Na końcu projektu poprawia się tylko to, co wniósł albo zmienił ten projekt; mapy starsze zostają, a gdy to nie wystarcza, rozstrzyga człowiek. | sentence of D-449 | pytanie 3 | czy mapa projektu stojąca już w grze jest „nowa” w rozumieniu D-449 |
| 5 | Nocnego pełnego pomiaru nie ma; zmianę spoza projektu mierzy najbliższy kończący się projekt. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md` | pytanie 4 | kto i kiedy mierzy zmianę bez projektu |
| 6 | Na końcu projektu wolno tak samo poprawić to, co od poprzedniego pełnego pomiaru wniosła zmiana spoza projektu. | sentence of D-449 | pytanie 6 | przy każdej mapie zepsutej zmianą spoza projektu pytanie do człowieka |
| 7 | Usunięcie z gry mapy, która nie przechodzi pomiaru, rozstrzyga człowiek, bo gracz mógł ją już rozwiązać. | sentence of D-449 | pytanie 7 | skrócenie linii szczebli bez pytania, na które D-449 dziś pozwala |
| 8 | Na końcu projektu wolno zmienić program wzorcowy tylko wtedy, gdy wniósł go albo zmienił ten projekt (albo zmiana spoza projektu, jak w wierszu 6); taka zmiana i poprawka z wiersza 6 stoją w opisie prośby osobno, z wynikiem mapy przed i po. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md` | pytanie 8 | czy wolno poprawić program mapy z tego projektu, czy trzeba pytać |

## Out of scope

- Kod przyrządu, liczby gry i programy wzorcowe.
- Akapit „Pełny pomiar map loop2” w skillu doradca-dnia, poza repozytorium: doradca dnia poprawi go po scaleniu i najpierw pokaże zmianę Mariuszowi.
- Zadanie końcowego pomiaru w planie projektu 3: dopisze je doradca dnia.
