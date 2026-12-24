---
title: "loop2: krótszy pomiar trudności map, który nie rośnie z kwadratem liczby map"
status: draft
created: 2026-12-24
updated: 2026-12-24
tags: [zadanie]
related: "the project's note"
---

# loop2: krótszy pomiar trudności map

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Pełny pomiar trudności map (tryb `progression` przyrządu balansu) rozgrywa każdą z 29 map każdym z 45 programów wzorcowych po 500 razy i trwał 55 min 44 s przy 4 wątkach, obok innych sesji.
- Czeka na niego każda zmiana liczb gry, więc zadania Mariusza wchodzą później, a sesje stoją w kolejce do komputera.
- Nowe mapy przynoszą nowe programy, więc praca rośnie w dwie strony naraz: przy 10 razy większej liczbie map i programów byłoby jej około 100 razy więcej.

### To do

1. Tryb `progression` bez dodatkowej flagi robi pomiar szybki. Na każdej mapie program przestaje grać, gdy nie może już dorównać najlepszemu, nawet gdyby wygrał wszystkie pozostałe ziarna; programy pisane dla późniejszej mapy nie grają na niej wcale. Program, który może jeszcze dorównać, gra dalej, a remis rozstrzyga dzisiejsza stała zasada: mniejsza mediana minut, potem wcześniejsze miejsce na liście programów. Najlepszy program ma policzone wszystkie ziarna 1–500. Mapa, której nikt nie przechodzi, liczy się w całości.
2. Pierwszy gra na mapie program, który najpewniej jest najlepszy: najlepszy z ostatniego zapisu tej mapy, bez zapisu program pisany dla niej, a gdy takiego nie ma, najlepszy program mapy, która ją otwiera. Kolejność zmienia tylko czas, nigdy wynik.
3. Pierwsza tabela szybkiego pomiaru ma jeden wiersz na mapę, z najlepszym programem. Przy porównaniu ściany z jej rzeczą i bez niej (`--thing-program`) oba wiersze porównania są policzone na wszystkich ziarnach. Druga tabela, zdanie o zapasach i linia o regułach najlepszego programu (D-488) zostają takie jak w pełnym pomiarze.
4. Osobna flaga robi pomiar pełny: każdy program na każdej mapie do końca, z tabelami jak dziś. Nie bierze zapisanych wyników ani żadnych nie wpisuje; podany razem z flagą katalogu zapisów kończy się komunikatem, przed liczeniem.
5. Druga flaga podaje katalog zapisanych wyników, wspólny dla wszystkich worktree. Szybki pomiar bierze z niego wynik tylko wtedy, gdy zgadza się odcisk wszystkiego, z czego ten wynik powstał: kodu gry, który ładuje wyprawa, kodu przyrządu, danych gry po nałożeniu nakładek, programu, ziaren i postaci startowej (umiejętności, gałęzie, wyposażenie, zapas). Dane każdej mapy i każdy program wchodzą do odcisku osobno, więc zmiana jednej mapy albo jednego programu nie unieważnia zapisów, które z nich nie korzystają; pozostałe dane gry wchodzą do każdego odcisku. Zapisywane są wszystkie trzy części pomiaru: główna tabela, porównanie z mapą otwierającą i zapasy. Czego odcisk nie umie objąć, to liczy się od nowa. Bez tej flagi przyrząd niczego nie zapisuje i niczego nie bierze. Uszkodzony albo niepełny zapis liczy się jak brak zapisu. Ile wyników wzięto z zapisu, a ile policzono, przyrząd mówi jedną linią na standardowym wyjściu błędów, żeby wynik został taki sam.
6. Pełny pomiar podaje pod tabelami dwa osobne odciski: gry z programami, ziarnami i nakładkami oraz kodu przyrządu. Po nich agent sprawdza, czy zapisany plik pełnego pomiaru dotyczy tej samej gry i tego samego przyrządu co jego baza.
7. Skill `loop2-balance` w obu kopiach (`.claude/skills/` i `.agents/skills/`), `AGENTS.md` w katalogu głównym i `guidelines/coding-simulation-module.md` podają nowe zasady:
   - przed scaleniem zmiany z listy w sekcji „Changes that need a full measurement before the merge” i nowego stopnia drabiny wystarcza pomiar szybki, także z zapisami, w którym każda mapa przechodzi wszystkie warunki;
   - pełny pomiar uruchamia doradca dnia w nocy, gdy od ostatniego pełnego weszło co najmniej jedno scalenie wymagające pomiaru;
   - gdy doradca dnia nie działa, pełny pomiar robi najpóźniej sesja zamykająca projekt: projektu nie zamyka się bez pełnego pomiaru na stanie, który się zamyka;
   - przy każdym pełnym pomiarze najpierw idzie szybki z zapisami na tym samym commicie, a agent porównuje oba; rozjazd albo oblana mapa staje się nowym zadaniem, a po rozjeździe katalog zapisów kasuje się przed następnym pomiarem;
   - przebudowa symulacji, która ma nie zmieniać gry, dalej wymaga przed scaleniem identycznych pełnych pomiarów przed i po; za „przed” może służyć ostatni pełny pomiar, gdy zgadzają się oba jego odciski;
   - gdzie leży wspólny katalog zapisów i plików pełnego pomiaru.
