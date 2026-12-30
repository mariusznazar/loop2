---
title: "loop2: naprawy po mapie kucharza — porządek w kodzie i trzy usterki, zanim ruszy walka"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: ["a private note of the author", "a private note of the author", "a private note of the author", "a private note of the author", "a private note of the author"]
---

## Po co to

- **Jak jest dziś:** część zasad karmienia wędrowców stoi poza plikiem karmienia. Do tego na telefonie długa nazwa programu rozpycha ekran, a panel reguły nie mówi, że zmiana programu zeruje czas najedzonych wędrowców.
- **Kto to odczuwa:** agent, który zaraz dołoży walkę w tych samych plikach, oraz gracz na telefonie i gracz na mapie „Las — rozstaje”.
- **Co jeśli nic:** walka nie rusza, bo czeka na te naprawy, a gdyby ruszyła bez nich, dołożyłaby następne wyjątki obok obecnych.

# loop2: naprawy po mapie kucharza — porządek w kodzie i trzy usterki, zanim ruszy walka

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Zasady karmienia leżą w pliku karmienia, zanim walka dołoży swoje gałęzie do tych samych wspólnych plików.
- Gracz widzi na telefonie cały ekran przejścia także przy długiej nazwie programu i wie, co straci, gdy zmieni program na mapie z wędrowcami.

### To do

Kolejność jest częścią zadania. Punkty 1–4 nie dotykają plików gałęzi `task/funkcje-w-programach` i idą pierwsze. Punkty 5–8 dotykają, więc zaczynają się dopiero po dołączeniu `main`, na którym funkcje w programach są już scalone.

Najpierw:

1. **Podanie porcji.** Gałąź „Nakarm” w `src/browser/sim/landing.ts` tylko woła funkcję z `src/browser/sim/fed.ts`. Funkcja sprawdza, czy porcja może zejść, zabiera ją z plecaka i zapisuje karmienie, na wzór `cookingLanded` w gotowaniu.
2. **Zdarzenie podanej porcji.** O tym, czy porcję podano i czy powstaje zdarzenie do kroniki, rozstrzyga funkcja w `fed.ts`; `usedHere` w `src/browser/sim/run.ts` tylko ją woła.
3. **Miejsce postaci na scenie.** W `src/browser/view/scene-actions.ts` jedna funkcja odpowiada, gdzie stoi postać, gdy czynność nie ma własnego miejsca. Znika trzykrotne `besideFed ?? …`; postać stoi tam, gdzie dziś.
4. **Podpowiedź samouczka a panel na telefonie.** Najpierw odtworzyć w grze, w układzie telefonu: podpowiedź, która pojawia się przy otwartym panelu na dole ekranu, przewija stronę i przez to zamyka panel.
   - Jeśli to występuje: panel zostaje otwarty, gdy stronę przewinęła podpowiedź, a przewinięcie przez gracza dalej go zamyka. Pilnuje tego test.
   - Jeśli nie występuje: kodu nie zmieniać, a w opisie prośby o scalenie napisać, które panele i podpowiedzi sprawdzono.

Po dołączeniu `main` z funkcjami w programach:

5. **Zerowanie postępu mapy.** Zestaw liczników, które zeruje zmiana albo zamiana programu (passa, pokonane napaści, rzeczy zrobione i wydobyte na mapie, czas najedzonych), stoi w jednej funkcji. Wołają ją oba miejsca w `src/browser/sim/programs.ts`. Czas najedzonych zeruje funkcja z `fed.ts`, a nie `nothingCounted` w `src/browser/sim/made-here.ts`.
6. **Martwy warunek.** Z `src/browser/sim/waited-things.ts` znika warunek `!cooksDish(action) || cooksAt(character, action)`, komentarz nad nim i importy, których nic już nie używa.
7. **Długa nazwa programu na telefonie.** Ekran przejścia mapy mieści się w oknie o szerokości 360 px także wtedy, gdy program ma długą nazwę; zegar i „⋯” zostają na ekranie. Sprawdzić też ekran Programy, który ma ten sam zapis kolumny.
8. **Zdanie o zerowaniu.** Na mapie, której warunek prosi o najedzonych, panel reguły kopii mówi:

   > Zmiana zeruje passę i czas najedzonych wędrowców.

   Na pozostałych mapach zdania zostają bez zmian.

### Acceptance criteria

- Poza punktami 4, 7 i 8 gra zachowuje się tak samo: przejście z tego samego ziarna daje ten sam wynik i te same zdarzenia, a postać stoi na scenie w tych samych miejscach.
- Zapis gry nie dostaje nowej wersji.
- W `landing.ts` i `run.ts` nie ma warunku ani kosztu karmienia, a `made-here.ts` nie zna czasu najedzonych.
- Zmiana reguły kopii, „Porzuć zmiany” i zamiana programu zerują te same liczniki co dziś.
- Test w przeglądarce mierzy ekran przejścia w układzie telefonu z długą nazwą programu i pada na dzisiejszym zapisie kolumny.
- Test panelu reguły sprawdza nowe zdanie na mapie z wędrowcami.
- Opis prośby o scalenie mówi, co wyszło z odtworzenia punktu 4.

