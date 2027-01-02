---
title: "loop2: powrót po długiej nieobecności mieści się w pięciu sekundach"
status: draft
created: 2027-01-02
updated: 2027-01-02
tags: [zadanie]
related: the author's notes of the project and of two earlier tasks
---

## Po co to

- **Jak jest dziś:** gracz, który wraca po 30 dniach z dwunastoma postaciami w pętlach na „Las — głębiej”, czeka od 5 do 13 sekund, aż gra policzy, co się działo. Ustalony limit to 5 sekund.
- **Kto to odczuwa:** gracz z wieloma pętlami po długiej przerwie, na telefonie mocniej niż na komputerze. Jedna postać po tygodniu czeka niecałe pół sekundy.
- **Co jeśli nic:** od 2027-01-02 tyle pętli mieści się w zapisie, więc gracz może do tego dojść.

# loop2: powrót po długiej nieobecności mieści się w pięciu sekundach

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Gracz, który wraca po 30 dniach z dwunastoma postaciami w pętlach na „Las — głębiej”, czeka dłużej niż ustalone 5 sekund, aż gra policzy, co się działo.
- Limit dotyczy komputera właściciela gry, mierzonego w Node; na telefonie ten sam powrót trwa dłużej.
- Od 2027-01-02 tyle pętli mieści się w zapisie gry, więc gracz może do tego dojść.

### To do

1. Gra liczy czas nieobecności szybciej, bo w pięciu miejscach symulacji, które próba wskazała, przestaje wykonywać zbędną pracę:
   - szukanie najbliższego pola do dojścia (`src/browser/sim/walk-targets.ts`, `nearestByWalking` i `campfireTarget`): gdy żadne pole nie pasuje albo pasuje to, na którym postać stoi, gra nie liczy dróg po całej mapie;
   - wybór reguły programu (`src/browser/sim/program.ts`, `judgeProgram`): znaki ✓ i ✗ przy warunkach powstają tylko tam, gdzie ktoś je czyta, a nie przy każdym wyborze czynności;
   - suma premii z kupionych gałęzi (`src/browser/sim/skills.ts`, `skillBonus`): przegląda gałęzie kupione przez postać, a nie wszystkie gałęzie gry;
   - lista noszonych ubrań i zbroi (`src/browser/sim/worn.ts`, `piecesOn`): powstaje bez list pośrednich;
   - liczenie zajętych miejsc (`src/browser/sim/places.ts`, `placesTaken`): powstaje bez list pośrednich.
2. Prośba o scalenie niesie dowód, że gra liczy dokładnie to samo co przed zmianą, co do wyniku każdego losowania:
   - `sweep` każdego programu wzorcowego na jego mapie, na ziarnach 1–500, przed zmianą i po niej, z identycznymi plikami wyniku, tak jak każe sekcja „A rebuild of the simulation” w `.claude/skills/loop2-balance/SKILL.md`;
   - pełny `sweep` idzie na tym komputerze, tylko przez wspólną kolejkę, bo istniejący przebieg na GitHubie (`.github/workflows/measure-progression.yml`) uruchamia wyłącznie `progression`: `python .runs/heavy/heavy.py -- <polecenie>`;
   - porównanie całego wyniku nadrabiania 30 dni (stan gry i zdarzenia) przed zmianą i po niej, dla każdego układu z tabeli w Context.
3. Prośba o scalenie niesie czasy nadrabiania z kodu sprzed zmiany i po niej, mierzone na przemian, po 5 powtórzeń, dla każdego układu z tabeli w Context.
4. Uzasadnienia D-247 i D-239 dostają nowe czasy w miejsce dzisiejszych:
   - nowym kodem mierzy się każdy układ, którego czas te wpisy dziś podają, także „Las” z pętlami, które mogą zginąć, „Las” pół na pół i jedną postać po 8 godzinach, 7 i 30 dniach, żeby czasy sprzed zmiany i po niej nie stały obok siebie;
   - wystarcza jedna seria, mediana 5 powtórzeń, a wpis mówi dalej, że ten komputer bywał do około dwóch razy wolniejszy, jako wcześniejszą obserwację;
   - D-247 przestaje mówić, że limit jest przekroczony.

### Acceptance criteria

- Mediana czasu nadrabiania 30 dni przez 12 postaci jest najwyżej 5 sekund w każdym układzie z tabeli w Context, na komputerze właściciela gry, w Node, bez innej ciężkiej pracy obok.

### Questions to settle

- Czy zadanie kończy się na tanich zmianach z próby, czy idzie dalej?
  - Answer: Kończy się na pięciu miejscach z próby.
  - Not chosen:
    - dodatkowo zapamiętywać, co postać umie — najwyżej około 14 % pozostałego czasu, bez próby; pamięć podręczna zwróci zły wynik, jeśli ktoś zapomni ją odświeżyć
    - liczenie w tle z postępem albo zmiana limitu — osobny projekt ekranu albo słabszy cel, a limit da się spełnić bez tego
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-02, „1 a, 2 a, 3 a”
- Czy limitu 5 sekund pilnuje odtąd test?
  - Answer: Nie, zostaje jak dziś: czas mierzy ten, kto zmienia liczenie gry.
  - Not chosen:
    - test z dużym zapasem — wydłuża każde sprawdzenie, a złapie tylko duże spowolnienie; maszyna sprawdzająca jest inna niż komputer, którego dotyczy limit
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-02, „1 a, 2 a, 3 a”