8. Sekcja „Timing” skilla w obu kopiach podaje czas zegara i procesora pomiaru szybkiego bez zapisów, szybkiego z kompletem zapisów i pełnego, z warunkami, w jakich je zmierzono.
9. Jako ostatni, osobny kawałek, który można odłożyć bez cofania reszty: zbieranie zapasów przerywa wyprawy na mapie, gdy ta potrzebuje już więcej wypraw niż najlepsza dotąd mapa, która skompletowała całą listę. Każdy zapas zostaje taki sam jak dziś.

### Acceptance criteria

- Na jednym commicie pomiar szybki bez zapisów, szybki z zapisami i pełny dają co do znaku tę samą drugą tabelę, zdanie o zapasach i linię o regułach, a wiersz najlepszego programu każdej mapy jest ten sam co w pełnym.
- Pełny pomiar po zmianie daje tabele identyczne co do znaku z pomiarem przyrządu sprzed zmiany na tych samych danych.
- Szybki pomiar wszystkich map bez zapisów zużywa najwyżej 60% czasu procesora przyrządu sprzed zmiany; oba mierzone jeden po drugim, w tych samych warunkach i przy tej samej liczbie wątków, bez kawałka z punktu 9. Gdy się to nie uda, cykl staje na prośbie w wersji roboczej z oboma czasami.
- Testy na mapach z nakładki pokazują, że zmiana jednej liczby w danych mapy, w programie i w postaci startowej unieważnia właśnie zapisy, które z niej korzystają, razem z mapami po niej, których postać się przez to zmieniła, a pozostałe zapisy zostają w użyciu. Osobny test pokazuje, że zmiana kodu gry ładowanego przez wyprawę unieważnia wszystkie.

### Questions to settle

