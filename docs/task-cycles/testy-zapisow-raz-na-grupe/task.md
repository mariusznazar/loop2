---
title: "loop2: testy starych zapisów krócej — równy podział na maszyny i pełne dokumenty raz na grupę wersji"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["the project's note in the author's backlog", "the note of the earlier tidying review in the author's backlog", "the earlier task on shorter save tests in the author's backlog", "the task on tidying after the fight in the author's backlog"]
---

## Po co to

- **Jak jest dziś:** testy każdej zmiany idą na czterech maszynach GitHuba, ale nierówno: jedna kończy po 15 minutach, a pozostałe po 5–8. Do tego przy każdej starej wersji zapisu gry sprawdzane są od nowa te same dokumenty, z tym samym wynikiem.
- **Kto to odczuwa:** każda sesja, która czeka na testy przed scaleniem, i Mariusz, który czeka na jej wynik.
- **Co jeśli nic:** nic się nie zepsuje, ale każda zmiana dalej czeka ok. 15 minut, a każda nowa wersja zapisu dokłada 25–35 sekund pracy maszyny.

# loop2: testy starych zapisów krócej — równy podział na maszyny i pełne dokumenty raz na grupę wersji

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Cztery maszyny GitHuba kończą testy mniej więcej o tej samej porze.
- Nowa wersja zapisu gry dokłada kilka sekund testów, a nie pół minuty.
- Testy wykrywają te same błędy co dziś.

### To do

Jedna prośba o scalenie, dwie części w tej kolejności.

1. **Równy podział (A).** Podział testów na cztery części w `scripts/test.py` (`PARTS`) kończy je mniej więcej o tej samej porze.
   - Najdłuższe pliki testów są rozdzielone między części tak, żeby nowy plik testów nie zebrał ich znów na jednej maszynie. Dziś plik trafia do części według miejsca na liście nazw.
   - Każdy test idzie dokładnie w jednej części, a części jest najwyżej cztery.
2. **Pełne dokumenty raz na grupę wersji (B).** `checkFieldsOfVersion` w `tests/sim/carried-fields-fixture.mjs` sprawdza w pliku każdej starej wersji jej własny dokument. Pełne dokumenty bieżącej wersji, podstawione pod starą, są sprawdzane raz na grupę.
   - Grupa to wersje, które czytnik starych zapisów traktuje tak samo, czyli leżące między tymi samymi progami wersji w `src/browser/sim/carried-save.ts`.
   - Test pilnuje progów: nowy próg wersji w czytniku tworzy nową grupę, a bez niej test pada.
   - `guidelines/coding-saved-game.md` (lista „Co robi autor zmiany kształtu zapisu”) i `guidelines/testing.md` (akapit o polach starszych wersji) mówią, co po zmianie robi autor nowej wersji zapisu.

### Acceptance criteria

- Każde sprawdzenie, które dziś coś wykrywa, dalej to wykrywa. Prośba o scalenie pokazuje to na liście celowych zepsuć czytnika, uruchomionych na testach sprzed zmiany i po niej, z nazwą tego samego pola. Na liście są co najmniej:
  - pole przenoszone, które czytnik gubi we wszystkich starych wersjach, i takie, które gubi tylko poniżej jednego z progów;
  - pole wymienione jako pomijane, które czytnik zaczyna czytać;
  - brak pola, od którego czytnik rzuca błędem;
  - zepsucie tylko dla jednej wersji ze środka grupy; po zmianie wykrywa je test pól albo test pilnujący progów.
- Dodanie w czytniku nowego progu wersji bez nowej grupy wywraca test.
- Żaden test nie ubywa z pełnego przebiegu; prośba o scalenie podaje liczbę testów przed i po oraz wyjaśnia różnicę.
- Opis prośby o scalenie podaje czasy czterech maszyn z GitHuba przed zmianą i po niej, osobno po części 1 i po części 2, oraz łączny czas testów `tests/sim/carried-*`.
- Pliki gry w `src/` się nie zmieniają.

### Questions to settle

