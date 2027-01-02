---
title: "loop2: zmierzyć grę na nowo po projektach 3, 6 i 7"
status: draft
created: 2026-12-22
updated: 2027-01-01
tags: [zadanie]
related: "the author's note of the project Loop"
---

## Po co to

- **Jak jest dziś:** kilka decyzji podaje pomiary starszej gry. Według przeglądu zapis mieści już tylko 6–7 pętli zarobkowych.
- **Kto to odczuwa:** gracz z wieloma pętlami: za duży zapis przestaje się zapisywać, a gra to mówi.
- **Co jeśli nic:** następna decyzja o wielkości zapisu stanie na złych liczbach.

# loop2: zmierzyć grę na nowo po projektach 3, 6 i 7

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Decyzje o zapisie gry i o nadrabianiu nieobecności podają liczby z gry z listopada i grudnia, więc następna decyzja o wielkości zapisu albo o szybkości stanęłaby na złych liczbach.
- Gracz odczuwa je wprost: za duży zapis przestaje się zapisywać, a długa nieobecność każe czekać przed Siedzibą.

### To do

Wszystkie pomiary biegną na jednym commicie po scaleniu the task of the balance of project 6, a decyzje podają datę pomiaru i warunki, w których powstał.

1. **Pierwsze przejście nowego konta.** Zmierzyć, na ilu z 300 ziaren testu `tests/sim/new-account-first-pass.test.mjs` nowe konto przechodzi „Skraj lasu”.
   - Wynik 289 albo wyższy wchodzi do testu i do niezmiennika `new-account-first-pass`.
   - Przy wyniku niższym liczba zostaje, dopóki doradca dnia nie odpowie na pytanie o jej obniżenie; reszta zadania idzie dalej.
   - Test wypisuje zawsze wynik obu kont, nowego i tego, które odkryło wszystko, także gdy przechodzi.
   - D-404 jest wycofana. Komentarz testu podaje oba wyniki z datą i powód różnicy, a w miejsce obu odwołań do D-404 nie wchodzi inny numer. Niezmiennik w *Derives from* ma D-121 i D-397: porażka na pierwszej mapie ma znaczyć błąd programu.
2. **Wielkość zapisu.** Zmierzyć bajty UTF-8 całego zapisu, który gra wysyła na serwer, i policzyć wprost, ile pętli mieści się w 65 536 B.
   - Mapy: „Las”, „Las — głębiej”, „Zbocze” i ta, na której zapis jednej pętli jest największy. Gdy największy zapis daje jedna z trzech pierwszych, czwartej nie ma. Porównuje się mapy, które mają program wzorcowy i pozwalają puścić pętlę.
   - Program każdej mapy to jej najlepszy program wzorcowy według skilla `loop2-balance`; wszystkie pętle mają ten sam. Zapis jednej pętli to mediana z ziaren 1–100 w minucie 300, z przejść, które jej dożyły, a opis podaje ich liczbę.
   - Konto zaawansowane: wszystko odkryte, wszystkie mapy przejścia, 7 postaci z wprawą i ubiorem najlepszego programu mierzonej mapy, a w skrzynce po jednym stosie każdej rzeczy. Nie ma ręcznego przejścia, a raport nieobecności jest pusty. Dla porównania z dawnymi liczbami ten sam rachunek na koncie jak w D-208: wszystko odkryte, tylko tyle postaci, ile pętli, puste skrzynka i ubiór.
   - Każda mapa dwa razy: bez podróży i z największą podróżą, jaką mierzy `tests/sim/journey-size.test.mjs` (1800 minut).
   - Na koncie zaawansowanym wystarcza 6 pętli i siódma postać w największej podróży, na każdej z tych map. Przy mniejszej liczbie prośba o scalenie podaje wynik i pyta, czy odchudzić zapis; poprawione liczby wchodzą mimo to.
   - Opis prośby podaje też, które części zapisu zajmują najwięcej miejsca na jedną pętlę i na całe konto, bo Mariusz docelowo chce prowadzić więcej niż 6 pętli.
   - Opis prośby podaje też, ile pętli mieści się bez podróży i ile postaci naraz może dziś mieć gracz (D-208 nie stawia limitu pętli; czy limit postaci jest w kodzie, sprawdza to zadanie).
   - W *Rationale* D-208 nowe liczby, także wielkość samej siedziby, zastępują stare dla wszystkich mierzonych map, z podróżą i bez, na obu kontach.
   - W *Rejected* D-207 „about 9.8 KB each, about 157 KB together” zastępuje osobny pomiar: zapis z jedną postacią na ręcznym przejściu „Las” w minucie 300 i 16 takich zapisów.
