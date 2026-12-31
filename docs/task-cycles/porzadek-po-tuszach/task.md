---
title: "loop2: porządek po tuszach — cztery naprawy, które mogą iść od razu"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["the project's note", "the note of the review behind the task", "the note on the frame of the mechanics", "the note of the second tidying task", "the note of the cook's second map"]
---

## Po co to

- **Jak jest dziś:** po wejściu tuszy i mięsa kilka zasad stoi nie w swoim pliku albo w dwóch miejscach. Śledzenie walki na ekranie leży w zegarze gry, a liczba sztuk, które powstają w obozie, jest liczona osobno w kilku miejscach.
- **Kto to odczuwa:** dziś agent, który dokłada następne mechaniki. Gracz odczułby to po dodaniu nowego zwierzęcia albo dużej rzeczy.
- **Co jeśli nic:** gra działa dalej, ale druga mapa kucharza nie ruszy, bo czeka na te naprawy.

# loop2: porządek po tuszach — cztery naprawy, które mogą iść od razu

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Zanim druga mapa kucharza dołoży karmienie mięsem i gulasz, zasady tuszy i mięsa oraz śledzenie walki stoją w jednym, własnym miejscu.
- Gracz nie widzi żadnej różnicy.

### To do

1. **Co i ile powstaje z czynności.** Odpowiedź na to pytanie wychodzi z pliku oprawiania do własnego pliku. Odmowa pracy w obozie bierze ją stamtąd przy „Wytwórz”, przy obu gotowaniach i przy „Opraw”, zamiast liczyć sztuki sama.
2. **Mięso odkrywa każde zwierzę, które zostawia tuszę.** Test wylicza z danych gry zwierzęta z tuszą w łupie i pada, gdy pokonanie któregoś nie odkrywa jego tuszy, tego, co z niej powstaje, albo jedzenia, które „Wytwórz” robi z tego wprost. Same dane się nie zmieniają.
3. **Powód straty łupu w kronice.** „za mało miejsca w plecaku” zależy od tego, że stracona rzecz zajmuje więcej niż jedno miejsce, a nie od tego, że jest tuszą.
4. **Śledzenie walki na ekranie** wychodzi z zegara gry do własnego pliku: co jest pokazywane z trwającej walki, która tura, ile czasu zostało i ile czasu walka wstrzymuje. Zegar, pamięć sceny i magazyn stanu z niego korzystają.

### Acceptance criteria

- Gra działa tak samo: to samo ziarno daje ten sam wynik i te same zdarzenia, a kronika i ekrany mają te same słowa.
- Liczby gry, kształt zapisu i numer jego wersji się nie zmieniają.
- Test pokazuje, że stracona rzecz, która nie jest tuszą, a zajmuje więcej niż jedno miejsce, daje w kronice „za mało miejsca w plecaku”.
- Zmiana nie rusza plików, które przerabia zadanie „zasady-z-kafelka”, poza wierszem importu w `src/browser/sim/waited-things.ts` i wierszem nowego pliku w tabeli wytycznych. Tamte pliki wymienia sekcja „Context” jego opisu.

### Questions to settle

- 1. Czy naprawy po tuszach idą jako dwa zadania?
  - Answer: Tak. Pierwsze rusza od razu, obok „zasady-z-kafelka”; drugie po scaleniu tamtego, bo zmienia te same pliki.
  - Not chosen: jedno zadanie po „zasady-z-kafelka” — cała robota stałaby przed drugą mapą kucharza.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-31, niepotwierdzone przez Mariusza: „1a”.
- 2. Czy naprawiamy wszystkie „tak” z przeglądu, także słabe?
  - Answer: Tak, wszystkie, bez odkładania.
  - Not chosen: odłożenie powodu straty łupu w kronice — pierwsza inna duża rzecz dostałaby nieprawdziwe „plecak pełny”.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-31, niepotwierdzone przez Mariusza: „2a”.

## Context