- 1. Co skracamy i w ilu prośbach o scalenie?
  - Answer: równy podział i pełne dokumenty raz na grupę wersji, w jednej prośbie, najpierw podział. Słaby punkt: część 2 zmienia czasy, więc podział trzeba po niej sprawdzić jeszcze raz.
  - Not chosen:
    - tylko równy podział — każda nowa wersja zapisu dalej dokłada 25–35 sekund.
    - nic — każda zmiana dalej czeka ok. 15 minut.
  - Source: doradca dnia za Mariusza, niepotwierdzone, 2026-12-31, „2 a”

## Context

- Skąd to jest: przegląd porządku po PR 319, część 4 w `.runs/przeglad-porzadku-walka-i-mapy/wynik.md`. Kod czytany na `main` fb2698582; numery linii są z tego stanu.
- Czasy części na GitHubie, PR 319 (https://github.com/mariusznazar/loop2/pull/319), przebieg 52907006280: 6:13, 7:35, 5:20 i 15:16. Suma to ok. 34 min, więc równy podział daje ok. 9 min na część; to szacunek.
- Na najwolniejszej, czwartej części stoją: `carried-sweep` 2, 3 i 4 (109, 112 i 110 s), testy pól siedmiu starych wersji, test „no value a document can hold, at any place of it, throws out of the load” z `tests/sim/saved-game.test.mjs` (204 s) i testy w przeglądarce.
- Podział: `scripts/test.py:73` (`NODE_SHARES`), `:91` (`PARTS`), `node_files`. Sprawdzają go testy w `tests/quality/`, m.in. `test_ci_workflow.py` i `gate_fixture.py`.
- Testy pól 21 starych wersji (26–46) zajęły w PR 319 razem 513 s, najdłuższy 36 s. Z testem bieżącej wersji (72 s) i czterema plikami `carried-sweep` (392 s) to ok. 977 s.
- Pomiar na komputerze Mariusza dla wersji 28, 38 i 46: czytanie własnego dokumentu bez kolejnych pól 0,7–2 s, a tych samych 10 pełnych dokumentów 14–16 s. Reszty czasu testu ten pomiar nie rozdziela.
- Progi w `src/browser/sim/carried-save.ts`: 25 (`LIST_SINCE`), 27 (`MAGE_PASSES_OVER_FROM`) i 47 (`ANNOUNCED_MOVES_FROM`); czytnik przenosi wersje od 24, a bieżąca to 47. Własne pliki testów pól mają wersje od 26, więc dziś grupy to: 26 oraz 27–46.
- Pełne dokumenty stoją przy każdej starej wersji dlatego, że jej własny dokument zostawia wiele pól równych nowej grze (komentarz w `checkFieldsOfVersion`). Pola, które ma tylko dokument starej wersji, muszą więc dalej mieć sprawdzenie, że czytnik je przenosi.
- the earlier task on shorter save tests in the author's backlog (zrobione) ustaliło listę celowych zepsuć i cel: razem najwyżej 500 s, test jednej wersji najwyżej 15 s. Warunkiem twardym były te same wykryte zepsucia i tak jest też tutaj.

## Human actions

none

## Decisions in play

Nowe decyzje, jeśli będą potrzebne, dostają numery od D-1410 do D-1419.

- D-950 — jak testy dzielą się na maszyny GitHuba — zostaje: najwyżej cztery części, a wynik przechodzi tylko wtedy, gdy przeszły wszystkie.
- D-413 — jak GitHub sprawdza prośbę o scalenie — zostaje.
- D-206 — co się dzieje z zapisem innej wersji — zostaje.
- Niezmiennik `saved-game-reader` — zostaje, a jego testy dalej go trzymają.

## Out of scope

Obok idzie the task on tidying after the fight in the author's backlog. Tych plików to zadanie nie rusza:

- `src/browser/sim/saved-game.ts` i reszta `src/`;
- `tests/sim/saved-game-fight.test.mjs` i inne testy zapisu walki oraz `tests/sim/saved-game.test.mjs`. Test 204 s z tego ostatniego można tylko przydzielić do innej części; skrócenie go albo podział pliku to osobna sprawa.

Poza zakresem są też:

- pliki `carried-sweep` i ich zestaw wartości;
- pomiar map.
