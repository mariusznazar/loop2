---
title: "loop2: narzędzie psujące kod sprawdza tylko zmienione reguły gry, raz na PR i do 15 minut"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "the project's note"
---

## Po co to

- **Jak jest dziś:** narzędzie, które celowo psuje kod gry i sprawdza, czy testy to zauważą, ma objąć całe zmienione funkcje przy każdym przeglądzie, a pominąć je wolno tylko za zgodą człowieka. Przy większej zmianie to dziesiątki minut albo godziny, więc sesje ucinają sprawdzenie każda po swojemu.
- **Kto to odczuwa:** Mariusz, bo gotowa zmiana czeka na scalenie i na jego zgodę; agenci, bo komputer jest zajęty.
- **Co jeśli nic:** to samo wraca przy każdej większej zmianie obliczeń gry.

# loop2: narzędzie psujące kod sprawdza tylko zmienione reguły gry, raz na PR i do 15 minut

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Zasada StrykerJS w loop2 ma mówić wprost, kiedy, na czym i jak długo go uruchamiać, żeby żadna sesja nie ustalała tego sama i żadna prośba o scalenie nie czekała na zgodę na pominięcie reszty.

### To do

1. Zmienić decyzję D-94 i rozdział „Mutation testing” w `guidelines/testing.md` na zasadę przyjętą przez Mariusza:
   1. **Kiedy:** gdy zmiana dotyka reguł gry w `simulation` (warunki, progi, liczenie) oraz przed przeniesieniem takiego kodu. Nie przy samych danych, tekstach i ekranach.
   2. **Zakres:** zmienione instrukcje, każda w całości, i tylko testy, które ich dotyczą. Przy przenoszeniu kodu zakresem jest przenoszony kod.
   3. **Ile razy:** raz na prośbę o scalenie, w przeglądzie całości, do 15 minut razem z pierwszym przebiegiem testów. Gdy zmiana się nie mieści, recenzent zaczyna od miejsc, w których błąd byłby najgroźniejszy, i zapisuje w raporcie, czego nie objął. Miejsce, które ma tylko wolne testy, wolno mu zepsuć ręcznie w kilku punktach.
   4. **Wynik:** wskazówka dla recenzenta, nie warunek scalenia. Niepełny zakres nie wymaga zgody człowieka i nie trafia do „Needed from you”.
2. Zapisać w D-94, że loop2 odchodzi tym od WAY-253 z the way, które każe uruchamiać narzędzie przy każdym przeglądzie, także kawałka i poprawki.
3. Podać w `guidelines/testing.md` gotowe polecenie, które uruchamia narzędzie na podanych zakresach z podanymi plikami testów, w jednym przebiegu. Domyślna konfiguracja i niezmiennik `mutation-test-selection` zostają.
4. Usunąć albo poprawić każde inne zdanie loop2, które mówi co innego niż nowa zasada.
5. Dopisać testy na cztery luki, które narzędzie znalazło w PR 291 już po jego przeglądzie. Zmieniają się tylko testy, nie kod gry:
   1. `src/browser/sim/game.ts:469`: „Restart” z kompletem dla postaci, która nie jest pierwsza w drużynie i ma inny plecak (`tests/sim/whole-take.test.mjs`).
   2. `src/browser/sim/waited-things.ts:102`: postać w obozie z inną regułą niż wyrób brakującej rzeczy nie jest podana jako ta, która ją robi (`tests/sim/waited-things.test.mjs`).
   3. `src/browser/sim/waited-things.ts:62`: reguła „zjedz” postaci z programem obozowym liczy się jako zużywanie przez obóz (ten sam plik testu).
   4. `src/browser/sim/judging.ts:73`: ocena programu, gdy w skrzynce jest tylko część sztuk, daje postaci do plecaka właśnie tyle (`tests/sim/judging-whole-take.test.mjs`).
   Polecenie z punktu 3 sprawdzić na `waited-things.ts`: zepsucie tych miejsc ma teraz oblewać test.

### Questions to settle

- Kiedy, na czym i jak długo uruchamiać narzędzie?
  - Answer: jak w punkcie 1.
  - Not chosen:
    - całe zmienione funkcje, bez limitu czasu — dzisiejsza zasada, którą sesje i tak ucinały
    - przeniesienie całego sprawdzenia na GitHuba — przyspiesza je, ale nie odpowiada, czy jest potrzebne
    - samo ręczne psucie przez recenzenta — traci to, co narzędzie robi szybko tam, gdzie testy są szybkie
  - Source: Mariusz, 2026-12-29, „tak” na zasadę pokazaną przez doradcę dnia w tych czterech punktach. Limit 15 minut jest wyborem doradcy dnia, nie liczbą ze źródła.

## Context

- PR 291: 472 usterki w 47 minut przy 2 procesach, jedna prawdziwa luka w testach, żadnego błędu w grze. 62 usterki w funkcji z jednym szybkim testem zajęły 8 sekund, 140 w funkcji z testami rozgrywającymi kawałki gry ok. 14 minut. Pierwszy przebieg 14 plików testów trwał ponad 2 minuty i powtórzył się w każdej z sześciu paczek.
- Dalszy przebieg w PR 291, na odmowie wejścia, ocenie programu, reszcie pętli i obozu oraz wyposażeniu, znalazł cztery kolejne prawdziwe luki (punkt 5), też bez błędu w grze. Wszystkie leżą w warunkach nowej reguły. Te cztery paczki, 420 usterek z wąsko dobranymi plikami testów, trwały razem ok. 5 minut. Paczka starszych zapisów gry po godzinie nadal się nie skończyła. O czasie decyduje więc dobór testów, nie liczba usterek; wąski dobór daje za to pozorne ocalałe, które trzymają testy spoza paczki.
- PR 280: 99 usterek, 23 minuty, żadnej prawdziwej luki. PR 290: przebieg na wybranych testach, żadnej prawdziwej luki.
- Przed przeniesieniem kodu `game.ts` i `run.ts` narzędzie znalazło kilka zachowań bez testu (commit d3113c99b), stąd przenoszenie kodu w punkcie 1.
- Google psuje tylko zmienione linie i pokazuje wynik w przeglądzie kodu: https://arxiv.org/abs/2102.11378v2.
- Według `guidelines/testing.md` narzędzie psuje tylko fragment, który w całości mieści się w zakresie, stąd „cała instrukcja”.
- Zadanie nie zmienia gry, więc pomiar map nie jest potrzebny. Nie trzeba też uruchamiać narzędzia na całej symulacji; polecenie z punktu 3 wystarczy sprawdzić na jednym małym zakresie.
- Równolegle powstają potrawy kucharza, które zajmą nowe numery decyzji. To zadanie zmienia D-94 i nie potrzebuje nowego numeru.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-94, zmienia się: zakres, częstość, limit czasu i warunek pominięcia. Zostają: StrykerJS bez wtyczki typów, tylko `simulation`, wzorzec plików w konfiguracji, warunek dołączenia `browser-view`, zapis zakresu `od-do`.
- D-95 i niezmiennik `mutation-test-selection`, bez zmiany.
- D-73, bez zmiany: loop2 przyjmuje szablon the way z odstępstwami zapisanymi w decyzjach; to jest takie odstępstwo.

## Settlements to record

none

## Out of scope

- Zmiana zasad w the way i szablonu testów the way.
- Przyspieszanie samego narzędzia i testów.