## Context

- Zlecenie: doradca dnia w imieniu Mariusza, 2027-01-02, 13:44, niepotwierdzone przez Mariusza. Każe zacząć od profilu i małej próby, a większe drogi porównywać tylko wtedy, gdy tanie zmiany nie wystarczą.
- Próba z 2027-01-02, commit `a42951e35`, Intel Core i7-12700H, Node, mediana 5 powtórzeń, stary i nowy kod na przemian, 12 postaci, 30 dni:

  | Mapa i program | Układ | Dziś | Po próbie |
  |---|---|---|---|
  | Las — głębiej, `forestDeepBest` | wszystkie w pętlach, które nie giną | 5,5 s | 2,2 s |
  | Las — głębiej, `forestDeepBest` | wszystkie w pętlach, które mogą zginąć | 4,9 s | 1,9 s |
  | Las — głębiej, `forestDeepBest` | sześć w pętlach, sześć przy pracy w obozie | 2,8 s | 1,4 s |
  | Las, `forestBest` | wszystkie w pętlach, które nie giną | 3,6 s | 1,6 s |
  | Las, `forestBest` | wszystkie przy pracy w obozie | 1,5 s | 1,0 s |

- Ten sam komputer liczył ten sam kod raz nawet dwa razy wolniej (prośba 350: 12,9 s i 6,8 s). Przy takim spowolnieniu najdłuższy układ po próbie zająłby około 4–4,5 s; to szacunek, nie pomiar.
- Próba dała ten sam wynik co kod sprzed zmiany: nadrabianie 10 dni w pięciu układach z tabeli i w pętlach na Zboczu (`slopeStoneKeeper`) oraz `sweep` czterech programów na ziarnach 1–200, trzech z nich z kupionymi gałęziami. Przeszły też wszystkie 4654 testy z `tests/sim`. Reszty testów i pełnego dowodu z To do 2 próba nie objęła.
- Zmiana z próby leży w `.runs/szybsze-nadrabianie/proba.diff` (względem commita `a42951e35`), niezacommitowana także w katalogu roboczym `.runs/worktrees/szybsze-nadrabianie-proba`, skrypt czasu w `measure-away.mjs`, a porównania wyniku w `same.mjs` obok. To materiał próby, nie gotowy kod; skrypty nie wchodzą do repozytorium, a prośba o scalenie podaje sposób pomiaru.
- Układy z tabeli buduje `measure-away.mjs` i cykl bierze je stamtąd bez zmian. Postacie nie mają w nich kupionych gałęzi ani sprzętu, tak jak w pomiarach, na których stoi D-247.
- Próbny `sweep` „Las — głębiej” szedł bez rzeczy z listy „Zabierz”, więc nie jest wzorem pełnego dowodu; flagi podaje sekcja „A rebuild of the simulation”.
- Próba ruszała też `clothingWarmthLeft` w `src/browser/sim/enchanting.ts`, ale zysku nie było widać (2,1 s z tą zmianą, 2,2 s bez niej), a zmiana kodu zaklętych rzeczy wymaga dwóch pełnych pomiarów balansu, więc zadanie tego pliku nie rusza.
- Po próbie najdroższa z pozostałych rzeczy to układanie od nowa, co postać umie, przy każdej minucie każdej pętli (`programOf` w `src/browser/sim/game.ts`): około 14 % czasu, który został.
- Tabele danych gry czyta się przy każdym wywołaniu, bo przyrząd balansu podmienia je w pamięci; zapamiętanie czegoś przy wczytaniu pliku zepsułoby ten przyrząd.
- Pomiary, od których zadanie się zaczęło: https://github.com/mariusznazar/loop2/pull/350, część „Measurements”.
- Gdyby cykl potrzebował nowej decyzji, numeruje ją od D-1710.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-247: „The catch-up of 12 characters over 30 days takes at most 5 seconds on the computer of the product's owner, in Node, and work that does not fit in that returns to the human with the measurement and a question instead of raising the limit by itself.” Zadanie spełnia to zdanie i go nie zmienia; zmienia czasy w uzasadnieniu.
- D-239: „An earning loop goes one game minute per real minute, and the speed control does not reach it, while a manual map run may be fast-forwarded.” Zdanie zostaje; zmieniają się czasy w uzasadnieniu.
- D-240: „The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242).” Zostaje: kolejność liczenia się nie zmienia.
- D-242: „The open game and the catch-up pass the game minutes of earning loops through one shared computation.” Zostaje: nadrabianie nie dostaje własnych, osobnych reguł.
- D-300: „✓ in `positive` stands beside each condition of the closed list that holds now and ✗ in `text-label` beside each that does not, as the function of the simulation that picks the rule gives it”. Zostaje: znaki na ekranie daje nadal ta sama funkcja.

## Settlements to record

Candidates: 0 shown, 0 accepted — 2027-01-02

none

## Out of scope

- Zasady gry, liczby balansu i zapis gry.
- Liczenie w tle z widocznym postępem i zmiana limitu 5 sekund: próba mieści się w limicie bez nich.
- Osobny limit czasu dla telefonu.
