---
title: "loop2: porządek po walce — sześć napraw w kodzie, zanim ruszą tusze i mięso"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["a private note of the author", "a private note of the author", "a private note of the author", "a private note of the author", "a private note of the author"]
---

## Po co to

- **Jak jest dziś:** po wejściu nowej walki kilka jej zasad jest zapisanych w dwóch albo trzech miejscach, a część stoi we wspólnym pliku programu. Najgroźniejsza jest ręczna lista czynności, na które zwierzę może odpowiedzieć.
- **Kto to odczuwa:** dziś tylko agent, który dokłada następne mechaniki. Gracz odczułby to po dodaniu nowego ataku: gra odrzuciłaby przy wczytaniu swój własny zapis.
- **Co jeśli nic:** gra działa dalej, ale tusze i mięso czekają na te naprawy, a każda nowa czynność w walce może po cichu zepsuć zapis albo kronikę.

# loop2: porządek po walce — sześć napraw w kodzie, zanim ruszą tusze i mięso

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Każda zasada walki stoi w jednym miejscu, a listy czynności wynikają z danych zwierząt i gałęzi, zanim następny etap dołoży nowe czynności.
- Gracz nie widzi żadnej różnicy.

### To do

Jedna prośba o scalenie, dwie części w tej kolejności.

Część pierwsza, pięć małych napraw:

1. **Czynności, na które zwierzę odpowiada.** Z `src/browser/sim/saved-game.ts` znika ręczna lista `ANSWERED_ACTIONS`. Czytnik zapisu wylicza ją z danych: z czynności, przed którymi bronią się zwierzęta, i z czynności gałęzi, które zabierają zwierzęciu siły obrony.
2. **Reguły, które zagrały w rundzie.** Jedna funkcja przy walce mówi, które reguły zagrały w rundzie: atakująca i broniąca. Wołają ją `src/browser/sim/combat.ts`, `src/browser/sim/game.ts` i `src/browser/sim/saved-game.ts`.
3. **Przewrócenie w kronice.** `threwOver` w `src/browser/view/combat-line.ts` nie porównuje z nazwą `"kick"`, tylko czyta z danych gałęzi, które czynności przewracają zwierzę.
4. **Kontratak.** Warunek „tylko Uderz” w `reacted` w `src/browser/sim/combat.ts` przechodzi do danych obrony zwierzęcia. Niedźwiedź dalej odpowiada ciosem na „Uderz”, a na „Kopnij” nie.
5. **Opis celu warunku w edytorze.** `src/browser/view/rule-pick.tsx` nie wymienia `emptyPlace` i `opponentPrepares`, tylko pyta `conditionTarget`, co jest celem warunku.

Część druga:

6. **Siły i tury poza wspólnym plikiem programu.** Odmowa z braku sił przechodzi z `src/browser/sim/program.ts` do `src/browser/sim/fight-resources.ts`, a podział reguł na turę postaci i turę zwierzęcia do pliku walki. `program.ts` tylko je woła. Brak sił na „Odskocz” nie jest już rozpoznawany przez porównanie tekstu odmowy.

### Acceptance criteria

- Gra działa tak samo: przejście z tego samego ziarna daje ten sam wynik i te same zdarzenia, a kronika, znaki przy regułach i powody usterek mają te same słowa.
- Liczby gry się nie zmieniają.
- Zapis gry zostaje w wersji 47 i w tym samym kształcie, a stare zapisy wczytują się jak dziś.
- Test pada, gdy dane zwierzęcia albo gałęzi wymieniają czynność, której czytnik zapisu nie przyjmuje.
- Test kroniki pokazuje przewrócenie po innej czynności niż „Kopnij”, gdy dane gałęzi ją wymieniają.
- Test walki pokazuje kontratak na czynność, którą wymieniają dane zwierzęcia, i jego brak przy „Kopnij” wobec niedźwiedzia.
- W `program.ts` nie ma kosztu, zapasu ani odmowy sił walki.
- Pliki zasad nie zależą od siebie w kółko.

### Questions to settle

- 1. Które znaleziska przeglądu naprawia to zadanie?
  - Answer: 2.1, 2.2, 2.3, 3.1, 3.2 i 1.1 z wyniku przeglądu, w jednej prośbie o scalenie, najpierw pięć małych. Słaby punkt: recenzent dostaje naraz drobne naprawy i jedno większe przeniesienie.
  - Not chosen:
    - także 1.2 i 1.3 — odłożone w a private note of the author, sekcja „Znane powtórzenia”; tusze tych miejsc nie ruszają.
  - Source: doradca dnia za Mariusza, niepotwierdzone, 2026-12-31