- 1. Jak odsiewać słabe programy?
  - Answer: program odpada dopiero, gdy nie może już dogonić najlepszego, nawet gdyby wygrał wszystkie pozostałe wyprawy; pierwszy gra program, który najpewniej jest najlepszy, a remis rozstrzyga stała zasada.
  - Not chosen:
    - próba 50 wypraw, potem pełne 500 dla 5 najlepszych — zostaje 37% wypraw głównej tabeli zamiast 21%, a w ok. 10% symulowanych pomiarów na którejś mapie wypada najlepszy program, z wynikiem niższym nawet o 9 punktów procentowych, i błąd przechodzi na następne mapy przez praktykę i zapasy
    - próba 50 wypraw, potem pełne 500 dla 3 najlepszych — zostaje 25% wypraw, a pomyłka na którejś mapie zdarza się w ok. połowie pomiarów
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „1 a”; „1 a jest lepsze od 50 prób z notatki, bo nigdy nie zmienia wyniku”; „Jako pierwszy niech gra program, który najpewniej jest najlepszy (np. najlepszy z ostatniego zapisu, inaczej ten pisany dla mapy). Reszta odpada wtedy szybciej. Kolejność nie może zmienić wyniku, więc remis musi rozstrzygać stała zasada.”
- 2. Co wynik szybkiego pomiaru pokazuje o programach, które odpadły?
  - Answer: nic — pierwsza tabela ma jeden wiersz na mapę, najlepszy program, a przy porównaniu z rzeczą także jego dwa wiersze.
  - Not chosen:
    - wszystkie wiersze, przy odpadniętych wynik częściowy — to, ile wypraw policzono, zależy od liczby wątków, więc trzeba by zmienić niezmiennik `balance-instrument-threads`
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „2 a”
- 3. Kiedy zapisany wynik mapy wolno wziąć zamiast liczenia?
  - Answer: gdy zgadza się odcisk wszystkiego, z czego wyprawa korzysta: kodu gry ładowanego przez wyprawę, kodu przyrządu, danych, programu i postaci startowej; zapisy leżą w jednym katalogu podanym flagą; czego odcisk nie obejmuje, liczy się od nowa.
  - Not chosen:
    - dodatkowe śledzenie, które funkcje gry wykonała każda mapa, żeby zmiana kodu unieważniała tylko część map — zysku nikt nie zmierzył, a błąd w śledzeniu po cichu poda stary wynik
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „3 a”; „Zmiana, której odcisk nie umie objąć, ma liczyć od nowa, nigdy brać zapisu. Test: zmiana jednej liczby w danych mapy, programu i postaci unieważnia właśnie to, co z niej korzysta, razem z mapami po niej.”
- 4. Kiedy idzie pełny pomiar i kto go robi?
  - Answer: przed scaleniem zawsze szybki; pełny w nocy, uruchamiany przez doradcę dnia, gdy od ostatniego weszło co najmniej jedno scalenie wymagające pomiaru, oraz przed zamknięciem projektu, które bez niego nie przechodzi; rozjazd z szybkim albo oblana mapa staje się nowym zadaniem; przebudowa bez zmiany gry dalej wymaga pełnego porównania przed i po.
  - Not chosen:
    - pełny raz na 10 scaleń — mniej pracy, ale ktoś musi liczyć, a winnego szuka się wśród 10 zmian
    - jak wybrane, ale bez wyjątku dla przebudów — najkrócej, ale taka przebudowa może zmienić grę niezauważenie, bo słabe programy przechodzą przez kod, którego najlepsze nie używają
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „4 a”; „Napisz wprost, kto i kiedy puszcza pełny pomiar, gdy doradca dnia nie działa: ostatecznie zamknięcie projektu, które bez niego nie przechodzi.”
- 5. Czy to zadanie skraca też wyprawy, które zbierają zapasy?
  - Answer: tak, ale tylko tam, gdzie wynik się nie zmieni, jako osobny kawałek na końcu, który można odłożyć bez cofania reszty; cel zadania to najwyżej 60% dzisiejszego czasu procesora i ten sam wynik.
  - Not chosen:
    - osobne zadanie, gdy map przybędzie — to zadanie jest mniejsze, ale wyprawy po zapasy rosną z kwadratem liczby map i przy 290 mapach jest ich ok. 4,2 mln, więcej niż w całym dzisiejszym pomiarze
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „5 a”; „Zrób tak, ale jako osobny kawałek na końcu, który można odłożyć bez cofania reszty.”; „Cel: przyjmuję „najwyżej 60% dzisiejszego czasu procesora, ten sam wynik”.”

- 6. Czy pełny pomiar może dostać katalog zapisów i coś do niego wpisać?
  - Answer: nie — pełny pomiar ani nie bierze zapisów, ani niczego nie wpisuje, a podanie obu flag naraz kończy się komunikatem.
  - Not chosen:
    - nie bierze, ale wpisuje — błędny zapis sam się naprawia, ale znika też ślad, co było źle
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „6 a”
- 7. Co musi się zgadzać, żeby zapisany pełny pomiar mógł służyć za „przed” przy przebudowie kodu?
  - Answer: gra z programami, ziarnami i nakładkami oraz kod przyrządu; pod tabelami stoją dwa osobne odciski.
  - Not chosen:
    - tylko gra z programami, ziarnami i nakładkami — rzadziej liczy się od nowa, ale różnicę po zmianie przyrządu można wziąć za skutek przebudowy
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „7 a”

## Context

