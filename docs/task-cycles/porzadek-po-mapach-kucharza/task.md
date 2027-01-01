---
title: "loop2: porządek po ostatnich mapach kucharza — liczba polewki, zakres działania potrawy i zegar w próbach"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: notes of the author's backlog about the project, its review and its balance
---

## Po co to

- **Jak jest dziś:** to, ile zdrowia dodaje polewka, gra liczy osobno w zasadach i osobno w napisie na ekranie. W programie nie da się zapytać o więcej niż 240 minut działania potrawy, choć pemikan działa 480. Instrukcja prób w przeglądarce każe podmieniać zegar przy otwartej grze, a wtedy gra potrafi nadrobić 57 lat.
- **Kto to odczuwa:** gracz, który chce zareagować w pierwszej połowie działania pemikanu, oraz agent, który poprawia liczby gry albo sprawdza ją w przeglądarce.
- **Co jeśli nic:** balans może zmienić polewkę, a ekran pokaże starą liczbę. Następna próba z zegarem może znów wyglądać jak utrata zapasów.

# loop2: porządek po ostatnich mapach kucharza — liczba polewki, zakres działania potrawy i zegar w próbach

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Zanim balans na końcu projektu 6 ruszy liczby gry, każda zasada dwóch ostatnich map kucharza stoi w jednym miejscu, a warunek „Działanie potrawy” obejmuje każdą potrawę.
- Próba w przeglądarce z podmienionym zegarem nie psuje stanu gry.

### To do

1. **Powrót zdrowia.** Ile zdrowia na minutę wraca postaci i ile z tego dodaje potrawa, liczą tylko zasady gry. Objaśnienie zdrowia na ekranie bierze od nich obie liczby.
2. **Zakres „Działanie potrawy”.** Warunek przyjmuje od 0 do 480 minut; krok 1 i pierwsza liczba 1 zostają. Test na danych gry nie przechodzi, gdy jakaś potrawa działa dłużej, niż sięga zakres.
3. **Kto oprawia tuszę w przyrządzie do pomiaru balansu.** Przyrząd pyta o to zasady gry, razem z umiejętnościami, które mapa wyłącza, zamiast sam sprawdzać umiejętności postaci.
4. **Zegar w próbach.** Skill `loop2-play`, w obu kopiach, każe ustawić zegar przeglądarki na pustej stronie, przed otwarciem gry, i mówi dlaczego. Dotyczy to gotowego skryptu w „Hold the clock” i kroku o granicy dwóch krain.

### Acceptance criteria

- Objaśnienie zdrowia ma te same słowa i liczby co dziś, z polewką i bez niej, z gałęzią „Szybkie gojenie” i bez niej. Zmiana zasady powrotu zdrowia w jednym miejscu zmienia i grę, i objaśnienie; pilnuje tego test.
- W programie da się wpisać „Działanie potrawy” 480, a 481 gra odrzuca, tak samo w edytorze i przy sprawdzaniu programu.
- Poza punktem 2 gra działa tak samo: to samo ziarno daje ten sam wynik przejścia mapy i te same zdarzenia.
- Przyrząd do pomiaru daje te same zapasy i wyniki co przed zmianą. Na mapie, która wyłącza oprawianie, nie liczy na tuszę; pilnuje tego test na mapie podstawionej.
- Numer wersji zapisu gry (53) się nie zmienia.
- Skrypt z „Hold the clock”, uruchomiony na działającej grze według nowej instrukcji, daje dwa jednakowe obrazy, a skrzynka i czas palenia ogniska w obozie nie skaczą.

### Questions to settle

- 1. Czy te cztery rzeczy idą jedną zmianą przed balansem projektu 6?
  - Answer: Tak. Słaby punkt: balans czeka na jej scalenie.
  - Not chosen: odłożenie — balans mógłby zmienić polewkę, a ekran pokazałby starą liczbę.
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „tak, 2.1, 2.2, 2.3 i poprawka loop2-play idą jedną małą zmianą przed zadaniem 15”.
- 2. Dokąd sięga „Działanie potrawy”?
  - Answer: Do 480 minut, czyli tyle, ile działa pemikan.
  - Not chosen: pozostawienie 240 — gracz nie zapyta o pierwszą połowę działania pemikanu.
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza; wpis w notatce planu projektu 6.

## Context