- 2. Skąd czytnik zapisu ma znać czynności, na które zwierzę odpowiada?
  - Answer: z danych, wyliczone. Słaby punkt: gdy późniejsza zmiana danych odbierze zwierzęciu taką czynność, zapis z tą czynnością w ostatniej walce nie wczyta się w całości i przejdzie przez przenoszenie w częściach.
  - Source: propozycja z przeglądu, przyjęta przez doradcę dnia, niepotwierdzone przez Mariusza, 2026-12-31

## Context

- Skąd to jest: przegląd porządku po PR 319 (https://github.com/mariusznazar/loop2/pull/319), wynik w `.runs/przeglad-porzadku-walka-i-mapy/wynik.md`. Kod czytany na `main` fb2698582; numery linii niżej są z tego stanu.
- Punkt 1: `src/browser/sim/saved-game.ts:1286` i `:1318`. Dane: `defence.against` w `src/browser/sim/data/creatures.ts:103` i `:152` oraz skutek `drainsDefence` w `src/browser/sim/data/skills.ts:639`. Testy zapisu walki: `tests/sim/saved-game-fight.test.mjs`; odrzuca dziś reakcję na „Rzuć” i „Podmuch” i tak ma zostać.
- Punkt 2: `src/browser/sim/combat.ts:762` (`rulesStarted`), `src/browser/sim/game.ts:123` (`startedRules`), `src/browser/sim/saved-game.ts:2027` (`namesInnerRule`).
- Punkt 3: `src/browser/view/combat-line.ts:238`; skutek `throwsOver` w `src/browser/sim/data/skills.ts:468`, zasada w `thrownOver`, `src/browser/sim/combat.ts:526`. Testy: `tests/view/combat-line.test.mjs`.
- Punkt 4: `src/browser/sim/combat.ts:565`; typ obrony w `src/browser/sim/data/creatures.ts:38`. Kształt danych sprawdza `tests/sim/data.test.mjs`.
- Punkt 5: `src/browser/view/rule-pick.tsx:128-129`, `conditionTarget` w `src/browser/sim/action-targets.ts:30`. Nazwy tych warunków w `src/browser/view/rule-panel-edits.ts:147` i `:155` zostają, bo każda prowadzi do innej zmiany programu.
- Punkt 6: `src/browser/sim/program.ts:407` (`shortOfStrength`), `:419` (`strengthRefusal`), `:713` (`turnOfRule`), `:746`, `:845` (`dodgeOutOfStrength`, porównanie tekstu w `:856`). `shortOfStrength` woła też odmowa czaru poza walką (`:399`). `turnOfRule` czytają `src/browser/sim/rule-faults.ts`, `src/browser/sim/run-readouts.ts` i `src/browser/view/rule-row.tsx`. `combat.ts` importuje z `program.ts`, więc przeniesienie wprost do `combat.ts` zamknęłoby kółko; pilnuje tego `tests/sim/import-cycles.test.mjs`.
- Gdzie mieszka zasada mechaniki: `guidelines/coding-simulation-module.md`, „Gdzie dochodzi nowa mechanika”.
- Zadanie idzie obok nowych map maga (`task/nowe-mapy-maga`). Ta gałąź nie rusza żadnego z plików wymienionych w punktach 1–6; wspólne są `foundations/decisions.md` i, przy punkcie 4, `tests/sim/data.test.mjs`.

## Human actions

none

## Decisions in play

Nowe decyzje, jeśli będą potrzebne, dostają numery od D-1400 do D-1409.

- D-213 — co robi kod zapisu i co odrzuca — zostaje; jeśli wyliczanie listy z danych wymaga zdania we wpisie, wpis je dostaje.
- D-206 — co się dzieje z zapisem innej wersji — zostaje.
- D-1262 — co zatrzymuje obrona zwierzęcia — zostaje, także to, że na „Kopnij” nie ma kontrataku; punkt 4 zmienia tylko miejsce tej zasady.
- D-498 — co daje „Podcięcie” — zostaje.
- D-1260 — czym postać płaci w walce — zostaje.
- D-177 — co robi za mało zasobu i jakimi słowami — zostaje.
- D-1263 — jak jeden program odpowiada na obie tury — zostaje.

## Out of scope

- Powtórzenia odłożone w a private note of the author, w tym ocena reguły obrony w dwóch plikach i śledzenie walki w zegarze widoku.
- Zasady gry, liczby, zapis gry i pomiar map.
