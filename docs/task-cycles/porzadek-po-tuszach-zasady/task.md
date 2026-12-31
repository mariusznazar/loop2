---
title: "loop2: porządek po tuszach — zasady tuszy, tury obrony i przepisu w jednym miejscu"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["the project's note and the notes of the neighbouring tasks in the author's backlog"]
---

## Po co to

- **Jak jest dziś:** zasada, kiedy tusza trafia do plecaka, stoi w dwóch wspólnych plikach. Tak samo rozdzielone są ocena reguły obrony i zasada, kiedy mapa daje przepis.
- **Kto to odczuwa:** dziś agent, który dokłada następne mechaniki. Gracz odczułby to, gdyby znak przy regule zaczął mówić co innego niż gra.
- **Co jeśli nic:** druga mapa kucharza dołoży przepis na gulasz do zasady rozrzuconej po trzech plikach.

# loop2: porządek po tuszach — zasady tuszy, tury obrony i przepisu w jednym miejscu

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Zanim druga mapa kucharza dołoży karmienie mięsem i przepis na gulasz, zasady tuszy, oceny reguły obrony i dawania przepisu stoją każda w jednym miejscu, a wspólne pliki tylko je wołają.
- Gracz nie widzi żadnej różnicy.

### To do

1. **Kiedy tusza trafia do plecaka.** Dwie zasady stoją razem, w pliku oprawiania `src/browser/sim/dressing.ts`: ile tuszy z łupu postać bierze według listy „Wynieś” oraz kiedy reguła „Opraw” nie ruszy, bo tuszy nie ma na żadnej liście. Plik łupu i plik usterek reguł tylko je wołają.
2. **Usterki widoczne od razu.** Jedno miejsce mówi, które powody usterki widać od razu: sprzeczne warunki i brak tuszy na liście. Czytają je oba miejsca, które dziś wymieniają te powody same.
3. **Tura, w której ocenia się regułę obrony.** Jedna funkcja przy walce mówi, w jakim stanie ocenia się regułę obrony i czy zwierzę w ogóle zdąży uderzyć. Korzystają z niej znaki przy regułach i powód usterki.
4. **Kiedy mapa daje przepis.** Zasada dostaje własny plik: że daje go ręczne rozwiązanie mapy, która go ma w danych, że nie daje go drugi raz, gdy gracz potrawę zna, i które odkryte rzeczy są przepisami. Wspólne pliki gry i napis o odkryciach tylko ją wołają.

### Acceptance criteria

- Gra działa tak samo: to samo ziarno daje ten sam wynik i te same zdarzenia, a kronika, znaki przy regułach, powody usterek i okno końca mają te same słowa.
- Liczby gry, kształt zapisu i numer jego wersji się nie zmieniają.
- Gdy zwierzę nie zdąży uderzyć w pierwszej rundzie, znak przy regule „Odskocz” i powód jej usterki są takie same jak przed zmianą. Pilnują tego dwa testy, dopisane przed przeniesieniem kodu: jeden sprawdza znak reguły, drugi powód usterki.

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