3. **Nadrabianie nieobecności.** Zmierzyć w Node na komputerze Mariusza medianę z 5 powtórzeń dla 12 postaci po 30 dniach, na „Las” i „Las — głębiej”, w czterech układach: wszystkie w pętlach, które na nic nie czekają i nie giną; wszystkie przy pracy w obozie, której nic nie zatrzymuje; sześć w takich pętlach i sześć przy takiej pracy; wszystkie w pętlach, które mogą zginąć. Do tego jedna postać w niegnącej pętli po 8 godzinach, 7 i 30 dniach na obu mapach: czas całości i czas jednej minuty.
   - Warunki są jak w pomiarze z https://github.com/mariusznazar/loop2/pull/280, żeby liczby dało się porównać: `git show 8a481df6:docs/task-cycles/nieobecnosc-razem/reports/measure.mjs`. Programy to `forestBest` i `forestDeepBest`, niegnące pętle mają niewyczerpane wskrzeszenia, a pętle, które mogą zginąć, 3 wskrzeszenia.
   - Nowe liczby zastępują stare w *Rationale* D-247, a w *Rationale* D-239 wynik zastępuje „was expected to catch up a week of absence in about a second”.
   - Gdy któryś układ przekracza 5 s, opis prośby podaje wynik i części liczenia, na które idzie najwięcej czasu, i pyta, czy założyć zadanie o przyspieszeniu. Limit i kod liczenia się nie zmieniają.

### Acceptance criteria

- Opis prośby podaje commit, komputer, polecenie i warunki każdego pomiaru tak, że da się go powtórzyć.
- Skrypty pomiarów leżą w zapisie cyklu, do którego prowadzi opis prośby, a nie na `main`.
- W `src/` nie zmienia się nic.

### Questions to settle

- 1. Co robimy, gdy nadrabianie nieobecności dalej trwa ponad 5 s?
  - Answer: a — to zadanie mierzy i wskazuje, na co idzie czas, a przyspieszenie jest osobnym zadaniem. Słaby punkt: limit zostaje przekroczony do tamtego zadania.
  - Not chosen:
    - b — przyspieszyć od razu — nieznany zakres w głównym liczeniu gry i dowód, że wyniki się nie zmieniły
    - c — podnieść limit do 10 s — zmienia D-247 i nie pomaga graczowi
  - Source: doradca dnia za Mariusza, 2027-01-01: „1 a”; niepotwierdzone przez Mariusza
- 2. Ile pętli naraz ma się mieścić w zapisie?
  - Answer: b — 6 pętli razem z największą podróżą. Mariusz prowadzi dziś mniej niż 6, a docelowo chce więcej, więc opis prośby mówi też, co najbardziej ogranicza większą liczbę.
  - Not chosen:
    - a — 4 pętle razem z największą podróżą — założenie bez oparcia
    - c — bez progu — ocena dopiero przy prośbie o scalenie
  - Source: doradca dnia za Mariusza, 2027-01-01: „2 b […] Gdy zapis się nie mieści, gracz traci postęp, a fałszywy alarm kosztuje tylko jedno pytanie”; Mariusz, 2027-01-01: „obecnie nie dochodzę do 6, ale docelowo na pewno będzie więcej kiedyś”
- 3. Czy przyspieszenie testów na GitHubie zostaje w tym zadaniu?
  - Answer: nie, niesie je the task that brings the tests back to about 12 minutes.
  - Not chosen:
    - zostawić tutaj — każda zmiana czeka po ok. 20 minut, aż skończą się balans i to zadanie
    - nic nie robić — czas dalej rośnie
  - Source: doradca dnia za Mariusza, 2027-01-01: „3 a”; niepotwierdzone przez Mariusza
- 4. Co z decyzją D-404?
  - Answer: a — zmierzyć raz, liczbę trzymają test i niezmiennik, a D-404 wycofać. Słaby punkt: znika jedyny wpis, który każe wrócić do tej liczby po zmianie balansu.
  - Not chosen:
    - b — zostawić D-404 z nową liczbą — obowiązek sprawdzania po każdym balansie, o którym nikt nie przypomina
  - Source: doradca dnia za Mariusza, 2027-01-01: „4 a […] gdy wynik wyjdzie poniżej 289, pytanie idzie do mnie przed obniżeniem liczby”; niepotwierdzone przez Mariusza
