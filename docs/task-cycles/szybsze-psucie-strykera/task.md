---
title: "loop2: szybsze sprawdzanie testów przez celowe psucie kodu (Stryker)"
status: draft
created: 2026-12-27
updated: 2026-12-27
tags: [zadanie]
related: the project's note
---

# loop2: szybsze sprawdzanie testów przez celowe psucie kodu (Stryker)

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Narzędzie, które celowo psuje kod gry i patrzy, czy testy to zauważą (Stryker), pracuje kilkanaście minut albo dłużej, a na niektórych plikach jest przerywane po 30 minutach bez wyniku.
- Czeka na to przegląd każdego wdrożenia, które zmienia symulację gry, a pliki, na których narzędzie nie kończy, zostają bez tego sprawdzenia.
- Większość czasu idzie na pierwszy przebieg testów, zanim narzędzie zepsuje cokolwiek, a w nim najwięcej na jeden plik, `tests/sim/carried-fields.test.mjs`.

### To do

1. Pierwszy przebieg testów Strykera uruchamia pliki testów w kilku procesach naraz, w tylu, ile podaje pole `concurrency` w `stryker.config.json` (dziś 4), zamiast jednego po drugim. Zbiór plików testów, zapis tego, który test dotyka której zmiany, i kolejność testów przy każdej zepsutej wersji zostają takie jak dziś. Gdy plik testów padnie, przebieg kończy się jak dziś: błędem z nazwą testu, bez procesów pozostawionych w tle. Równoległość i zapis pokrycia trzyma własny test.
2. Test pól zapisu gry, `tests/sim/carried-fields.test.mjs`, jest podzielony na osobne pliki: jeden dla bieżącej wersji zapisu i po jednym dla każdej starszej wersji, którą dziś sprawdza (26–33). Nazwy testów, wiersze pól pomijanych i oznaczenia `invariant: saved-game-reader` zostają, a każde miejsce zapisu jest sprawdzane tak jak dziś. Bieżąca wersja zostaje w `tests/sim/carried-fields.test.mjs`.
3. `guidelines/testing.md`, sekcja „Mutation testing”, opisuje nowy pierwszy przebieg zamiast zdania „Najpierw narzędzie puszcza wszystkie swoje pliki testów jeden po drugim”, a miejsca, które wskazują `tests/sim/carried-fields.test.mjs` (`guidelines/testing.md`, „Trust boundaries”; `guidelines/coding-saved-game.md`), mówią o podzielonych plikach i o tym, że nowa starsza wersja zapisu dostaje swój plik.
4. Limit czasu jednej zepsutej wersji, ustawiony w `stryker.config.json`, nie jest krótszy niż przed zmianą, mimo że narzut doliczany przez Strykera spada przy kilku procesach do 0.
5. Test pilnuje, że każda starsza wersja zapisu od 26 do poprzedniej przed `SAVED_GAME_VERSION` (`src/browser/sim/saved-game.ts`) ma swój plik testu pól. Wersje bierze z tej stałej, bez nowej ręcznej listy, a przy braku pliku podaje numer wersji.

### Acceptance criteria

- Na tym samym kodzie symulacji Stryker ze starymi testami i konfiguracją oraz z nowymi daje ten sam wynik dla każdej zepsutej wersji. Zakres obejmuje kod, który trzyma test pól (całe funkcje z `src/browser/sim/carried-save.ts`), i `src/browser/sim/program-check.ts:138-178`.
- Test pól zapisu nadal nie przechodzi, gdy starsza wersja zapisu gubi pole, które ma przenieść, i gdy pole wymienione jako pomijane zmienia wynik; obie porażki widziano raz na celowo zepsutym kodzie.
- Prośba o scalenie podaje czas pierwszego przebiegu przed zmianą i po niej, w 4 procesach, zmierzony, nie szacowany, przy podobnym obciążeniu komputera.

### Questions to settle

- Czy test starszej wersji zapisu ma dalej wycinać także te miejsca, z których wyniku nie korzysta?
  - Answer: tak, test sprawdza dalej wszystkie miejsca.
  - Not chosen:
    - pominąć te miejsca — pierwszy przebieg krótszy o ok. minutę (szacunek), ale test przestaje zauważać, że przenoszenie zapisu wywraca się na pominiętym miejscu
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-27; Mariusz nie potwierdził osobno: „1 a: test sprawdza dalej wszystkie miejsca.”
- Czy limit czasu jednej zepsutej wersji ma zostać nie krótszy niż dziś?
  - Answer: tak, nie krótszy niż dziś.
  - Not chosen:
    - zostawić krótszy limit — szybciej przy zapętlonych wersjach, z ryzykiem fałszywego „przekroczenia czasu”, które liczy się jak wykrycie
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-27; Mariusz nie potwierdził osobno: „2 a: limit czasu nie krótszy niż dziś.”
- Czy osobny test ma pilnować, że każda starsza wersja zapisu ma swój plik testu pól?
  - Answer: tak, mały test, który porównuje wersje z tym, co już zna kod, bez nowej ręcznej listy.
  - Not chosen:
    - zostawić opis w wytycznych i przegląd — agent może zapomnieć o pliku przy nowej wersji, a brak nie daje żadnego objawu
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-27; Mariusz nie potwierdził osobno: „3 b: tak, mały test pilnuje, że każda starsza wersja zapisu ma swój plik.”

## Context