- Przegląd, z którego to wynika: `.runs/przeglad-porzadku-po-tuszach/wynik.md of the main checkout`, znaleziska 1.3, 2.2, 2.3 i 3.2 oraz śledzenie walki, odłożone po walce. Kod czytany na `main` 152fb7732; numery linii są z tego stanu i tylko podpowiadają.
- Zadanie może iść obok `the note of the task „zasady-z-kafelka”`. Naprawy, które ruszają te same pliki co ono, bierze `the note of the second tidying task`.
- Musi być scalone przed `the note of the cook's second map`.
- Punkt 1: `madeBy` w `src/browser/sim/dressing.ts` (około 35). Własne liczenie: `cookingMaterialsRefusal` (około 250) i `materialsRefusal` (około 315) w `src/browser/sim/camp-pick.ts`. Wołają ją też `src/browser/sim/camp-landing.ts`, `src/browser/sim/waited-things.ts` i `src/browser/view/camp-lines.ts`; test w `tests/sim/dressing.test.mjs`.
- Punkt 2: `BEATEN_ANIMAL` w `src/browser/sim/data/item-rows-meat.ts` (około 9), łup w `src/browser/sim/data/creatures.ts`, pole `dressing` tuszy. Dzisiejszy test „the carcasses, the meat and the dried meat hold their data” w `tests/sim/data.test.mjs` wpisuje oba zwierzęta ręcznie. Jedzenie robione przez „Wytwórz” ma w danych pole `recipe`; potrawa ma zamiast niego `dish`, więc test jej nie obejmuje.
- Punkt 3: `lossReason` w `src/browser/view/chronicle-entries.ts` (około 658); ile miejsc zajmuje rzecz, mówi `placesOf` w `src/browser/sim/places.ts`. Testy: `tests/view/chronicle-loot.test.mjs`. Dużej rzeczy, która nie jest tuszą, w grze nie ma, więc test nadaje rozmiar rzeczy tylko na swój czas, jak `ITEMS.wolfHide.places = 5` w `tests/balance/stock-places.test.mjs`.
- Punkt 4: w `src/browser/view/clock.ts` od typu `FightFollowed` do `heldBackMs`. Korzystają z tego `src/browser/view/scene-memory.ts` i `src/browser/view/state-store.ts`, a testy stoją w `tests/view/fight-clock.test.mjs` i `tests/view/clock.test.mjs`.
- Nowy plik zasad dostaje wiersz w tabeli „Files of this kind” w `guidelines/coding-simulation-module.md`, a nowy plik widoku w takiej samej tabeli w `guidelines/coding-browser-module.md`.
- Dowód, że rozgrywka się nie zmienia, opisuje sekcja „When to read” w `guidelines/coding-simulation-module.md`: identyczny wynik `sweep` przed zmianą i po niej. `sweep` gra mapy, a nie obóz, więc punktu 1 pilnują testy obozu.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Żadna się nie zmienia.

- D-1314 — „Where a carcass that the list „Wynieś” asks for (D-480) is among the loot lost for want of room, the entry of the loot gives the reason „za mało miejsca w plecaku” in place of „plecak pełny” of D-340”. Dziś tylko tusze zajmują więcej niż jedno miejsce, więc zdanie dalej jest prawdziwe.
- D-64 — „A piece takes the places its item's data give: the carcass of a beaten animal 5, any other item 1.”
- D-1311 — „There is one „mięso” and one „suszone mięso”, the same from a wolf and from a bear, and the carcass of a bear gives more pieces of meat than that of a wolf.”
- D-1006 — „The first completion of a map of the cook brings the recipe that the map's data name into the Understanding”.
- D-830 — „The clock on the screen slows where the turns need more time than the minutes of the fight give, and goes at its ordinary pace where they need less.”
- D-1040 — „No files of loop2's simulation, the files of game data among them, depend on each other in a circle.”

## Settlements to record

Candidates: 0 shown, 0 accepted — 2026-12-31

none

## Out of scope

- Naprawy z `the note of the second tidying task`.
- Zasady gry, liczby, zapis gry i pomiar map.
