---
title: "loop2: wszystkie testy da się zamówić ręcznie na GitHubie, a długi pomiar map nie zatrzymuje pracy"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "the author's note of the project"
---

## Po co to

- **Jak jest dziś:** testy gry idą na GitHubie dopiero po otwarciu prośby o scalenie, więc w trakcie pracy agenci puszczają prawie wszystkie na komputerze, po 14–24 minuty, i czekają.
- **Kto to odczuwa:** Mariusz: w trzech dużych zadaniach poszło na to 138, 105 i 60 minut, a komputer był zajęty.
- **Co jeśli nic:** nowa zasada the-way każe zamawiać te testy na GitHubie, ale w loop2 nie ma czym.

# loop2: wszystkie testy da się zamówić ręcznie na GitHubie, a długi pomiar map nie zatrzymuje pracy

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Sesja prowadząca zadanie ma móc zamówić wszystkie testy na GitHubie dla gałęzi, która nie ma jeszcze prośby o scalenie.
- Agent, który zamówił pomiar map, ma nie stać do wyniku, gdy jego następna zmiana od wyniku nie zależy.

### To do

1. `.github/workflows/tests.yml` daje się uruchomić także ręcznie (`workflow_dispatch`), bez żadnych pól, na podanej gałęzi. Przebieg ręczny robi to samo co przy prośbie o scalenie: te same części, te same kroki, ten sam token tylko do odczytu, bez sekretów. Sprawdza wypchnięty stan gałęzi, bez dołączania `main`.
2. Wynik przebiegu ręcznego nie może zastąpić wymaganego sprawdzenia `tests` przy prośbie o scalenie: końcowe zadanie przebiegu ręcznego ma inną nazwę, a przy prośbie o scalenie nazwa `tests` zostaje.
3. `tests/quality/test_ci_workflow.py` pilnuje nowego stanu: dokładnie dwa zdarzenia, `pull_request` do `main` i `workflow_dispatch` bez pól, oraz nazwy końcowego zadania w obu przypadkach. Pozostałe sprawdzenia zostają tak samo ostre.
4. `guidelines/testing.md`, sekcja „Test files in the gate”: jak zamówić wszystkie testy ręcznie (`gh workflow run tests.yml --ref <gałąź>`), jak poczekać na wynik i jak odczytać, które testy padły. Przebieg wskazuje się tak jak w `loop2-balance`, sekcja „A measurement on GitHub”: numer z adresu, który wypisuje polecenie, a gdy go nie ma, z `gh run list` po commicie. Jedno zdanie mówi, że ten przebieg nie jest pełną bramką przed scaleniem; jest nią dalej przebieg przy prośbie o scalenie, który może dać inny wynik, gdy `main` poszedł do przodu.
5. `loop2-balance`, obie kopie (`.claude/skills/loop2-balance/SKILL.md` i `.agents/skills/loop2-balance/SKILL.md`), sekcja „A measurement on GitHub”, krok, który zaczyna się od „Wait for it, in the background”: agent kawałka czeka na pomiar tylko wtedy, gdy według wyniku dobiera liczby. Zwykłe sprawdzenie nowej albo zmienionej mapy przed scaleniem strojeniem nie jest.
   - W innym razie agent nie zamawia pomiaru sam: podaje w raporcie flagi i to, co wynik ma pokazać.
   - Sesja prowadząca zamawia jeden pomiar po ostatnim kawałku, który zmienia liczby, z mapami ze wszystkich raportów w jednym `--maps`, gdy reszta flag jest ta sama, i odbiera go przed przeglądem całości. Gdy późniejsza poprawka zmieni te liczby, pomiar robi się od nowa.
   - Co zrobić z wynikiem, mówią dalej zasady z sekcji „The short check of a new or changed map”, bez zmian.