### Questions to settle

- 1. Co z powtórzeniami, które przegląd znalazł poza tym zakresem?
  - Answer: odłożone, z powodem i etapem w a private note of the author, sekcja „Znane powtórzenia”. Słaby punkt: do tego czasu stoją w dwóch miejscach.
  - Not chosen:
    - naprawa razem z tym zadaniem — opóźnia walkę, a ona od nich nie zależy.
  - Source: doradca dnia za autora, niepotwierdzone, 2026-12-30
- 2. Jak brzmi zdanie z punktu 8?
  - Answer: „Zmiana zeruje passę i czas najedzonych wędrowców.”, w kształcie zdań o zamówieniu i wydobyciu. Słaby punkt: słowo „wędrowców” pasuje do jedynej dziś mapy z karmieniem; gdy dojdzie mapa, na której karmi się kogoś innego, zdanie trzeba uzależnić od tego, kogo się karmi.
  - Source: propozycja z przeglądu, na prośbę doradcy dnia, 2026-12-30

## Context

- Skąd to jest: przegląd porządku po PR 306 (https://github.com/mariusznazar/loop2/pull/306), wynik w `the result file of the order review, outside the repository`. Kod czytany na `main` 98dace9c4; numery linii niżej są z tego stanu i trzeba je potwierdzić.
- Punkt 1: `src/browser/sim/landing.ts:499-504`; warunek powtarza część `feedRefusal` (`src/browser/sim/fed.ts:112`). Punkt 2: `src/browser/sim/run.ts:430`. Regułę, że wspólny plik tylko woła plik mechaniki, podaje `guidelines/coding-simulation-module.md`, „Gdzie dochodzi nowa mechanika”.
- Punkt 3: `src/browser/view/scene-actions.ts:57`, `:60`, `:86`, `:95`.
- Punkt 4: w kodzie wygląda to na możliwe, w grze nikt tego nie widział. Przewija `src/browser/view/controls/react-tutorial-step.tsx:589`, a zamyka `onScroll` w `src/browser/view/over-screen.tsx`, które nie rozróżnia, kto przewinął. Panelu na telefonie używają skrzynka (`chest-grid.tsx`), autorzy (`credits-section.tsx`) i Wiedza (`knowledge-kind-tab.tsx`), wszystkie w `src/browser/view/`.
- Punkt 5: `src/browser/sim/made-here.ts:55`, `src/browser/sim/programs.ts:519` i `:686`. Pliki zasad nie mogą zależeć od siebie w kółko; pilnuje tego `tests/sim/import-cycles.test.mjs`.
- Punkt 6: `src/browser/sim/waited-things.ts:54-55`, importy w liniach 4 i 9. Warunek niczego nie odrzuca, bo `campProgramFor` w `src/browser/sim/camp-pick.ts` wcześniej przycina program do tego, co postać umie. Funkcja `cooksAt` zostaje, bo używa jej `camp-pick.ts`. Gałąź funkcji zmienia sąsiednią linię.
- Punkt 7: przyczyną jest `grid-template-columns: 1fr` w `.screen` (`src/browser/styles.css:270`), bo taka kolumna nie może być węższa niż jej treść. Na stronie próbnej z arkuszami gry, przy 360 px, długa nazwa dała stronę szeroką na 664 px, a po zmianie na `minmax(0, 1fr)` na 360 px; samo `min-width: 0` na liście programów nie pomogło. W samej grze poprawki nie sprawdzono. Ten sam zapis ma ekran Programy (linia 292). Pomiar ekranów stoi w `tests/browser/screen-layout.test.mjs`.
- Punkt 8: `copyNote` w `src/browser/view/rule-editing.tsx:67`; mapę poznaje się po `solving.fedStreak`. Testy zdań: `tests/view/rule-editing.test.mjs`, `tests/view/program-panel.test.mjs` i `tests/view/extraction-words.test.mjs`; dwa ostatnie cytują D-302 w całości.

## Human actions

none

## Decisions in play

Nowe decyzje, jeśli będą potrzebne, dostają numery od D-1180 do D-1189.

- D-302 — co panel reguły kopii mówi o passie — zmienia się: dochodzi zdanie z punktu 8 na mapie, której warunek prosi o najedzonych.
- D-131 — które zmiany programu zerują postęp — zostaje; punkt 5 zmienia tylko miejsce w kodzie.
- D-1097 — jak scena pokazuje karmionych — zostaje.
- D-396 — ekran telefonu mieści się w szerokości okna — zostaje; punkt 7 ją przywraca.
- D-126 — co z regułą spoza umiejętności postaci — zostaje.

## Out of scope

- Powtórzenia odłożone w a private note of the author.
- Zasady gry, liczby i pomiar map.
- Wygląd i treść podpowiedzi samouczka.