- Przegląd, z którego to wynika: `the review report of the order left after the last maps of the cook, kept in the ignored working directory of the main checkout`, znaleziska 2.1, 2.2, 2.3 i „Próba z brakującymi patykami”. Kod czytany na `main` c194ad0fa; numery linii tylko podpowiadają.
- Musi być scalone przed zadaniem balansu projektu 6. Tamto zadanie usuwa wyjątek `COOK` z `balance/counted-programs.mjs`; tutaj się go nie rusza.
- Punkt 1: `hastenedReturn` i `healthRegainOf` w `src/browser/sim/body.ts:59-66` i `:118-123`. Drugi raz to samo liczy `HASTENS_WORDS.health` w `src/browser/view/body-row.ts:440`, a powrót z gałęzią umiejętności składa `body-row.ts:606`. Testy: `tests/view/broth-and-pemmican.test.mjs`, `tests/view/body-row-explanation.test.mjs`, `tests/sim/dish-effect.test.mjs`.
- Punkt 2: `dishBelow` w `src/browser/sim/data/conditions.ts:410-427`; najdłużej działa `pemmican`, `src/browser/sim/data/item-rows-dishes.ts:125`. Sprawdzenie programu i pole liczby w edytorze czytają ten sam wiersz danych. Testy, które trzymają zakres albo cytują D-376: `tests/sim/dish-condition.test.mjs`, `tests/sim/mushrooms-with-berries.test.mjs:162`, `tests/view/action-suggestion.test.mjs:175`, `tests/view/program-editor.test.mjs:1276`.
- Punkt 2, zapis gry: wczytanie przyjmuje każdą skończoną liczbę w warunku (D-376, D-213), więc szerszy zakres nie wymaga nowej wersji.
- Punkt 3: `winsCarcass` w `balance/craftwork.mjs:192-202`, wołane w `balance/stock.mjs:265`. Zasada w grze: `couldEverDo` w `src/browser/sim/understanding.ts:196`, użyte tak w `couldEverFeed`, `src/browser/sim/fed.ts:149`. Dziś żadna mapa nie wyłącza oprawiania. Testy: `tests/balance/craftwork.test.mjs`, `tests/balance/meat-stock.test.mjs`.
- Punkt 4: `.claude/skills/loop2-play/SKILL.md:136-138` i `:601-640`, z kopią w `.agents/skills/loop2-play/SKILL.md`.
- Punkt 4, przyczyna: `page.clock.install` najpierw podmienia zegar działającej strony na rok 1970, a właściwą godzinę ustawia osobnym krokiem. Gra czyta zegar co 200 ms. Gdy odczyt trafi między te kroki, gra nadrabia 57 lat obozu, a obóz spala patyki. Na pustej stronie trafiło się to w 8 z 72 prób. Skrypty: `race.cjs`, `epoch.mjs` i `replay.mjs` w katalogu przeglądu; dwa ostatnie wymagają pliku z zasadami gry, którego tam nie ma.
- Punkt 4, niesprawdzone: kolejność „pusta strona, zegar, gra” wynika z lektury kodu narzędzia i nikt jej jeszcze nie uruchomił.
- Kiedy potrzebny jest dowód, że rozgrywka się nie zmienia, mówi `guidelines/coding-simulation-module.md`.

## Questions carried to cycle

- Pierwszy krok cyklu, zanim powstanie kod: czy to, co weszło na `main` po c194ad0fa, przeniosło miejsca wymienione w „Context”? Rozjazd, który zmieniałby zachowanie gry poza punktem 2, wraca do człowieka.
- Jeśli ustawienie zegara na pustej stronie nie zadziała, wykonawca szuka innej kolejności w samym skillu. Gry się do tego nie zmienia (D-554).

## Human actions

none

## Decisions in play

Zmienia się jedna, D-376. Nowa decyzja, gdyby cykl jej potrzebował, dostaje numer od D-1620 do D-1624.

- D-376 — „Every character has „Działanie potrawy”: 0 to 240 game minutes in steps of 1, 1 at first, on the minutes left to the working dish (D-1023), 0 where none works.” Liczba 240 zmienia się na 480, reszta wpisu zostaje.
- D-387 — „while „polewka ziołowa” works, the base alone is multiplied by five, 0.25 health a game minute in place of 0.05, and what the ranks of „Szybkie gojenie” add comes beside it unmultiplied.”
- D-1027 — „The explanation of health keeps the rate of the return it gives without the dish and adds the sentence „Polewka ziołowa działa jeszcze przez {n} min i dodaje do tego powrotu 0,2 na minutę.”, its number following the game's data.”
- D-1352 — mięso do zapasu przyrządu liczy się w tuszach i przynosi je kucharz z mapy, na której zwierzę taką tuszę zostawia; zasada zostaje.
- D-242 — „a reading before it passes zero game minutes and sets it to that reading”; zachowanie gry przy cofniętym zegarze zostaje.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2027-01-01

- 1. „Działanie potrawy” przyjmuje od 0 do 480 minut gry. — zmiana D-376

## Out of scope

- Liczby potraw, map i powrotu zdrowia oraz pomiar map.
- Wyjątek po nazwie kucharza w `balance/counted-programs.mjs`.
- Zmiana tego, jak gra traktuje skok zegara.