6. D-413 i D-950 mówią o obu zdarzeniach, a z nimi miejsca, które dziś mówią tylko o prośbie o scalenie: komentarz na początku `tests.yml`, `README.md` (zdanie „On GitHub the same `npm test` runs on Linux at every request to merge into `main`”), opis części `agent-workflow` w `foundations/part_map.md` i wiersz `.github/workflows/tests.yml` w tabeli `guidelines/testing.md`.
7. Próba: zielony przebieg ręczny na gałęzi zadania, na commicie z końcową treścią `tests.yml` i jego testu, z linkiem i czasem w opisie prośby o scalenie. Gdy GitHub nie przyjmie go przed scaleniem, opis mówi, że ręczny start jest niesprawdzony, i podaje polecenie do puszczenia po scaleniu.

### Questions to settle

- 1. Kto i gdzie puszcza wszystkie testy w trakcie cyklu?
  - Answer: Sesja prowadząca zamawia je na GitHubie; loop2 dostaje do tego ręczny start.
  - Not chosen:
    - Wszystkie testy dopiero przy prośbie o scalenie — błędy z wielu kawałków wychodzą razem na końcu.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez niego, 2026-12-29: „1 a” na pytanie w the note of the task of the-way about repeated tests and measurements.
- 2. Czy agent czeka na długi pomiar map?
  - Answer: Tylko przy strojeniu liczb.
  - Not chosen:
    - Czeka zawsze — w dwóch z trzech zadań 73 i 30 minut stania.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez niego, 2026-12-29: „2 a” na pytanie w tym samym opisie.
- 3. Czy to osobne zadanie loop2?
  - Answer: Tak, z ręcznym startem testów i zdaniem w `loop2-balance`; kolejkę ciężkich poleceń doradca dnia sprawdza sam.
  - Not chosen:
    - Tylko zmiana w the-way — nie zadziała w loop2.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez niego, 2026-12-29: „3 a” i „z ręcznym startem testów w tests.yml i zdaniem w loop2-balance”.

## Context

- Udane przebiegi testów na GitHubie trwały 2026-12-28 i 29 od 8 do 16 minut, na czterech maszynach.
- Wzór ręcznego startu w tym repozytorium: `.github/workflows/measure-progression.yml`.
- `tests.yml` ma `concurrency` z grupą `tests-${{ github.ref }}`: drugi przebieg ręczny na tej samej gałęzi przerywa pierwszy, i tak ma zostać, bo liczy się nowszy stan.
- Pomiar minut: the note of the task of the-way about repeated tests and measurements.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-413, zmienia się: „On every pull request into `main`, GitHub Actions runs the one command of tests on Linux machines, divided between them as D-950 gives, and gives its result in a job named `tests`, a name that stays as it is, and no other checking command stands beside it. The workflow starts on the event `pull_request`, never on `pull_request_target`, and its token only reads and it holds no secret.” Dochodzi ręczny start, z inną nazwą zadania z wynikiem.
- D-950, zmienia się tyle, żeby objęła przebieg ręczny: „GitHub Actions runs the one command of tests on a pull request (D-413) on several standard machines at the same time, at most 4 for one request, each running one part of `npm test` (D-77). The job `tests` runs after the parts and passes only where every part ran and passed”.
- D-77, bez zmiany: „only the full gate suffices before a merge, and its run on GitHub Actions (D-413) is that gate”.
- D-1030, bez zmiany: „The progression measurement of the balance instrument can be ordered by hand on GitHub.”

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Wszystkie testy da się zamówić ręcznie na GitHubie dla gałęzi bez prośby o scalenie, a wynik takiego przebiegu nie zastępuje wymaganego sprawdzenia `tests`. | sentence of D-413 | pytanie 1, *To do* 1 i 2 | Czy przebieg ręczny może dać zielone `tests` przy prośbie o scalenie. |
| 2 | Agent kawałka czeka na pomiar map tylko przy strojeniu liczb; każdy inny zamawia i odbiera sesja prowadząca. | skill or instruction file: `loop2-balance` | pytanie 2 | Czy agent stoi do wyniku każdego pomiaru. |

## Out of scope

- Podział testów na części i ich ważenie.
- Kolejka ciężkich poleceń na komputerze.
