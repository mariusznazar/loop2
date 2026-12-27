---
title: "Nieobecność liczona razem — po powrocie kilka postaci w pętlach jest tam, gdzie byłyby przy otwartej grze"
status: draft
created: 2026-12-27
updated: 2026-12-27
tags: [zadanie]
related: the project's note, its plan, its definition and the furnace task's note
---

# Nieobecność liczona razem — po powrocie kilka postaci w pętlach jest tam, gdzie byłyby przy otwartej grze

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — nieobecnosc-razem
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 1): „Po powrocie do gry kilka postaci w pętlach jest dokładnie tam, gdzie byłyby przy grze otwartej cały czas: rzecz, którą jedna przyniosła do skrzynki, druga bierze w tej samej kolejności minut, a prośba o scalenie podaje zmierzony czas doliczania po długiej przerwie.”
- Dziś gra po powrocie dolicza czas jednej postaci po drugiej, każdej od razu do końca. Postać niżej na liście może więc wziąć ze skrzynki rzecz, zanim przy otwartej grze by tam trafiła, a ostatnie wskrzeszenie dostaje postać wyższa na liście, nawet gdy zginęła później.
- Na tym stoi praca w obozie (zadanie 3 planu): kucharz ma gotować, a inni jeść na bieżąco.

### To do

1. Doliczanie nieobecności daje ten sam stan postaci, ich pętli, skrzynki i wskrzeszeń co gra otwarta przez te same minuty. Zdarzenia idą w kolejności minut, a w jednej minucie w kolejności postaci na liście gracza. Dotyczy to też ostatniego miejsca w skrzynce i ostatniego wskrzeszenia: dostaje je ta postać, która była wcześniej w czasie.
2. Raport po powrocie zostaje w dzisiejszym kształcie: jeden wiersz na pętlę, z minutami, z tym, co ta postać sama włożyła do skrzynki i z niej wzięła, ze zużytym wskrzeszeniem i ze stanięciem pętli po śmierci.
3. Testy, które trzymają dawną kolejność „jedna postać po drugiej”, trzymają nową. Porównanie doliczania z otwartą grą obejmuje postacie, które spotykają się przy skrzynce i przy wskrzeszeniach.
4. Prośba o scalenie podaje zmierzony czas doliczania dla 1, 3 i 12 postaci po 8 godzinach oraz po 1, 7 i 30 dniach, przed zmianą i po niej, na tym samym komputerze, na mapach Las (`forestBest`) i Las — głębiej (`forestDeepBest`). Mierzy się samo doliczanie w Node, medianą z 5 powtórzeń, z tego samego stanu początkowego opisanego w prośbie. Przy każdym czasie stoi liczba pętli, które doszły do końca, i suma policzonych minut postaci, bo przed zmianą i po niej mogą stawać inne pętle. Osobno, jako informację bez limitu, prośba podaje czas doliczania w przeglądarce ze spowolnionym procesorem, jako przybliżenie telefonu, z podanym spowolnieniem. Tak samo bez limitu prośba podaje czas 12 pętli, które przez całe 30 dni nie stają po śmierci, np. na łatwej mapie albo z zapasem wskrzeszeń; gdy wyjdzie dużo dłuższy, cykl opisuje to w prośbie w „For you to decide”.
5. Otwarta gra i doliczanie idą przez jedno wspólne liczenie. Gdy otwarta gra nadrabia wiele minut naraz, np. po uśpieniu komputera, robi to tak samo szybko jak doliczanie, a jej wynik się nie zmienia: te same stany, zdarzenia i ich kolejność co dziś. Test porównuje wspólne liczenie z liczeniem minuta po minucie na kilku postaciach ze wspólną skrzynką.
6. Fundament mówi o nowej kolejności: wpisy i ich części wymienia *Decisions in play*.

### Acceptance criteria