- Piec (gałąź `task/piec-rzemieslnika`) i programy obozowe (sesja loop2-programy-obozowe) podnoszą wersję zapisu i ruszają testy pól. Lista wersji 26–33 jest stanem na 2026-12-27; cykl bierze ją z `main` w chwili startu. Kto scala się drugi, bierze `main` i dodaje plik dla brakującej wersji.
- Kod przenosi zapisy od wersji 24 (`FIRST_CARRIED_VERSION` w `src/browser/sim/carried-save.ts`), a test pól obejmuje dziś wersje od 26.
- Ostatni pełny przebieg, zakres w `src/browser/sim/loop.ts`, 99 zepsutych wersji: całość 23 min 23 s, z tego pierwszy przebieg testów 18 min 0 s. Uruchomił 209 plików testów, a zmienianego kodu dotykało 12 z nich.
- CI, prośba o scalenie 279, przebieg https://github.com/mariusznazar/loop2/actions/runs/52164401409: testy w `carried-fields.test.mjs` trwają razem 334 s, a cała część (3), w której są, 8 min 52 s.
- `carried-fields.test.mjs` dla każdej z 8 starszych wersji od nowa wycina każde z ok. 11 400 miejsc pełnych zapisów, a wynik czyta tylko dla pól, których nie rozstrzygnął własny zapis tej wersji. Po pominięciu reszty zostaje ok. 6 600 miejsc. Na dzisiejszym kodzie werdykt testu się nie zmienia, ale test przestaje zauważać wywrócenie się przenoszenia na pominiętym miejscu.
- Próba na kopii repo, zakres `src/browser/sim/program-check.ts:138-178`, 32 zepsute wersje, pierwszy przebieg w 8 procesach, test pól podzielony i z pominięciem tych miejsc: pierwszy przebieg 5 min 17 s, całość 10 min 34 s, żadnego przekroczenia czasu. Suma czasów plików w tym przebiegu to 1138 s.
- Sam podział na 8 procesów, bez dzielenia testu pól, nie pomógł: ten jeden plik liczył dalej, gdy reszta była skończona, i próbę przerwano po 17 minutach.
- Przebieg w 4 procesach nie był mierzony. Z sumy czasów wychodzi co najmniej ok. 5 minut na obciążonym komputerze, a bez pominięcia miejsc ok. 6 minut.
- Kolejność „najszybsze testy najpierw” zmienia wynik: w próbie 13 z 32 wersji przeszło z „wykryta” na „błąd uruchomienia”, bo pierwszy trafiał się plik, który wywraca się przy wczytaniu.
- Po tej zmianie najdłuższe są dwa testy, które wpisują złe wartości w każde miejsce zapisu: w `tests/sim/carried-save.test.mjs` (132 s na CI) i w `tests/sim/saved-game.test.mjs` (77 s na CI).
- Stryker 10.0.0 nie ma ustawienia, które dzieli pierwszy przebieg. W próbie zrobił to mały dodatek w repo, który bierze klasę `TapTestRunner` z `@stryker-mutator/tap-runner` i zmienia tylko jej pierwszy przebieg.
- Przy przebiegu w kilku procesach narzut, który Stryker dolicza do limitu czasu jednej zepsutej wersji, spada do 0 (w przebiegu jeden po drugim było 88 s), więc limit jest krótszy.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-94: „The configuration takes in every `tests/sim/*.test.mjs` file except `rules.test.mjs` with one pattern and gives the initial test run of the tool a limit of 60 minutes.” Zostaje. Zadanie dopisuje, że pierwszy przebieg idzie w kilku procesach, a z uzasadnienia poprawia to, co przestaje być prawdą.
- D-206: „A saved game state of an older version, from 24 up, is carried into the game in parts, for every player”. Zostaje; test pól sprawdza to samo co dziś.
- D-73: „Loop2 adopts the testing-guideline template of its pinned the-way in full”. Zostaje; podział testu nie osłabia żadnego sprawdzenia.
- D-950: „GitHub Actions runs the one command of tests on a pull request (D-413) on several standard machines at the same time, at most 4 for one request”. Zostaje; nowe pliki testów same trafiają do części.

## Settlements to record

Candidates: 3 shown, 3 accepted — 2026-12-27

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Pierwszy przebieg testów Strykera idzie w tylu procesach, ile podaje `concurrency`, a kolejność testów przy zepsutej wersji zostaje bez zmian. | sentence of D-94 | doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-27; Mariusz nie potwierdził osobno: „Wpis do D-94: tak, w całości.” Nie wybrano: najszybsze testy najpierw — w próbie 13 z 32 wyników zmieniło się z „wykryta” na „błąd uruchomienia” | czy późniejsza zmiana może wrócić do jednego procesu albo przestawić kolejność testów |
| 2 | Limit czasu jednej zepsutej wersji nie jest krótszy, niż był przy pierwszym przebiegu jeden po drugim. | data or code: `stryker.config.json` | odpowiedź na drugie pytanie z „Questions to settle” | czy zostawić domyślny, krótszy limit |
| 3 | Każda starsza wersja zapisu od 26 ma swój plik testu pól, a pilnuje tego test. | guidelines: coding (`guidelines/coding-saved-game.md`) | odpowiedź na trzecie pytanie z „Questions to settle” | czy wystarczy opis bez testu |

## Out of scope

- Zmiana zakresu kodu, który recenzent daje narzędziu, i zbioru testów, które ono uruchamia.
- Większa liczba procesów w `concurrency`.
- Testy pól dla wersji zapisu 24 i 25, których test pól nie obejmuje dziś.
