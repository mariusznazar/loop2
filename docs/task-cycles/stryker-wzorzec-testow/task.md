---
title: "loop2: Stryker sam znajduje nowe pliki testów — wzorzec zamiast ręcznej listy"
status: draft
created: 2026-12-26T16:26
updated: 2026-12-26
tags: [zadanie]
related: "the note of the project in the author's backlog"
---

## Po co to

- **Jak jest dziś:** gra ma narzędzie, które celowo psuje jej kod i sprawdza, czy testy to zauważą. Pliki testów trzeba mu wymieniać na ręcznej liście. Agenci dodają nowe testy i zapominają o liście, a dowiadują się o tym na samym końcu pracy.
- **Kto to odczuwa:** agenci, którzy robią dodatkową poprawkę i czekają na kolejne sprawdzenie; Mariusz, bo zmiana później trafia do scalenia.
- **Co jeśli nic:** gra jest bezpieczna, bo osobny test wykrywa brak na liście. Ta sama zbędna poprawka będzie jednak wracać przy zmianach, które dokładają testy zasad gry.

# loop2: Stryker sam znajduje nowe pliki testów — wzorzec zamiast ręcznej listy

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Stryker, narzędzie, które celowo psuje kod gry i sprawdza, czy testy to zauważą, bierze pliki testów z ręcznej listy w `stryker.config.json`. Agent, który dodaje plik testu w `tests/sim/`, zapomina o liście, a brak wychodzi dopiero pod koniec cyklu i kosztuje dodatkową poprawkę i sprawdzenie.

### To do

1. W `stryker.config.json` pole `tap.testFiles` ma zamiast listy plików jeden wzorzec: `tests/sim/!(rules).test.mjs`. Reszta pliku zostaje bez zmian.
2. Test `tests/quality/test_mutation_test_selection.py` sprawdza, że `tap.testFiles` to dokładnie ten jeden wzorzec. Nie porównuje już listy z katalogiem. Nazwa przypadku, komentarz i opis na górze pliku mówią o wzorcu, a wiersz `invariant: mutation-test-selection` zostaje.
3. Zmienić niezmiennik `mutation-test-selection` i decyzję D-94 tak, jak podaje *Decisions in play*.
4. W `guidelines/testing.md` zmienić dwa zdania, które mówią o liście: „`stryker.config.json` ogranicza domyślny zakres do `simulation` i wymienia pliki `tests/sim/*.test.mjs`…” (około wiersza 325) oraz „Lista plików symulacji dla narzędzia mutacyjnego ma osobną kontrolę…” (około wiersza 452). Mają mówić, że wzorzec obejmuje te pliki, więc nowego pliku testu nigdzie się nie dopisuje.
5. Po zmianie uruchomić raz Strykera z opcją `--dryRunOnly` na jednym małym zakresie, np. `src/browser/sim/hex.ts:10-30`. Liczba w wierszu „Ran … tests” równa się liczbie plików `tests/sim/*.test.mjs` bez `rules.test.mjs`. Opis prośby o scalenie podaje obie liczby i mówi, że jest to jeden przebieg zamiast dwóch ze sprawy AIR-933, z powodem z *Questions to settle*.

### Questions to settle

- Czym zastąpić ręczną listę plików testów?
  - Answer: jednym wzorcem `tests/sim/!(rules).test.mjs`; test pilnuje, że w ustawieniu stoi dokładnie ten wzorzec.
  - Not chosen:
    - zdanie w `guidelines/testing.md` „dopisz nowy plik testu do listy” — dalej liczy na pamięć agenta, a braki wychodzą późno mimo testu, który listy pilnuje
    - test w Pythonie, który rozwija wzorzec i porównuje wynik z katalogiem — `glob` Pythona nie rozumie zapisu `!(…)`
  - Source: sprawa AIR-933 z przeglądu ai-review, przyjęta przez Mariusza 2026-12-26 w tym kształcie
- Jak cykl sprawdza, że sam Stryker bierze wzorcem wszystkie pliki?
  - Answer: jednym przebiegiem po zmianie, z opcją `--dryRunOnly`, która puszcza same testy i niczego nie psuje. To świadome odejście od sprawy AIR-933, która mówiła: „Stryker na jednym małym zakresie uruchamia tyle samo testów przed zmianą i po niej”. Dzisiejszy test już gwarantuje, że lista jest pełna, więc liczba „przed” jest znana bez przebiegu.
  - Not chosen:
    - dwa przebiegi, przed zmianą i po niej — ok. 26 minut albo więcej, dowód ten sam; cofnięcie: żadne
    - bez Strykera, samo sprawdzenie jego funkcją szukania plików — sekundy, ale wypada przyjęte sprawdzenie w samym Strykerze; cofnięcie: żadne
  - Source: 2026-12-26, „doradca dnia” za Mariusza (SendMessage), odpowiedź niepotwierdzona przez Mariusza: „1 a”
