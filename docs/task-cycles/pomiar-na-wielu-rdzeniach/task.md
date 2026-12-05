---
title: "Pomiar balansu na wielu rdzeniach — tryby progression i check-map przyrządu balansu liczą niezależne obliczenia równolegle, z wynikami identycznymi jak dziś"
status: draft
created: 2026-12-05
updated: 2026-12-05
tags: [zadanie]
related: "the project note and the note of task 14 in the author's notes"
---

## Po co to

- **Jak jest dziś:** pełny pomiar balansu gry — sprawdzenie, czy każdą mapę da się rozwiązać tym, co dały mapy przed nią, i czy jest trudniejsza od mapy, która ją otwiera — trwa około 25 minut, bo liczy na jednym rdzeniu z dwudziestu. Po zmianie ustalonej w doprecyzowaniu zadania 14 (postać mierzona ze wszystkich wcześniejszych map) potrwa dłużej, a sprawdzenie jednej nowej mapy prawie tyle co pełne.
- **Kto to odczuwa:** agent w cyklach zadań 14 (ściany drabiny) i 16 (stopnie drabiny), który stroi mapy i uruchamia pomiar kilkanaście razy, oraz Mariusz, który czeka na wynik.
- **Co jeśli nic:** cykl zadania 14 spędza godziny na samym czekaniu; Mariusz: „nie wyobrażam sobie godziny poświęcać na taki pomiar przy każdym PR”.

