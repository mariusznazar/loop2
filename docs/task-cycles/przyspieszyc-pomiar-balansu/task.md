---
title: "loop2: przyspieszyć pełny pomiar balansu — dziś 26 minut, blisko limitu 30 minut, po którym agent traci wynik; do tego wyjaśnić, czemu szybki pomiar na 100 ziarnach czyta Martwą strefę inaczej niż pełny"
status: draft
created: 2026-12-07T03:00
updated: 2026-12-08
tags: [zadanie]
related: "the project note of Loop in the author's notes"
---

# loop2: przyspieszyć pełny pomiar balansu — dziś 26 minut, blisko limitu 30 minut, po którym agent traci wynik; do tego wyjaśnić, czemu szybki pomiar na 100 ziarnach czyta Martwą strefę inaczej niż pełny

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Pełny pomiar balansu w trybie `progression` (29 map, ziarna 1–500, 42 programy wzorcowe) trwał 26 min 1 s; agent cyklu the-way zatrzymuje polecenie po 30 minutach i liczy je jako sprawdzenie, które się nie odbyło, a każde sprawdzenie dłuższe niż 15 minut prośba o scalenie pokazuje człowiekowi jako długie.
- Pomiar powtarza się przy każdym nowym stopniu drabiny i rośnie z każdą mapą (17 min 48 s dla 23 map, 22 min 27 s dla 27, 26 min 1 s dla 29), więc kolejne stopnie dojdą do limitu: mapa wejdzie do gry bez sprawdzenia albo cykl stanie.
- Przy strojeniu stopni agent mierzy na ziarnach 1–100, bo pełny pomiar jest za długi; dla Martwej strefy taki przebieg dał inny najlepszy program i 15 % rozwiązanych zamiast 50,8 %, przyczyny nie znaleziono, więc nie wiadomo, kiedy szybkiemu przebiegowi ufać.
- Reguła „Ucisk” programu wzorcowego Lasu — matecznik działa tylko dlatego, że mapy przed nim dają mierzonej tam postaci 11 punktów praktyki „Opatrywania małych ran” przy progu 10, który kupuje „Ucisk”; gdy praktyka spadnie poniżej 10, reguła po cichu przestanie działać i żaden test się nie wywróci, a działanie tej reguły było kryterium akceptacji zadania `stopnie-drabiny`.

### To do