- Mariusz, 24.12.2026: „te pomiary map chyba są za długie i trzeba by pomyśleć jak je skrócić / bo jeśli to tyle trwa teraz to strach pomyśleć co będzie jak dojdziemy do setek”. O trzech punktach (odsianie programów, liczenie tylko map ruszonych zmianą, rzadszy pełny pomiar): „1 i 2 na pewno, chociaż i 3 punkt wydaje się wart wdrożenia - wydaje mi się, że jak zrobimy teraz to tylko zyskamy long term / tylko może development dopiero po resecie komputera”.
- Start: po restarcie komputera, przed mapami rzemieślnika. https://github.com/mariusznazar/loop2/pull/254 jest już w `main` (c15ceb31). Moduł `balance/best-share.mjs` z tej prośby odsiewa już programy w porównaniu z mapą otwierającą i jest punktem wyjścia dla punktu 1; daje jednak tylko najlepszy udział i odrzuca program, który może już tylko zremisować. Tu potrzebny jest też najlepszy program, jego mediana minut i praktyka, a remisujący gra dalej.
- Własny program (`REFERENCE_PROGRAM_MAPS` w `tests/sim/reference-programs.mjs`) ma 13 z 29 map.
- Dane map leżą w plikach, które ładuje wyprawa (`src/browser/sim/data/maps.ts`), więc odcisk kodu nie może objąć ich jako zwykłych plików kodu: każda zmiana mapy unieważniałaby wtedy wszystko.
- Szacunek czasu na zegarze, liczony z liczby wypraw, przy programach rosnących proporcjonalnie do map. „Obok sesji” to tempo pomiaru z 24.12 (4 wątki, ok. 280 wypraw na sekundę), „sam” to tempo starszego pomiaru na wolnym komputerze (19 wątków, ok. 2700 na sekundę). Nikt tych czasów nie zmierzył, a mapy mogą się z czasem wydłużyć:

  | Map i programów | Dzisiejszy sposób | Szybki, bez zapisów | Szybki z zapisami, dochodzi jedna mapa na końcu |
  |---|---|---|---|
  | 29 i 45 | 56 min obok sesji, 6 min sam | 25 min, 2,5 min | ok. 1 min, kilka sekund |
  | 100 i 155 | 11 h, 1 h 10 min | 5 h, 30 min | 4 min, pół minuty |
  | 290 i 450 | 93 h, 9,5 h | 42 h, 4 h 15 min | 12 min, ok. 1 min |

- Zmiana kodu gry, który ładuje wyprawa, unieważnia wszystkie zapisy, więc wtedy obowiązuje kolumna „bez zapisów”. Z 63 scaleń od 1.12.2026 nie ruszały takiego kodu ani danych 34, same dane zmieniały 4, kod 25.
- Wyprawa ładuje 49 z 99 plików symulacji (`src/browser/sim/`), licząc import po imporcie od plików, których używa przyrząd; zmian w samych komentarzach nie liczono.
- Skąd 21%, 37% i 25%: symulacja na wyniku z 24.12.2026 (`<main checkout>/.runs/pomiary/progression-po.txt`), 40 losowań kolejności ziaren na mapę; plik podaje tylko liczbę przejść, więc które ziarna przeszły, losowano, a programy o identycznym wierszu brano za jeden. Programy pisane dla późniejszej mapy to 155 500 z 652 500 wypraw głównej tabeli.
- Zysk zależy od mapy: Pustkowie zostaje z ok. 1,2 tys. wypraw, a Martwa strefa III z ok. 20 tys. z 22,5 tys., bo jej najlepszy program przechodzi 12,6%.
- Cały szybki pomiar ma według tego zużyć ok. 45% dzisiejszego czasu procesora: główna tabela ok. 139 tys. wypraw, porównanie z mapą otwierającą ok. 236 tys. (wyliczone z czasu procesora), zapasy ok. 41 tys. bez dokarmianych. Zegar może spaść mniej: w PR 254 procesor spadł o 22%, a zegar nie.
- W 19 z 28 map najlepszy udział z postacią mapy otwierającej równa się zwykłemu najlepszemu udziałowi. Być może te same wyprawy liczą się dwa razy; nie sprawdzono, czy postać startowa jest tam identyczna.
- Zapasy, zmierzone dla trzech map: na każdej wcześniejszej mapie idzie pełne 100 wypraw po ok. 10 ms, także gdy inna mapa kompletuje listę po kilku. Jedna lista, której nie kompletuje żadna mapa, wymusza dziś 100 wypraw dla wszystkich; ile takich list jest, nie wiadomo, więc nie wiadomo też, ile da punkt 9.
- Kod: `balance/progression.mjs` (`measureFrom`, `bestOf`, `withOpenerOf`, `comparisonOf`), `balance/stock.mjs` (`stockAttempts`), `balance/threads.mjs`, `balance/cli.mjs`.
- Pliki `dist/browser/sim`, które ładuje przyrząd, powstają przy każdym `npm run balance`.

## Questions carried to cycle

- Nazwy obu flag i podział zapisu: na mapę, na program na mapie czy na wyprawę z postacią startową.
- Czy zmiana samych komentarzy w kodzie ma unieważniać zapisy; bezpieczne jest jedno i drugie.
- Czy porównanie z mapą otwierającą może wziąć wynik głównej tabeli, gdy postać startowa jest identyczna.

## Human actions

none

## Decisions in play