- Tryby `loop` i `campaign` przyrządu balansu, które używają doliczania z gry dla jednej postaci, dają na tych samych ziarnach i flagach wynik identyczny przed zmianą i po niej.
- Doliczanie 12 postaci po 30 dniach trwa najwyżej 5 s na komputerze Mariusza, w Node, na obu mapach z punktu 4.
- Otwarta gra przy zwykłym odświeżaniu, gdy mija najwyżej jedna minuta pętli, nie zwalnia: prośba o scalenie pokazuje czas takiego odczytu przed zmianą i po niej.

### Questions to settle

- 1. Czy doliczanie ma limit czasu, czy wystarczy podać pomiar?
  - Answer: Ma: 12 postaci po 30 dniach najwyżej 5 s na komputerze Mariusza, w Node. Gdy zadanie 3 albo 11 planu się w tym nie zmieści, wraca z pomiarem i pytaniem, a nie podnosi limitu samo.
  - Not chosen:
    - Sam pomiar, bez limitu — wolna wersja, 26 s stojącej strony, spełniłaby opis zadania.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „1 a: 5 s dla 12 postaci po 30 dniach na jego komputerze, w Node. Zapisz, że gdy zadania 3 albo 11 się w tym nie zmieszczą, wracają z pomiarem i pytaniem, a nie podnoszą limitu same.”
- 2. Co gracz widzi, gdy doliczanie trwa dłużej niż chwilę?
  - Answer: Nic nowego, jak dziś: strona stoi, a potem pokazuje raport. To stan domyślny; pytanie dostał Mariusz i jeśli wybierze napis, doradca dnia da znać.
  - Not chosen:
    - Napis w rodzaju „Doliczam czas, gdy cię nie było…” — nowy stan ekranu z testami, a przy krótkiej przerwie napis mignie.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „wpisz a jako stan domyślny (bez zmian względem dziś), a jeśli wybierze b, dam znać”
- 3. Czy przyspieszyć tak samo otwartą grę, która po uśpieniu komputera nadrabia wiele minut naraz?
  - Answer: Tak, jedno wspólne liczenie dla obu. Wynik jednej postaci i wyniki przyrządu balansu się nie zmieniają, a otwarta gra przy zwykłym odświeżaniu nie zwalnia.
  - Not chosen:
    - Ruszyć tylko doliczanie po wczytaniu — zostają dwa sposoby, które muszą dawać to samo, i pilnują tego tylko testy.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „3 a: jedno wspólne liczenie.”

- Przyjęcie dokumentu: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, wersja sha256 8627b7b305a7: „a, przyjmuję cały dokument w wersji 8627b7b305a7, razem z oboma zdaniami do fundamentu (D-247 i D-242)”, z dopiskiem o 12 pętlach, które nie stają (To do 4), i o ścieżce skryptów próbnych (*Context*).

## Context

- Kod czytany na `main` przy 7f5d6658. Doliczanie to `catchUp`, a otwarta gra to `passLoops`, oba w `src/browser/sim/loop.ts`; wywołuje je `src/browser/view/clock.ts`.
- `passLoops` już dziś liczy minutę po minucie, w minucie według listy postaci, więc jest wzorcem wyniku.
- W tym zadaniu postacie w pętlach spotykają się tylko na końcach przejść: przy skrzynce i przy wskrzeszeniach. Między końcami przejścia liczą się niezależnie.
- Próba z 2026-12-27, Node 24.17 na komputerze Mariusza, jednorazowe pomiary, kod gry zbudowany 2026-12-26. Skrypty próbne leżą poza gitem w `.runs/project-refinement/nieobecnosc-razem/`: `time.mjs` (dziś i minuta po minucie) i `queue.mjs` (końcami); nie wchodzą do repozytorium. „Końcami” znaczy: każde przejście liczone od razu do swojego końca, a końce brane w kolejności minut i listy.

  | Mapa i program | Postacie | Dni | Dziś | Minuta po minucie | Końcami |
  |---|---|---|---|---|---|
  | Las, `forestBest` | 3 | 7 | 0,3 s | 3,6–5,3 s | 0,5 s |
  | Las, `forestBest` | 12 | 7 | 0,4 s | 10,5–14,2 s | 1,0 s |
  | Las, `forestBest` | 12 | 30 | 0,7 s | 26,5 s | 2,1 s |
  | Las, `forestBest` | 12 | 365 | nie mierzono | nie mierzono | 11,9 s |
  | Las — głębiej, `forestDeepBest` | 12 | 7 | 1,2 s | 14,0–17,3 s | 1,6 s |
  | Las — głębiej, `forestDeepBest` | 12 | 30 | 2,4 s | 26,3 s | 2,6 s |

  - „Końcami” i „minuta po minucie” dały identyczny stan drużyny i pętli we wszystkich czterech porównaniach (obie mapy, 3 i 12 postaci, 7 dni). Raportu próba nie porównywała.
  - Część pętli staje po śmierci bez wskrzeszenia, więc dłuższe przerwy liczą mniej postaci, niż mówi kolumna. Dziś i po zmianie stają też inne pętle, więc czasy nie dotyczą tej samej liczby minut.
  - Telefonu nikt nie mierzył.