1. Pełny pomiar `npm run --silent balance -- progression` trwa krócej, a jego wynik — obie tabele i zdania pod nimi — jest co do znaku taki sam jak dziś, poza linią wyniku sprawdzenia z punktu 5. Wzorzec wyniku: plik `docs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md` w commicie `ec943c0f2b34740eff916efe1e2d652bae04c290` (osiągalny po SHA, choć następny commit usuwa kopię z gałęzi). Zmiana zaczyna się od zmierzenia, co daje zysk — więcej wątków, pamięć wyników map zmierzonych wcześniej, pominięcie pomiarów, których wynik nie trafia do tabel — bo nikt tego nie mierzył. Pełny pomiar 29 map na tym komputerze, z domyślną liczbą wątków, trwa po zmianie najwyżej 15 minut; cykl mierzy przyrząd sprzed zmiany i po niej jeden po drugim, w tych samych warunkach.
2. Sekcja „Timing” skilla `loop2-balance`, w obu kopiach (`.claude/skills/loop2-balance/SKILL.md` i `.agents/skills/loop2-balance/SKILL.md`), podaje czas pełnego pomiaru i pomiaru zawężonego `--maps forestLair` po zmianie, z warunkami, w jakich je zmierzono.
3. Przyczyna, dla której przebieg na ziarnach 1–100 czyta Martwą strefę — mapę, która otwiera stopnie Martwa strefa II i III — inaczej niż przebieg na ziarnach 1–500 (15 % z najlepszym P41 wobec 50,8 % z najlepszym P40; P40 na ziarnach 1–100 czyta tam 4 %), jest znaleziona i nazwana w opisie prośby o scalenie.
4. Sposób strojenia stopnia, który podaje skill `loop2-balance` w sekcji „Adding a rung of the ladder and checking it” (dziś zawężenie `--maps <id>` i `--seeds 1-100`), buduje dla stroionej mapy i mapy, która ją otwiera, tę samą postać co pełny pomiar na ziarnach 1–500 — mapy przed nimi liczone jak w pełnym pomiarze, z tymi samymi najlepszymi programami, praktyką i zapasem — a mniej ziaren dostają tylko te dwie mapy; ich udział rozwiązanych mieści się w granicach rozrzutu, który skill podaje dla tej liczby ziaren. Sposób wybiera cykl; gdy zmienia przyrząd, skill w obu kopiach opisuje nowe działanie.
5. Tryb `progression` oblewa mapę, której najlepszy program ma w swojej treści regułę z czynnością otwieraną przez gałąź, której postać zbudowana dla tej mapy nie kupiła — czy reguła w przebiegach odpaliła, nie ma znaczenia — tak jak „Ucisk” programu Lasu — matecznik, gdyby praktyka „Opatrywania małych ran” z map przed nim spadła poniżej 10. To trzeci warunek obok „Can be solved” i „Harder than the opener”, którego niespełnienie jest porażką mapy, sprawdzany jak tamte dwa dla każdej mapy, której wiersz stoi w drugiej tabeli. Obie tabele zostają co do znaku takie jak dziś; pod nimi pomiar zawsze wypisuje jedną linię z wynikiem tego sprawdzenia — ile map sprawdzono i ile oblało, a przy porażce które — i ani ta linia, ani jej nazwa nie zdradza gałęzi ani umiejętności. Nowa decyzja w sekcji „Balance measurement” fundamentu niesie ten warunek.
6. Zmiana krzywych praktyki albo cen gałęzi (D-379), leczenia — przedmiotów, które leczą, „Opatrz”, „Ucisk” i odzyskiwania zdrowia — albo programów wzorcowych (`tests/sim/reference-programs.mjs`) wymaga przed scaleniem pełnego pomiaru `progression`, w którym każda mapa przechodzi wszystkie warunki. Regułę podaje skill `loop2-balance` w obu kopiach i `AGENTS.md` w katalogu głównym repozytorium, tak żeby agent zmieniający te pliki trafił na nią bez otwierania skilla.

### Acceptance criteria

- Plik `--out` pełnego pomiaru po zmianie, zrobionego na danych bazy cyklu, nie różni się od wzorca ani jednym znakiem poza linią wyniku sprawdzenia z punktu 5.
- Każde polecenie przyrządu, którego kod zmiana dotknie — także pomiar zawężony flagami `--maps`, `--programs`, `--seeds` i `--thing-program` — daje przy tych samych flagach wynik taki sam co do znaku jak przyrząd sprzed zmiany; nie dotyczy to tylko linii wyniku sprawdzenia z punktu 5.
- Jeden pełny pomiar `progression` na danych bazy cyklu, z warunkiem z punktu 5, nie oblewa żadnej mapy. Gdy warunek odpala na dzisiejszej mapie, cykl nie zmienia danych ani programów, tylko pokazuje tę mapę i regułę w prośbie w wersji roboczej.
- Warunek z punktu 5 widziano oblewającego mapę, na której najlepszy program ma regułę gałęzi, której zbudowana postać nie kupiła.
- Gdy pełny pomiar 29 map nie schodzi do 15 minut bez zmiany wyniku, cykl staje na prośbie w wersji roboczej z czasami, jakie dał każdy zmierzony sposób.

### Questions to settle