- Czy zapisać w fundamencie fakt, że Stryker rozwija wpisy `tap.testFiles` jako wzorce plików?
  - Answer: tak, jednym wpisem w `foundations/environment_facts.md`, wskazanym w polu *Rests on* niezmiennika.
  - Not chosen:
    - nie zapisywać — nic do utrzymania, ale gdy nowa wersja przestanie rozumieć wzorzec, test dalej przejdzie, bo sprawdza tylko jego zapis, i nic nie wskaże przyczyny
  - Source: 2026-12-26, „doradca dnia” za Mariusza (SendMessage), odpowiedź niepotwierdzona przez Mariusza: „2 a”

## Context

- Cykl rusza dopiero po scaleniu zadania o wydobyciu (gałąź `task/wydobycie-rzemieslnika`) i zaczyna od `main` z tym scaleniem.
- Miejsca, które wydobycie zmienia: lista w `stryker.config.json` (na commicie 68a33efc doszło 9 plików, razem 202 zamiast 193, i może dojść więcej), pliki w `tests/sim/` oraz numery wierszy w `foundations/decisions.md`. Treści D-94 i niezmiennika, testu z punktu 2 ani `guidelines/testing.md` do tego commita nie zmienia. Cała lista znika, więc liczby plików nie trzeba nigdzie przenosić.
- Sprawdzone 2026-12-26 funkcją `findTestyLookingFiles` z wtyczki `@stryker-mutator/tap-runner` 10.0.0, tą samą, której Stryker używa do szukania plików: wzorzec daje dokładnie pliki z listy i z katalogu, 193 na `main` 51590dde i 202 na 68a33efc. Samego Strykera nie uruchamiano.
- Wtyczka liczy jeden plik testów jako jeden test, więc liczba w wierszu Strykera „Initial test run succeeded. Ran … tests” to liczba plików.
- Pierwszy krok Strykera puszcza wszystkie te pliki po kolei nawet dla najmniejszego zakresu. Według D-94 trwało to 13 minut.
- Znany koszt, przyjęty razem ze sprawą: roboczy plik `*.test.mjs` zostawiony w `tests/sim/` też wejdzie do przebiegu.
- Plik `tests/sim/rules.test.mjs` zostaje poza przebiegiem, bo sprawdza tekst źródeł, który Stryker przerabia.
- Cykle, w których brak na liście wyszedł na końcu (`docs/task-cycles/<zadanie>/cycle.md` na podanym commicie): `mechanizm-zamowien` (f6e84b8), `tury-walki-z-gory` (8e93ebd4), `edycja-reguly` (41545c7a), `wiedza` (da27cf37), `zaklinanie` (8626bf7), `podpowiedzi-bledow-programu` (5b8e7b5).
- Cały opis przyjął 2026-12-26 „doradca dnia” za Mariusza (SendMessage), niepotwierdzone przez Mariusza: „3 a”.
- Zadanie nie zmienia gry, więc pomiar map nie jest potrzebny.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-94, zmienia się. Dziś: „The configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs` and gives the initial test run of the tool a limit of 60 minutes.” Po zmianie konfiguracja obejmuje te pliki jednym wzorcem zamiast je wymieniać; wyjątek i limit zostają. W *Rationale* zdanie „Before the first mutant the tool runs every listed test file” mówi o plikach, które obejmuje wzorzec, i dochodzi przyjęty koszt roboczego pliku. W *Rejected* dochodzi ręczna lista plików, z przypomnieniem w przewodniku albo bez niego: „dalej liczy na pamięć agenta, a braki wychodzą późno”. Kto i kiedy uruchamia Strykera, zostaje bez zmiany.
- Niezmiennik `mutation-test-selection`, zmienia się. Dziś: „The StrykerJS configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`.” Po zmianie: konfiguracja wybiera testy jednym wzorcem `tests/sim/!(rules).test.mjs`, który obejmuje każdy plik `tests/sim/*.test.mjs` poza `rules.test.mjs`, a *Rests on* wskazuje fakt z *Settlements to record*.
- D-83, bez zmiany: „Every `*.test.mjs` file under `tests/` is selected by `npm test`”.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2026-12-26

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | StrykerJS 10.0.0 z wtyczką TAP rozwija wpisy `tap.testFiles` jako wzorce plików. | environment fact | Questions to settle, „Czy zapisać w fundamencie fakt…” | Zostawiłby w niezmienniku `mutation-test-selection` „Rests on: none”. |

## Out of scope

- Zmiana limitu 60 minut, zakresu psutego kodu i tego, które testy poza `tests/sim/` biorą udział w przebiegu.