- Przegląd, z którego to wynika: `the result of the review of the code after the carcass stage, kept outside git`, znaleziska 1.1, 1.2, 2.1 i 3.1 oraz dwie naprawy odłożone wcześniej. Kod czytany na `main` 152fb7732, przed scaleniem `zadanie_loop2_zasady_z_kafelka.md`; numery linii tylko podpowiadają.
- Rusza po scaleniu `zadanie_loop2_zasady_z_kafelka.md`, bo według swojego opisu tamto zmienia `rule-faults.ts`, `fault-marks.ts`, `run-readouts.ts`, `loot.ts`, `game.ts` i `understanding.ts`. Na `zadanie_loop2_porzadek_po_tuszach.md` nie czeka; oba ruszają `src/browser/sim/dressing.ts`, więc scalane jako drugie dostosowuje się do pierwszego.
- Musi być scalone przed `mapa_z_miesem_loop2.md`.
- Punkt 1: `wantedOf` i `isCarcass` w `src/browser/sim/loot.ts` (około 64), `notBrought` w `src/browser/sim/rule-faults.ts` (około 241). `leftOnMap`, z którego korzysta `notBrought`, ma w `rule-faults.ts` drugie użycie (około 263). `isCarcass` czyta też kronika, dopóki `zadanie_loop2_porzadek_po_tuszach.md` nie jest scalone. Testy: `tests/sim/loot.test.mjs`, `tests/sim/carcass-runs.test.mjs`, `tests/sim/rule-faults.test.mjs`.
- Punkt 2: `withInSightAtOnce` w `src/browser/sim/fault-marks.ts` (około 256) i `faultInSight` w `src/browser/sim/rule-faults.ts` (około 457).
- Punkt 3: `bothTurns` w `src/browser/sim/run-readouts.ts` (około 106) i `judgedIn` w `src/browser/sim/rule-faults.ts` (około 376). Oba wołają `firstDefenceTurn` z `src/browser/sim/combat.ts`, ale program przycinają do umiejętności postaci osobno: pierwszy przez `programOf`, drugi przez `programInRepertoire`; oba biorą ten sam repertuar postaci. Gdy zwierzę nie zdąży uderzyć, `bothTurns` dalej ocenia regułę w stanie po turze postaci, a `judgedIn` mówi, że nie ruszy; ta różnica zostaje. Testy „no defence wins where…” w `rule-signs.test.mjs` sprawdzają dla tego przypadku tylko, że żadna obrona nie wygrywa. Testy: `tests/sim/rule-signs.test.mjs`, `tests/sim/rule-faults.test.mjs`, `tests/sim/fight-turns.test.mjs`.
- Punkt 4: `passMinutes` w `src/browser/sim/game.ts` (komentarz „Only a completion by hand passes here”, około 817), `withRecipe` w `src/browser/sim/understanding.ts` (około 957), `isRecipe` w `src/browser/view/status-row.ts` (około 91). Testy: `tests/sim/map-recipe.test.mjs`, `tests/view/status-row.test.mjs`.
- Nowy plik zasad dostaje wiersz w tabeli „Files of this kind” w `guidelines/coding-simulation-module.md`. Gdzie mieszka zasada mechaniki, mówi tam „Gdzie dochodzi nowa mechanika”.
- Dowód, że rozgrywka się nie zmienia, opisuje sekcja „When to read” w tym samym pliku: identyczny wynik `sweep` przed zmianą i po niej.

## Questions carried to cycle

- Pierwszy krok cyklu, zanim powstanie kod: czy to, co z „zasady-z-kafelka” weszło na `main`, przeniosło miejsca wymienione w „Context”? Rozjazd, który zmieniałby zachowanie gry, wraca do człowieka.

## Human actions

none

## Decisions in play

Żadna się nie zmienia.

- D-480 — „The carcass of a beaten animal, one from each wolf and each bear and none from a fox, is a thing of its loot that comes into the backpack, after the rest of the loot, only where the frozen list „Wynieś” of the map run (D-179) names it and the backpack holds fewer of it than that list says, and otherwise stays behind.”
- D-1315 — „In a manual map run the mark of D-305 stands also at a rule „Opraw — {tusza}” whose carcass neither „Wynieś” nor „Zabierz” of the program that the map run carries out names, while the backpack holds none, though a creature of the map leaves such a carcass.” oraz „The problem is in sight from the start of the map run, or from the change that made it so, as that of conditions that can never hold together is”.
- D-1263 — „in the character's turn the first feasible rule with an action other than „Odskocz” acts, and in the creature's turn the first feasible rule with „Odskocz”, its condition read on the state after the character's turn.”
- D-1006 — „The first completion of a map of the cook brings the recipe that the map's data name into the Understanding” oraz „A later completion by hand brings it too where the Understanding lacks it”.
- D-135 — „After a completion that brought a recipe (D-1006) the window says so in a sentence of its own, as „Poznano przepis: grzyby z jagodami.”, and „Odkryto: …” does not name that dish again (D-122).”
- D-1040 — „No files of loop2's simulation, the files of game data among them, depend on each other in a circle.”

## Settlements to record

Candidates: 0 shown, 0 accepted — 2026-12-31

none

## Out of scope

- Naprawy z `zadanie_loop2_porzadek_po_tuszach.md`.
- Zasady gry, liczby, zapis gry i pomiar map.