- 1. Do jakiego czasu pełnego pomiaru 29 map ma zejść punkt 1, mierzonego na tym komputerze z domyślną liczbą wątków?
  - Answer: do 15 minut — progu, od którego proces the-way pokazuje sprawdzenie jako długie; gdy bez zmiany wyników się nie da, cykl staje na prośbie w wersji roboczej z pomiarami.
  - Not chosen:
    - do 20 minut — łatwiej osiągnąć, ale zgłoszenie długiego sprawdzenia zostaje przy każdym stopniu, a 10 minut zapasu to kilka map
    - bez liczby, tyle, ile dadzą zmierzone sposoby — nic nie gwarantuje, że kolejne stopnie zmieszczą się w limicie
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „1: cel do 15 minut. Gdy bez zmiany wyników się nie da, cykl staje na szkicu PR-a z pomiarami, jak opisałeś.”
- 2. Jaką formą ma zawodzić spadek praktyki na „Ucisk”?
  - Answer: sprawdzenie w trybie `progression` — mapa oblewa, gdy jej najlepszy program ma regułę, której zbudowana postać nie może użyć — z nową decyzją, jednym pełnym pomiarem pokazującym, że nie odpala fałszywie na dzisiejszych mapach, i z luką domkniętą w procesie: zmiana krzywych praktyki, cen gałęzi, leczenia albo programów wzorcowych wymaga pełnego pomiaru przed scaleniem (punkty 5 i 6).
  - Not chosen:
    - test w pełnym zestawie testów, który puszcza pomiar do Lasu — matecznik na 500 ziarnach, z wpisem fundamentu czyniącym zapas wymaganiem gry — „a robi z jednej liczby jednej mapy wymaganie gry i dokłada do każdej pełnej bramki (lokalnie i w CI) pomiar rzędu kilku do kilkunastu minut, a na jednym wątku w CI grozi limitem”
    - oba naraz — suma kosztów obu dróg
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „2: b, wbrew rekomendacji. […] b łapie całą klasę błędu, czyli regułę programu wzorcowego, której zbudowana postać nie może użyć, na każdej mapie i bez kosztu testów. Lukę z b („zmiana progów albo leczenia bez pomiaru przechodzi po cichu”) domknij u źródła w procesie. W skillu pomiaru i tam, gdzie loop2 mówi, kiedy pomiar jest obowiązkowy, zmiana krzywych praktyki, cen gałęzi, leczenia albo programów wzorcowych wymaga pełnego pomiaru progression przed scaleniem. Jeśli taka reguła już stoi, wskaż ją w Context. Nowe sprawdzenie dostaje nową decyzję. Wymagany jest jeden pełny pomiar pokazujący, że nie odpala fałszywie na dzisiejszych mapach.”
  - Source of the reading „nie może użyć”: raport poprawki 1 zadania `stopnie-drabiny`, sekcja „(a)”, forma 4, z której wzięła się ta droga: „`progression` flags a map whose best program has a rule whose branch-action its built character did not buy”.
- 3. Co poza znalezieniem i nazwaniem przyczyny ma dać punkt o 100 ziarnach?
  - Answer: wyjaśnić i naprawić sposób strojenia z skilla tak, żeby stroiona mapa czytała się jak w pełnym pomiarze; sposób wybiera cykl (punkt 4).
  - Not chosen:
    - tylko wyjaśnić, w prośbie o scalenie i jednym zdaniem w skillu — szybki przebieg dalej myli, a następny, kto stroi, dostaje ostrzeżenie zamiast dobrych liczb
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „3: b, sposób wybiera cykl.”
- 4. Jak wynik pomiaru pokazuje trzeci warunek porażki mapy?
  - Answer: tabele zostają co do znaku jak dziś; pod nimi pomiar zawsze wypisuje jedną linię z wynikiem sprawdzenia — ile map sprawdzono i ile oblało, a przy porażce które — bez nazw gałęzi i umiejętności (punkt 5).
  - Not chosen:
    - trzecia kolumna tak/nie w drugiej tabeli przy każdej mapie — tabela czytana przy każdym stopniu rośnie o kolumnę, która prawie zawsze mówi „yes”
    - zdanie pod tabelami tylko przy porażce — pomiar bez porażki wygląda jak pomiar, w którym sprawdzenie nie biegło, więc plik nie niesie dowodu braku fałszywych alarmów
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „1: ani kolumna, ani zdanie tylko przy porażce. Tabele zostają co do znaku jak dziś. Pod tabelami pomiar zawsze wypisuje jedną linię z wynikiem sprawdzenia, np. ile map sprawdzono i ile obleje, a przy porażce które mapy. Dowód, że sprawdzenie biegło, jest wtedy w każdym pliku, a tabela czytana przy każdym stopniu nie rośnie o kolumnę, która prawie zawsze mówi „yes”. Nazwa i treść linii nie zdradzają gałęzi ani umiejętności.”
- 5. Co znaczy, że sposób strojenia czyta stroioną mapę jak pełny pomiar?
  - Answer: ta sama postać co w pełnym pomiarze, mniej ziaren tylko dla stroionej mapy i jej mapy otwierającej, a ich udział w granicach rozrzutu, który podaje skill (punkt 4).
  - Not chosen:
    - dokładnie ten sam udział i najlepszy program, czyli strojenie zawsze na 500 ziarnach — pewny odczyt, ale każdy wariant to pomiar zawężony na 500 ziarnach, dziś do 13,5 minuty dla późnej mapy
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „2: b. Ta sama postać co w pełnym pomiarze, mniej ziaren tylko dla stroionej mapy i jej mapy otwierającej. Kryterium punktu 4 przepisz na „ta sama postać i udział w granicach rozrzutu, który podaje skill”.”
- 6. Notatka zadania mówiła: „Czego nie ruszać: […] reguły, że stopień ma przejść sprawdzenie „da się rozwiązać” i „trudniejszy od mapy otwierającej” (decyzje D-438, D-448) — jej zmiana wymaga decyzji, a nie tego zadania.” Czy trzeci warunek z odpowiedzi 2 wchodzi mimo to do tego zadania?
  - Answer: tak — decyzja o zmianie warunków zapada w tym zadaniu, z nowym wpisem w fundamencie, a dwa dotychczasowe warunki zostają bez zmian.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „3: tak. Zdanie z notatki mówiło, że zmiana warunków wymaga decyzji. Ta decyzja zapada teraz, z nowym wpisem w fundamencie, a dwa dotychczasowe warunki zostają bez zmian. Zdanie z notatki pochodziło ze szkicu /park, nie z cytatu Mariusza.”