- Podczas doliczania strona stoi: liczy je jednym ciągiem ostatni krok budowania gry (`store.catchUp()` w `src/browser/view/game-view.ts`).
- **Praca obok pieca** (the furnace task's document). Pliki pieca są przewidziane z jego opisu, bo jego kodu jeszcze nie ma.
  - Zapis gry: piec dodaje do stanu przejścia stan pieca, więc zmienia `src/browser/sim/types.ts`, `src/browser/sim/saved-game.ts`, czytniki starszych zapisów i podnosi `SAVED_GAME_VERSION` (dziś 34). To zadanie kształtu zapisu nie zmienia i wersji nie podnosi: wiersz raportu ma już wszystkie potrzebne pola. Gdyby cykl uznał nowe pole za konieczne, zatrzymuje się i pyta doradcę dnia, zanim podniesie wersję.
  - Wspólne na pewno: `foundations/decisions.md`. To zadanie zmienia D-240, D-242, D-246, D-247 i D-190, a piec dopisuje swoje decyzje i zmienia D-479 i D-956, więc to inne wpisy. W `foundations/invariants.md` to zadanie zmienia tylko `catch-up-state`.
  - Tylko tutaj: `src/browser/sim/loop.ts` i `tests/sim/catch-up.test.mjs`. Opis pieca nie wymaga zmiany żadnego z nich.
  - Możliwe wspólne: testy pętli z całym stanem przejścia, np. `tests/sim/pieces-transfer.test.mjs` i `tests/sim/gear-transfer.test.mjs`.
  - Jak uniknąć konfliktu (zasada przyjęta przez doradcę dnia, 2026-12-27): osobne gałęzie i katalogi robocze. To zadanie nie porządkuje `types.ts`, `saved-game.ts` ani `run.ts`. Gałąź, która scala się druga, najpierw bierze `main`, uruchamia wszystkie testy i nadaje nowym decyzjom wolne numery. Jeśli drugi jest piec, sprawdza też, że palący się piec przechodzi doliczanie tak samo jak otwartą grę.
- Trwające zadanie `wygodniejsze-pisanie-programu` zmienia z plików tego zadania tylko `foundations/decisions.md`.

## Questions carried to cycle

- Sposób liczenia, który daje kolejność minut bez kosztu z kolumny „Minuta po minucie”; próba „końcami” jest wskazówką, nie nakazem.

## Human actions

none

## Decisions in play

Definicja the project's definition, odcisk 92e91abc. Wpisy D-240 i `catch-up-state` realizują zadania 1, 3 i 11, a przypisane jest do nich 11; to zadanie zapisuje część, którą jego kod czyni prawdziwą (WAY-126), a jej znaczenie Mariusz przyjmuje przy scaleniu.

- D-240 — When and how is the time away computed? — zmienia się. Tekst z definicji:
  > The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242). Each character finds in the chest, in the stores of the camp and at the campfire of the camp what the game minutes before and the characters earlier on the list left there. Of two deaths for the last use of the resurrection the earlier in real time takes it, and in one game minute that of the character earlier on the list.
  - Prawdziwe po tym zadaniu: całość bez słów „in the stores of the camp and at the campfire of the camp”, bo obozu jeszcze nie ma.
  - Uzasadnienie i odrzucone drogi bierze się z definicji, z tym samym zastrzeżeniem: zdanie o kucharzu nie wchodzi jako stan obecny, a powodem prawdziwym już dziś jest spotkanie postaci przy skrzynce i przy wskrzeszeniach. Odrzucone zostają serwer i liczenie postaci po jednej do końca, a przyjętym kosztem dłuższe doliczanie.
  - Znika dzisiejsze odrzucenie „the last use of the resurrection going to the character that died first in real time”, bo staje się regułą, oraz zdania „Accepted with it” o kolejności listy i o wyjątku w `catch-up-state`.