- 5. Czy wypadają punkty o krótkim pomiarze map i o 8 wątkach?
  - Answer: a — oba wypadają.
  - Not chosen:
    - b — zmierzyć jeszcze raz — zajmuje komputer na długo, a krótki pomiar od https://github.com/mariusznazar/loop2/pull/293 można liczyć na GitHubie i 8 wątków nie jest wolniejsze od 19 (14 wobec 13 porcji na sekundę, skill `loop2-balance`, „Timing”)
  - Source: doradca dnia za Mariusza, 2027-01-01: „5 a”; niepotwierdzone przez Mariusza
- 6. Na jakim koncie sprawdzać próg 6 pętli?
  - Answer: a — konto zaawansowane, a konto jak w dawnym pomiarze obok, tylko do porównania. Słaby punkt: skład konta ułożył agent, a próg łatwiej na nim przekroczyć.
  - Not chosen:
    - b — konto jak w dawnym pomiarze, z pustą skrzynką i ubiorem — wynik lepszy niż u prawdziwego gracza, może ukryć kłopot
  - Source: doradca dnia za Mariusza, 2027-01-01: „1 a”; niepotwierdzone przez Mariusza

## Context

- Cały opis przyjął 2027-01-01 doradca dnia za Mariusza; niepotwierdzone przez Mariusza.
- Zadanie rusza po scaleniu the task of the balance of project 6, bo ten zmienia liczby map, po których chodzą pętle.
- https://github.com/mariusznazar/loop2/pull/291: dwanaście pętli, które nigdy nie czekają, nadrabiało 30 dni w 6–7,5 s, tak samo na bazie tamtej zmiany. https://github.com/mariusznazar/loop2/pull/284: 2,5–3,0 s na „Skraj lasu”, a obóz 1,7–2,2 s.
- https://github.com/mariusznazar/loop2/pull/332: pełny dokument testowy bez podróży 38 293 B, z najgorszą podróżą 52 479 B.
- Przegląd z 2026-12-22 zmierzył 7 pętli na „Las” i po 6 na „Las — głębiej” i „Zbocze”, bez podróży. Jego skrypt pomiaru nie jest w repozytorium.
- Warunek „zapis mierzyć po wytwarzaniu rzemieślnika” jest spełniony: wytwarzanie jest już na `main`.
- Materiał: the author's note of the review of the foundation, F-32–F-34; the author's note with the critique of the decisions, punkt 26.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Nowe decyzje, jeśli będą potrzebne, dostają numery od D-1665 do D-1669.

- D-404, wycofana: „the map Skraj lasu is solved on at least 289 of the 300 seeds that the test names; the figure is the measurement the human accepted on 2026-11-14 and is to be revised when the balance is worked on”.
- D-208, zmieniają się liczby w *Rationale*: „under 64 KiB (65 536 bytes) 12 earning loops fit on Las (13 come to 67 272 bytes) and 9 on „Las — głębiej” (10 come to 66 675 bytes)”. Zdania wiążące zostają.
- D-207, zmieniają się liczby w *Rejected*: „up to 16 saves of about 9.8 KB each, about 157 KB together”. Zdania wiążące zostają.
- D-239, zmienia się zdanie w *Rationale*: „an earning loop of short map runs was expected to catch up a week of absence in about a second”.
- D-247, zmieniają się liczby w *Rationale*; zostaje: „The catch-up of 12 characters over 30 days takes at most 5 seconds on the computer of the product's owner, in Node, and work that does not fit in that returns to the human with the measurement and a question instead of raising the limit by itself.”
- D-121 i D-397, bez zmian; źródła niezmiennika `new-account-first-pass`. *Rationale* D-397: „so a loss on the first map has to mean a fault in the program”.
- Niezmiennik `new-account-first-pass`, zmienia się liczba i pole *Derives from*: „solves the map on at least 289 of 300 seeds that its test names”.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2027-01-01

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Liczbę przejść nowego konta na „Skraj lasu” trzymają test i niezmiennik, a D-404 jest wycofana bez następcy. | decision | pytanie 4 | poprawiona liczba w D-404 i dalszy obowiązek jej sprawdzania |

## Out of scope

- Pełny pomiar map; niesie go the task of the balance of project 6.
- Odchudzenie zapisu i przyspieszenie nadrabiania; najwyżej osobne zadania po wyniku.
- Czas testów i testy padające losowo; niesie je the task that brings the tests back to about 12 minutes.