## Context

- Zadanie powstało z prośby o scalenie nr 201 (zadanie `stopnie-drabiny`, https://github.com/mariusznazar/loop2/pull/201): pozycja 2 i 3 (e) komentarza z uwagami doradcy dnia w imieniu Mariusza, https://github.com/mariusznazar/loop2/pull/201#issuecomment-7469168655, oraz pozycja 3 (a) tego komentarza, której poprawka 1 nie zrobiła i przeniosła tutaj.
- Rekord cyklu `stopnie-drabiny` leży w commicie `ec943c0f` pod `docs/task-cycles/stopnie-drabiny/reports/`: `executor-11-progression.md` (wzorzec), `executor-10-report.md`, sekcja „Tuning” (odczyt Martwej strefy na 100 ziarnach), `correction-1-report.md`, sekcja „(a)” (formy utrzymania zapasu na „Ucisk”, które rozważono i odrzucono), `executor-8-report.md` (skąd 11: 5 z Lasu — wyręb II i po 3 z Zbocza II i III; na ziarnach 1–100 ten sam łańcuch dał dokładnie 10).
- Wzorzec zmierzono na commicie `cd217a14`; od niego do `main` w `src/browser/sim/`, `balance/` i `tests/sim/reference-programs.mjs` zmieniły się tylko komentarze `src/browser/sim/data/maps.ts`, więc dane i kod `main` dają ten sam wynik.
- Czasy (skill `loop2-balance`, sekcja „Timing”, i raport poprawki 1): pełny pomiar 29 map na 19 wątkach 26 min 1 s, w dużej części obok innych testów; 27 map bez niczego obok 22 min 27 s; `--maps forestLair` 13 min 31 s, gdy danych było mniej; `check-map` dla 30 programów 56 s na 19 wątkach wobec 284 s na jednym wątku; bramka testów na CI 8 min 7 s.
- Limit 30 minut to decyzja WAY-255 procesu the-way, a próg 15 minut, od którego prośba pokazuje długie sprawdzenie, to WAY-421 (`.the-way/foundations/decisions.md`).
- CI biegnie na `ubuntu-24.04` z `timeout-minutes: 60` (`.github/workflows/tests.yml`); liczby wątków runnera i czasu pomiaru na nim nikt nie mierzył.
- Kod trybu: `balance/progression.mjs`. Funkcja `withOpenerOf` mierzy mapę drugi raz, postacią mapy otwierającej, wszystkimi programami, a z tego pomiaru bierze tylko najlepszy z programów, które liczą się na mapie. Funkcja `programStock` wyznacza zapas osobno dla każdego programu na każdej mapie, a `stockOnMap` daje przebiegom ręcznym ziarna 1, 2, 3… niezależnie od ziaren pomiaru. Mapy przed mapą daje `mapsBefore`.
- Niezmiennik `balance-instrument-threads`: wynik `progression` i `check-map` jest co do znaku ten sam przy każdej liczbie wątków. Niezmiennik `balance-instrument-file-writes`: plik zapisuje tylko `balance/cli.mjs`, a D-429 dopuszcza zapis tylko pod ścieżką, którą nazywa flaga.
- Reguły z punktu 6 dziś nie podaje ani skill `loop2-balance`, ani `AGENTS.md`: skill wymaga pełnego pomiaru tylko przed scaleniem nowego stopnia (sekcja „Adding a rung of the ladder and checking it”).
- Opatrunek w kieszeni na Lesie — matecznik utrzymują już testy `tests/sim/gear-state.test.mjs` (D-187) i `tests/sim/pressure.test.mjs`; niczym nie utrzymana jest tylko praktyka.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-438** — May the progression require the player's absence? Fragment: „In one measurement of the balance instrument in its mode `progression`, a map can be solved where its best reference program, played with the character built from what the maps before it gave, solves at least one of the seeds 1 to 500.”
- **D-448** — How may a map differ from the map that opens it? Fragment: „A map is harder than the map that opens it: measured with one character on both maps — the one the balance instrument's mode `progression` builds for the map that opens it, from what the maps before that one gave — the best reference program solves a smaller share of its map runs than of those of the map that opens it.”
- **D-449** — Which numbers of a map are requirements of the game? Fragment: „A number of a map is a requirement of the game only where a decision or an invariant of the foundation names it, for that map or for every map […].”
- **D-379** — What are the curves of practice, and the effects and prices of the branches, of the fifteen character skills? Fragmenty: „„Opatrywanie małych ran” at 10, 28, 60 and 110” oraz „„Ucisk”, price 1”; w uzasadnieniu, nie w treści wiążącej: „the practice of „Opatrywanie małych ran” that the maps before Las — matecznik give to the character the balance instrument measures there reaches the first threshold of the tree and no other, so one point is all that character has to spend on „Ucisk””.
- **D-429** — Do the results of the balance instrument's measurements enter the repository? „The results of the measurements of the balance instrument do not enter the repository. The instrument prints each result, or writes it to the file that a flag of its command names, and writes no file into the repository of its own accord.”
- **D-483** — How many threads do the modes `progression` and `check-map` of the balance instrument count on? Fragment: „The modes `progression` and `check-map` of the balance instrument count by default on as many threads as the smaller of two numbers: the parallelism Node.js estimates for a program on the computer less one, and the free memory at the start of the command less 4 GB kept free, divided by 300 MB a thread and rounded down […].” Zmiana domyślnej liczby wątków jest zmianą tej decyzji.

## Settlements to record

Candidates: 4 shown, 2 accepted — 2026-12-08

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Pomiar `progression` oblewa mapę, której najlepszy program wzorcowy ma w treści regułę z czynnością otwieraną przez gałąź, której postać zbudowana dla tej mapy nie kupiła — to trzeci warunek porażki mapy obok „Can be solved” i „Harder than the opener”, a pod tabelami pomiar zawsze wypisuje jedną linię z jego wynikiem. | decision | pytania 2, 4 i 6 (*Not chosen* tam) | czy taka mapa oblewa, czy pomiar tylko ostrzega, gdzie wynik stoi w pliku i czy decyzja to nowy wpis, czy zdanie D-438 |
| 2 | Zmiana krzywych praktyki albo cen gałęzi (D-379), leczenia albo programów wzorcowych wymaga przed scaleniem pełnego pomiaru `progression`, w którym każda mapa przechodzi wszystkie warunki. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md`, `AGENTS.md` | pytanie 2 | czy zmiana progów D-379 albo leczenia może wejść bez pomiaru, i gdzie agent zmieniający te pliki dowie się o pomiarze |

## Out of scope

- Limit 30 minut i próg 15 minut procesu the-way (WAY-255, WAY-421) — żyją w repozytorium the-way.
- Liczby map, ich kolejność w danych i liczby, które obie tabele pomiaru pokazują dziś.
- Warunki „Can be solved” i „Harder than the opener” (D-438, D-448) — zostają, jakie są; punkt 5 dokłada trzeci.
- Ceny i progi drzewa „Opatrywanie małych ran” (D-379).