- **D-438** — „In one measurement of the balance instrument in its mode `progression`, a map can be solved where its best reference program, played with the character built from what the maps before it gave, solves at least one of the seeds 1 to 500. A map's best reference program is the one that solves the largest share of the map runs measured among the reference programs written for that map or for a map that stands before it in the order of the rows of the game maps' data […]” Zostaje bez zmian: odsianie nigdy nie zmienia najlepszego programu ani jego udziału.
- **D-448** — „A map is harder than the map that opens it: measured with one character on both maps […] the best reference program solves a smaller share of its map runs than of those of the map that opens it.” Bez zmian.
- **D-468** — „The row without the thing is the best of the reference programs measured other than the program with the thing and the programs the caller names as holding the thing too, which stay among the programs of the check and of the measurement of every candidate.” Bez zmian; oba wiersze liczone na wszystkich ziarnach.
- **D-477** — „for each candidate, runs of its map by its best reference program from an empty chest until the chest holds the list or the bound of stock runs is reached, the stock being the attempt that holds the whole list with the fewest runs, the earliest on a tie.” Punkt 9 przerywa próby, które nie mogą już wygrać; wybrany zapas jest ten sam, a zdanie dostaje dopisek o tym przerwaniu.
- **D-483** — „The modes `progression` and `check-map` of the balance instrument count by default on as many threads as the smaller of two numbers […]”. Bez zmian.
- **D-488** — „Under the two tables of the measurement the mode always prints one line with the result of this check: how many maps it checked and how many failed, and, where any failed, their names.” Bez zmian, także w szybkim pomiarze.
- **D-429** — „The instrument prints each result, or writes it to the file that a flag of its command names, and writes no file into the repository of its own accord.” Bez zmian: katalog zapisów podaje flaga.
- Niezmienniki `balance-instrument-threads`, `balance-instrument-file-writes` (pliki zapisuje tylko `balance/cli.mjs`), `balance-instrument-repeatability` (bez zegara i losowości spoza ziarna) i `instrument-game-agreement`: bez zmian.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-24

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Szybki pomiar `progression` przestaje liczyć program dopiero, gdy nie może on już dorównać najlepszemu, więc najlepszy program, jego udział i oceny map są takie same jak w pełnym, a pierwsza tabela pokazuje tylko najlepszy program każdej mapy; pełny pomiar liczy wszystko, nie bierze zapisów i niczego do nich nie wpisuje. | decision | pytania 1, 2 i 6 | próbę 50 ziaren z kilkoma finalistami albo wiersze z wynikiem częściowym |
| 2 | Zapisany wynik wolno wziąć tylko przy zgodnym odcisku kodu gry ładowanego przez wyprawę, kodu przyrządu, danych, programu, ziaren i postaci startowej; czego odcisk nie obejmuje, liczy się od nowa. | decision | pytanie 3 | ważność zapisu według deklaracji autora, daty albo commita |
| 3 | Przed scaleniem wystarcza szybki pomiar; pełny uruchamia w nocy doradca dnia, gdy od ostatniego weszło scalenie wymagające pomiaru, a projektu nie zamyka się bez pełnego pomiaru; przebudowa bez zmiany gry dalej wymaga identycznych pełnych pomiarów przed i po, a za „przed” może służyć zapisany pełny pomiar o tym samym odcisku gry i przyrządu. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md`, `AGENTS.md`, `guidelines/coding-simulation-module.md` | pytania 4 i 7 | kto i kiedy robi pełny pomiar i czy przebudowie wystarcza szybki |
| 4 | Zbieranie zapasów przerywa próbę na mapie, która potrzebuje już więcej wypraw niż najlepsza kompletna; wybrany zapas się nie zmienia. | sentence of D-477 | pytanie 5 | czy skrócenie prób łamie D-477 |

Numery nowych decyzji: od D-980.

## Out of scope

- Ograniczenie, które programy w ogóle są kandydatami na daną mapę — następny krok, gdy map będą setki: także po tym zadaniu pomiar 290 map bez zapisów trwałby według szacunku ok. 4 godzin na wolnym komputerze i ok. 42 obok innych sesji. Wymaga zmiany D-438, bo dziś liczy się każdy program pisany dla danej mapy albo wcześniejszej.
- Tryb `check-map` i pozostałe tryby przyrządu.
- Liczby map, programy wzorcowe i warunki, które mapa ma spełnić.
- Zmiana skilla `doradca-dnia`, który ma uruchamiać pełny pomiar w nocy: leży poza repozytorium, w prywatnych plikach autora. Doradca dnia przekaże to Mariuszowi sam.