# Pomiar balansu na wielu rdzeniach — tryby progression i check-map przyrządu balansu liczą niezależne obliczenia równolegle, z wynikami identycznymi jak dziś

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Pełny pomiar trybem `progression` przyrządu balansu (500 ziaren, 30 programów wzorcowych, wszystkie mapy) trwa dziś około 25 minut na jednym rdzeniu: wynik `.runs/sciany-drabiny-refine/progression-main.md` repozytorium loop2, 23 min 21 s, 2026-12-04; skill `loop2-balance`, sekcja „Timing”: 1626 s.
- Sprawdzenie nowej mapy z nakładki trybem `check-map` trwa ok. 5 minut na mapę z 29 programami (skill `loop2-balance`, sekcja „Timing”: 284 s), a drabina ma docelowo ok. 30 map, każdą sprawdzaną przed wejściem do gry i wiele razy przy strojeniu.
- Doprecyzowanie zadania 14 sciany-drabiny (the note of that task in the author's backlog, pytanie 6.1 c) każe przyrządowi budować mierzoną postać ze wszystkich map wcześniejszych w danych, więc pomiar jednej mapy będzie kosztował prawie tyle co pełny, a cykl zadania 14 uruchomi pomiar wiele razy.
- Mariusz, 2026-12-05: „nie wyobrażam sobie godziny poświęcać na taki pomiar przy każdym PR”; wybór „7 a” — osobne zadanie przed cyklem zadania 14.

### To do

1. Tryb `progression` przyrządu balansu, razem z porównaniem ściany z rzeczą i bez niej (`--thing-program`), liczy niezależne obliczenia na wielu wątkach, a jego wynik jest identyczny z wynikiem sprzed zmiany dla tych samych flag.
2. Tryb `check-map` liczy niezależne obliczenia na wielu wątkach, z nakładkami podanymi w poleceniu nałożonymi w każdym wątku, a jego wynik jest identyczny z wynikiem sprzed zmiany dla tych samych flag i nakładek.
3. `progression` i `check-map` liczą domyślnie na tylu wątkach, ile wynosi najmniejsza z dwóch liczb: liczba rdzeni komputera minus jeden albo (wolna pamięć w chwili startu minus 4 GB zapasu) podzielona przez 300 MB na wątek, w dół; zawsze co najmniej 1. Flaga `--jobs N` obu trybów ustawia liczbę wątków na dokładnie N, także powyżej liczby domyślnej; gdy N przekracza liczbę wątków mieszczących się w budżecie pamięci, przyrząd liczy na N wątkach i wypisuje na wyjściu błędów ostrzeżenie, ile wątków mieści budżet, a ile podano. Z `--jobs 1` pomiar liczy jak przed zmianą.
4. `progression` i `check-map` wypisują na wyjściu błędów jedną linię z liczbą wątków, na których liczą; wynik na wyjściu zwykłym i w pliku `--out` się nie zmienia.
5. Skill `loop2-balance` — obie jego kopie, `.claude/skills/loop2-balance/SKILL.md` i `.agents/skills/loop2-balance/SKILL.md`, dziś identyczne co do bajtu — opisuje flagę `--jobs`, ostrzeżenie o budżecie pamięci, linię z liczbą wątków i sposób, w jaki przyrząd wybiera domyślną liczbę wątków, mówi wprost, że przy pomiarze obok bramki testów trzeba podać `--jobs` ręcznie, bo wolną pamięć przyrząd odczytuje raz, przy starcie, a w sekcji „Timing” podaje czasy zmierzone po zmianie.
6. Bramka testów ma stały mały test: pomiar `progression` i `check-map` na dwóch–trzech mapach i kilku ziarnach, policzony przy `--jobs 1` i przy kilku wątkach, z porównaniem wyników.

### Acceptance criteria

- Wynik pełnego pomiaru `progression` (wszystkie mapy, wszystkie programy wzorcowe, ziarna 1–500) po zmianie jest identyczny co do znaku z wynikiem tego samego polecenia na `main` w punkcie rozwidlenia; tak samo porównanie ściany z `--thing-program` na co najmniej jednej ścianie i `check-map` na co najmniej jednej nakładce.
- Pełny pomiar `progression` z domyślną liczbą wątków trwa co najmniej 8 razy krócej niż ten sam pomiar na `main` w punkcie rozwidlenia, uruchomiony na tym samym komputerze; gdy domyślnie wychodzi mniej niż 15 wątków, próg sprawdza się przy `--jobs 15`. Dla `check-map` ten sam próg na jednej nakładce.
- Test z punktu 6 *To do* przechodzi w bramce (`npm test`).

### Questions to settle

- 1. Co przyspieszamy: sam tryb `progression` z porównaniem ścian (a) czy także `check-map` (b)?
  - Answer: b — `progression` z porównaniem ścian i `check-map`.
  - Not chosen:
    - a, sam `progression` z porównaniem ścian — sprawdzenie nowej mapy z nakładki (`check-map`, ok. 5 minut na mapę z 29 programami) zostaje na jednym rdzeniu; do dołożenia później, gdy mechanizm będzie gotowy.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „1 b. Uzasadnienie: docelowo drabina ma ok. 30 map (zadanie 16), każdą sprawdzaną przed wejściem do gry, a strojenie każe sprawdzać wiele razy — 5 minut na jedno sprawdzenie nowej mapy to dokładnie ten koszt, którego Mariusz nie chce przy każdym PR. Mechanizm i tak powstaje w tym zadaniu, więc dołożenie check-map teraz jest tańsze niż osobne zadanie później […]. Ryzyko rozjazdu wyników zamyka ten sam warunek co dla progression: porównanie wyniku check-map przed zmianą i po niej na co najmniej jednej nakładce, wynik identyczny.” Koszt b pokazany przy pytaniu: `check-map` nakłada nakładki na dane gry w pamięci, a każdy dodatkowy wątek ma własną kopię tych danych, więc nakładkę trzeba nałożyć w nim od nowa — więcej kodu i jeszcze jedno miejsce, w którym wynik może się rozjechać.
- 2. Ile rdzeni bierze pomiar?
  - Answer: a — domyślnie wszystkie rdzenie oprócz jednego, flaga (np. `--jobs N`) ogranicza ich liczbę (zakres flagi zmienia odpowiedź 5), `--jobs 1` liczy jak dziś; z warunkiem pamięci: domyślna liczba wątków to mniejsza z dwóch — rdzenie minus jeden albo tyle, ile mieści się w budżecie pamięci (pytanie 3).
  - Not chosen:
    - b, zawsze wszystkie rdzenie oprócz jednego, bez flagi — dwa pomiary puszczone obok siebie biją się o rdzenie i nie da się tego ograniczyć.
    - c, domyślnie jeden rdzeń, wiele tylko z flagą — szybki pomiar zależy od pamiętania o fladze; daje mniej, niż wymaga potrzeba.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „2 a, z jednym warunkiem: pamięć. Ten komputer bywa na granicy wolnej pamięci (bramka loop2 bierze do ok. 5,6 GB, przy ok. 4 GB wolnych Claude Code zabija procesy), a każdy wątek ma własną kopię danych gry. Zmierz, ile pamięci bierze jeden wątek, i niech domyślna liczba wątków będzie mniejszą z dwóch: rdzenie minus jeden albo tyle, ile mieści się w rozsądnym budżecie pamięci — zapisz ten budżet w dokumencie zadania. --jobs N zostaje jako ręczne ograniczenie.” Słaby punkt pokazany przy pytaniu: domyślnie pomiar zajmuje prawie cały komputer.
- 3. Jaki budżet pamięci ogranicza domyślną liczbę wątków?
  - Answer: b — budżet z wolnej pamięci przy starcie: wolna pamięć minus 4 GB zapasu, 300 MB na wątek, najwyżej rdzenie minus jeden, najmniej 1; skill `loop2-balance` mówi wprost, że przy pomiarze obok bramki testów trzeba podać `--jobs` ręcznie, bo odczyt jest jednorazowy.
  - Not chosen:
    - a, stałe 4 GB (ok. 13 wątków przy 300 MB na wątek) — przyrząd nie wie, ile pamięci jest naprawdę wolne; razem z bramką testów (do 5,6 GB) przy 11 GB wolnych zostaje ok. 1 GB, poniżej progu ok. 4 GB, przy którym Claude Code zabija procesy.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „3 b — budżet z wolnej pamięci przy starcie (wolne minus 4 GB zapasu, 300 MB na wątek, najwyżej rdzenie minus jeden, najmniej 1); skill loop2-balance ma powiedzieć wprost, że przy pomiarze obok bramki testów trzeba podać --jobs ręcznie, bo odczyt jest jednorazowy.” Słaby punkt pokazany przy pytaniu: wolną pamięć b odczytuje tylko raz, przy starcie, więc bramka uruchomiona po starcie pomiaru i tak może zejść poniżej zapasu.
- 4. Po czym poznamy, że zadanie dało wystarczający zysk?
  - Answer: a — próg względny: pełny pomiar `progression` co najmniej 8 razy krócej niż ten sam pomiar na `main`, na tym samym komputerze, sprawdzany przy `--jobs 15`, gdy domyślnie wyjdzie mniej wątków; dla `check-map` ten sam próg na jednej nakładce.
  - Not chosen:
    - b, próg bezwzględny, pełny pomiar najwyżej 3 minuty na tym komputerze — zależy od tego, co komputer robi w chwili pomiaru, więc ten sam kod raz przejdzie, raz nie.
    - c, bez progu, „szybciej niż dziś” — nie mówi, czy godzina przy każdym PR zniknęła; daje mniej, niż wymaga potrzeba.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „4 a — próg co najmniej 8 razy krócej niż ten sam pomiar na main, na tym samym komputerze, sprawdzany przy --jobs 15, gdy domyślnie wyjdzie mniej wątków; dla check-map ten sam próg na jednej nakładce.” Słaby punkt pokazany przy pytaniu: przy domyślnej liczbie wątków z 3 b próg zależy od wolnej pamięci w chwili pomiaru.
- 5. Czy `--jobs N` może podnieść liczbę wątków ponad domyślną? (sprzeczność odpowiedzi 2, „--jobs N zostaje jako ręczne ograniczenie”, z odpowiedzią 4, „sprawdzany przy --jobs 15, gdy domyślnie wyjdzie mniej wątków”)
  - Answer: a — `--jobs N` ustawia dokładnie N wątków, także powyżej liczby domyślnej i ponad budżet pamięci; gdy N przekracza budżet, przyrząd liczy na N wątkach, ale wypisuje ostrzeżenie na wyjściu błędów (ile wątków mieści budżet, ile podano).
  - Not chosen:
    - b, `--jobs N` tylko obniża — próg 8× sprawdza się wtedy przy liczbie domyślnej, a w dzień z małą wolną pamięcią cykl nie może go sprawdzić i musi czekać.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „5 a, z dopiskiem — gdy N przekracza budżet pamięci, przyrząd liczy na N wątkach, ale wypisuje ostrzeżenie na wyjściu błędów (ile wątków mieści budżet, ile podano); to łapie literówkę bez blokowania sprawdzenia progu.” Słaby punkt pokazany przy pytaniu: literówka typu `--jobs 30` zabierze ok. 9 GB.
- 6. Czy przyrząd mówi, na ilu wątkach liczy?
  - Answer: a — jedna linia na wyjściu błędów z liczbą wątków; wynik na wyjściu zwykłym i w pliku `--out` bez zmian.
  - Not chosen:
    - b, nic — liczbę wątków zna tylko ten, kto policzy ją sam według skillu; nie widać, czemu pomiar jednego dnia trwa 2 minuty, a innego 8.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „6 a.” Koszt pokazany przy pytaniu: jedna linia, jej test i zdanie w skillu.

## Context

- Profil pomiaru `progression --maps forestPack` (ziarna 1–500, 30 programów, Las — wataha z łańcuchem i porównaniami z mapami otwierającymi; 737 s na jednym rdzeniu, rev. 4d28da90, 2026-12-05, `node --cpu-prof`): przejścia na ziarnach (`sweep`) 91,5 % czasu, zapas (`stockFor`) 6,7 %, reszta 1,8 %; pomiar map 59 %, porównanie z mapą otwierającą 39 %. Obawa z pytania 7 doprecyzowania zadania 14, że zapas idący po kolei zje zysk, się nie potwierdza.
- Po zmianie 6.1 c zadania 14 kandydatów do zapasu przybędzie (wszystkie mapy wcześniejsze zamiast łańcucha), więc udział zapasu wzrośnie; przejścia na ziarnach się nie zmienią.
- Pamięć (2026-12-05, mały pomiar `progression --maps forest`, ziarna 1–500, w wątkach `node:worker_threads`): 1 wątek — szczyt procesu 319 MB, 4 wątki — 1036 MB, czyli ok. 240–260 MB na wątek; 300 MB w punkcie 3 *To do* to ta liczba z zapasem na głębsze mapy. Komputer: 32 GB pamięci, 11 GB wolnych w chwili pomiaru, 20 rdzeni.
- Mapa ma 30 programów: 15 wątków mieści je w dwóch rundach, tak jak 19.
- Kod: `balance/progression.mjs`, `balance/check-map.mjs`, `balance/cli.mjs` (część `balance-tools`); skill `.claude/skills/loop2-balance/SKILL.md` należy do części `agent-workflow`.
- W `progression` każda mapa jest liczona osobno dla każdego programu wzorcowego: zapas przejściami ręcznymi (`stockFor`), potem przejścia na ziarnach (`sweep`) — obliczenia programów jednej mapy nie zależą od siebie (`measureFrom`, `balance/progression.mjs`, rev. 4d28da90). Mapa czeka na wyniki map, które ją otwierają (`measureProgression`, funkcja `measure`), a jej porównanie z mapą otwierającą (`withOpenerOf`) potrzebuje tylko wyniku tej mapy otwierającej.
- W `check-map` wiersz każdej mapy i każdego programu (`measureRow`, wywoływany w `runCheckMap` w `balance/cli.mjs`) nie zależy od innych wierszy.
- Dziś drzewo map ma rozgałęzienia (Las — głębiej otwiera Las — wataha, Las — głębiej II i Zbocze), ale po zmianie 6.1 c zadania 14 każda mapa zależy od wszystkich map wcześniejszych w danych, więc równoległości między gałęziami drzewa ta zmiana nie zostawi; zostawi równoległość wewnątrz jednej mapy.
- Nakładka zmienia tabele danych gry w pamięci procesu (`balance/overlay.mjs`); wątek roboczy ma własną kopię modułów gry i nakładki nałożonej w wątku głównym nie widzi. `progression` nakładek dziś nie przyjmuje (lista flag w `balance/cli.mjs`).
- Niezmienniki części: `balance-instrument-repeatability` (żaden plik `balance/` nie czyta zegara systemowego — czasu pomiaru przyrząd więc sam nie podaje, mierzy się go z zewnątrz, np. `time`; odczyt wolnej pamięci i liczby rdzeni zegarem ani losowaniem nie jest), `balance-instrument-file-writes` (plik zapisuje tylko `balance/cli.mjs`), `instrument-game-agreement`.
- Nowy plik kodu w `balance/` dostaje wiersz w tabeli „Files of this kind” w `guidelines/coding-balance-instrument.md` (weryfikacja D-437: „list each file of code of the instrument in the table of the kind”); mapy części nie zmienia, bo `balance-tools` obejmuje `balance/**`.
- `measureProgression` (`balance/progression.mjs`) oraz `runCommand` i `main` (`balance/cli.mjs`) działają dziś synchronicznie, a testy w `tests/balance/` wołają `measureProgression` wprost.
- Wątki robocze Node.js (`node:worker_threads`) albo procesy potomne to wbudowane moduły środowiska, w którym przyrząd już działa — żadna nowa biblioteka ani usługa, więc wybór sposobu zostaje w cyklu.

## Questions carried to cycle

- Jak podzielić pracę na wątki — programy jednej mapy, ziarna przejść, gałęzie drzewa map; *Context* mówi, który podział przetrwa zmianę 6.1 c zadania 14.
- Jak nakładki `check-map` trafiają do wątków roboczych, tak żeby każdy liczył na tych samych danych gry co wątek główny.
- Czy pomiar na wątkach zmienia `measureProgression` i polecenia `balance/cli.mjs` w asynchroniczne (co dotyka wywołań w testach `tests/balance/`), czy zostawia je synchroniczne.

## Human actions

none

## Decisions in play

- D-428 — What does the map check of the balance instrument print? (wynik `check-map` ma zostać ten sam): „For each game map an overlay adds and each reference program, the map check of the balance instrument prints the share of map runs solved on the seeds 1 to 500, the median game minutes of the solved map runs, the failures by cause and the balance of the earning loop, which is what a map run takes from the chest, what it puts into it and how often the character dies. The table holds no condition, action or rule of any program. It names each program by a label, `P1`, `P2` and so on, the program's place in the whole list of reference programs that the command `programs` prints, and never by the program's identifier, which can state the rules of its program in other words.”
- D-429 — Do the results of the balance instrument's measurements enter the repository? (wątki robocze nie zapisują plików): „The results of the measurements of the balance instrument do not enter the repository. The instrument prints each result, or writes it to the file that a flag of its command names, and writes no file into the repository of its own accord.”
- D-437 — Which file is the exemplar for the code of the balance instrument?: „The exemplar for kind `balance-instrument` is `balance/engine.mjs`, and its kind guidelines are read before adding or changing a file of that kind; the kind is the files of code of the balance instrument in `balance/`, and the overlay files and the player descriptions that the instrument reads are data and stand outside it. The engine runs a map run of one seed through the game's built simulation and its own functions, takes an explicit input and gives its result as data, and refuses an identifier the game's data lacks with an error that names what is missing; these illustrate the rules of the kind, without requiring every mode of the instrument to take the shape of the engine.”
- D-438 — May the progression require the player's absence? (akapit o pomiarze, którego wynik ma zostać ten sam): „In one measurement of the balance instrument in its mode `progression`, a map can be solved where its best reference program, played with the character built from what the maps before it gave, solves at least one of the seeds 1 to 500, and Las — matecznik passes that measurement as its exception asks where no reference program solves one seed of it.”
- D-448 — How may a map differ from the map that opens it? (akapit o porównaniu z mapą otwierającą): „A map is harder than the map that opens it: measured with one character on both maps — the one the balance instrument's mode `progression` builds for the map that opens it, from what the maps before that one gave — the best reference program solves a smaller share of its map runs than of those of the map that opens it. A wall never refuses to be entered or solved for the lack of the thing it asks for.”
- D-468 — How does the balance instrument compare a wall with and without the thing it asks for?: „In the comparison of a wall by the balance instrument, both rows — the best reference program without the thing the wall asks for and the program with it — are measured with the character that the check built for the wall, on the seeds of the check, and take the stock of their program by the same function as the check, from the same candidates widened by the maps that some map of the wall's chain of openers opens, each with its best program, such as Zbocze and Las — głębiej II for Las — jar, while the check itself stays with the chain. The widened candidates leave out the measured map itself, though a map of its chain opens it, and a map that no reference program solves. The function that takes the stock brings out a candidate's supply by manual runs of the map that supplied the candidate's own stock where no one map completes the list „Zabierz” (D-477). / The row without the thing is the best of the reference programs measured other than the program with the thing and the programs the caller names as holding the thing too, which stay among the programs of the check and of the measurement of every candidate.”
- D-477 — How does the balance instrument bring out the stock of a program's list „Zabierz”? (zapas liczony w wątku ma wyjść ten sam): „In its mode `progression` the balance instrument brings out the stock of a program's list „Zabierz” by manual runs of solved candidate maps through the game's own functions: for each candidate, runs of its map by its best reference program from an empty chest until the chest holds the list or the bound of stock runs is reached, the stock being the attempt that holds the whole list with the fewest runs, the earliest on a tie. Only where no such attempt holds the whole list does a candidate get one fed attempt too, where its map lays, at a density above 0, an item of the list that the attempt holding the most pieces of the list holds fewer of than the list asks, its own item, and its own best program took its stock from a map, its supplier. The stock is then the best of all the attempts, one that holds the whole list first, then fewer runs, else more pieces of the list, the attempts from an empty chest standing first, so a fed attempt is taken only where it is strictly better. / A fed attempt runs in one game state with one chest that starts empty: while the chest holds fewer of an own item of the candidate than the list asks, runs of the supplier by its best program fill the chest up to what the candidate's own stock held of each item its best program takes, and a run of the candidate by its best program follows, and after them a closing fill by the supplier brings each other item of the measured list up to the count the list asks. The runs of the candidate, each fill and the closing fill each stay within the bound of stock runs, a fill that does not reach its target ends the runs of the candidate, and the runs of a supplier are never fed themselves, so a fed attempt is one level deep.”
- D-425 — How large may a function and a file of the code be? (`balance/progression.mjs` ma dziś ok. 650 wierszy kodu bez komentarzy): „A function holds at most 200 lines of code and a file at most 800, lines counted without comments and blank lines and the lines of a nested function counted in the function that holds it. The limit on a function covers every file that ESLint checks under D-29 — the application, the scripts, the tests, the balance instrument, the JavaScript of the three agent-workflow directories D-29 names and the two root configuration files — and the limit on a file covers the same files outside `tests/`.”

## Settlements to record

Candidates: 5 shown, 2 accepted — 2026-12-05

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Tryby `progression` i `check-map` przyrządu balansu liczą domyślnie na tylu wątkach, ile wynosi najmniejsza z liczb: rdzenie minus jeden albo (wolna pamięć przy starcie minus 4 GB zapasu) / 300 MB na wątek, najmniej 1; flaga `--jobs N` ustawia dokładnie N wątków, także ponad tę liczbę, z ostrzeżeniem na wyjściu błędów, gdy N przekracza budżet pamięci, a przyrząd wypisuje tam liczbę wątków, na których liczy. | decision | *Questions to settle* 1, 2, 3, 5 i 6 (ich *Not chosen* trzymają drogi odrzucone; wybór człowieka); pomiar pamięci z *Context* idzie do uzasadnienia decyzji jako pomiar własny produktu, którego zapisu czytelnik repozytorium nie otworzy | które tryby liczą równolegle, ile wątków brać domyślnie, czy flaga tylko obniża, czy ostrzegać — późniejsza zmiana mogłaby np. podnieść domyślną liczbę do wszystkich rdzeni bez zapasu pamięci |
| 2 | Wynik `progression` i `check-map` dla tych samych flag, nakładek i ziaren jest ten sam przy każdej liczbie wątków, a pilnuje tego stały mały test w bramce. | invariant | *Need* i tytuł zadania („z wynikami identycznymi jak dziś”), *To do* 1–2; przyjęte: doradca dnia w imieniu Mariusza, 2026-12-05: „7 przyjmij — niezmiennik i stały mały test w bramce; cichy rozjazd wyników zależny od liczby rdzeni jest gorszy niż kilkanaście sekund bramki” | czy zostawić stały test porównujący wynik przy jednym i przy kilku wątkach — bez niego późniejsza zmiana podziału pracy (np. kolejność przy remisie, „the earliest on a tie” z D-477) mogłaby po cichu zmienić wynik |

## Out of scope

- Zmiana sposobu budowania mierzonej postaci i wyboru map, z których bierze się zapas (pytania 6.1 c, 6.2 b, 6.3 a zadania 14) — robi je cykl zadania 14.
- Pozostałe tryby przyrządu (`sweep`, `trace`, `loop`, `campaign`, `programs`) zostają na jednym wątku.

## Podjęcie

Komenda do skopiowania, w sesji w repozytorium loop2:

```text
/the-way-refine-task the task's note in the author's backlog — zadanie: pomiar balansu na wielu rdzeniach
```

Wyniki pomiaru mają zostać identyczne z dzisiejszymi; zmiany sposobu budowania mierzonej postaci (pytanie 6.1 c zadania 14) tu nie wchodzą — robi je cykl zadania 14.

Pierwszą odpowiedź do Mariusza zacznij od trzech–czterech zdań: nad czym pracujecie, co jest już ustalone i o co go zaraz zapytasz. Mariusz nie czytał reszty notatki.

Pełny zapis sesji, w której to powstało — wygasa ~2027-03-05, plik lokalny poza repo (ok. 2 MB): a session record on the author's computer. Nie czytaj go surowego; gdy czegoś w notatce brakuje, zrób z niego tekst: `python <a script of one of the author's skills> --session a8c24cd5-bda0-483e-a988-ef05100b72c8 --format text --out <katalog roboczy>/zapis_sesji.txt`