- `catch-up-state` — zmienia się. Tekst z definicji:
  > For the same starting game state and real-time inputs, every character, the chest, the stores and the campfire of the camp and the resurrection have the same state after catch-up as after the game runs without a break over the same game minutes.
  - Prawdziwe po tym zadaniu: całość bez „the stores and the campfire of the camp”.
- D-242 — Which clock drives an earning loop? — reguła zostaje:
  > In the open game a reading passes its game minutes one after another, within each game minute the characters in the team's order, however many game minutes it brings; […]
  - Dochodzi zdanie z wiersza 2 *Settlements to record*.
  - Uzasadnienie i *Rejected* przestają mówić, że doliczanie może się różnić od otwartej gry i że liczenie razem jest naruszeniem D-240.
- D-246 — What does the player read after being away? — reguła zostaje (jeden wiersz na pętlę, własna zmiana skrzynki każdej postaci); poprawia się zdanie uzasadnienia „Each character counts its own change, which the catch-up taking characters one at a time gives.”
- D-247 — When is time away computed, and how much? — reguła zostaje:
  > The catch-up computes all the missed game minutes, and the game sets no upper bound on them. […]
  - Dochodzi zdanie z wiersza 1 *Settlements to record*.
  - Uzasadnienie dostaje nowy pomiar w miejsce „from 0.001 ms for a game minute […] to 0.011 ms”: czas jednej minuty jednej postaci i czas doliczania 12 postaci po 30 dniach. Zdanie „the page stands for some seconds per character” zostaje tylko, jeśli zgadza się z pomiarem.
- D-190 — What does a character's death take? — reguła zostaje; z uzasadnienia znika „the catch-up gives the last use to the character earlier on the list (D-240)”.
- D-239 — How fast does the earning loop go? — bez zmiany: minuta gry na minutę rzeczywistą.
- D-206 — What happens to a saved game state of another version? — bez zmiany: kształt zapisu zostaje.
  > The version rises with every change of the shape, and also with a change that leaves the shape as it is but after which an older document describes a game the rules no longer make, in which something new would never come to the player.
- Niezmienniki, które zostają prawdziwe: `catch-up-minutes`, `catch-up-death-moment`, `minute-span-split`, `loop-practice-payment`, `trip-transfer`, `instrument-game-agreement`.

## Settlements to record

Candidates: 3 shown, 2 accepted — 2026-12-27

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Doliczanie 12 postaci po 30 dniach trwa najwyżej 5 s na komputerze Mariusza, w Node, a praca, która się w tym nie mieści, wraca z pomiarem i pytaniem, zamiast sama podnieść limit. | sentence of D-247 | pytanie 1, doradca dnia, niepotwierdzone przez Mariusza | że wystarczy podać czas, choćby 26 s |
| 2 | Otwarta gra i doliczanie nieobecności idą przez jedno wspólne liczenie. | sentence of D-242 | pytanie 3, doradca dnia, niepotwierdzone przez Mariusza | że zostają dwa osobne sposoby liczenia, zgodne tylko dzięki testom |

## Out of scope

- Praca w obozie, ognisko i spiżarnia w doliczaniu (zadania 3 i 11 planu).
- Napis albo inny znak, że trwa doliczanie (pytanie 2).
- Pełny pomiar balansu map: robi go zadanie 15 planu.
