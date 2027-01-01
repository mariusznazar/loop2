---
title: "loop2: próby podróży — lepszy program dochodzi dalej, a przeciwnicy w końcu zatrzymują postać"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: the project's notes in the author's backlog
---

# loop2: próby podróży — lepszy program dochodzi dalej, a przeciwnicy w końcu zatrzymują postać

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — proby-podrozy
Defect introduced by: none

## Description

### Need

- Liczby przeciwników podróży są policzone na kartce i nikt nimi jeszcze nie grał. Nie wiadomo więc, czy lepszy program naprawdę prowadzi postać dalej i czy podróż ma granicę, którą stawiają przeciwnicy.
- Gracz ma po każdym powrocie albo śmierci postaci chcieć poprawić program i dojść dalej. Działa to tylko wtedy, gdy o odległości decyduje program, a nie los.

### To do

1. **Próby skryptem.** Jednorazowy skrypt gra podróże na zasadach gry, tymi samymi funkcjami, których używa gra, i dla każdej podróży zapisuje: „Najdalej w tej podróży”, minutę końca, co zabiło postać i na którym kafelku.
   - Skrypt służy tylko do ustawienia liczb startowych. Nie wchodzi do repozytorium ani do przyrządu do balansu i nie jest warunkiem scalenia.
   - Skrypt i wyniki leżą w `.runs/proby-podrozy/`, w głównej kopii repozytorium, i zostają tam po zadaniu.
   - Ziarna światów dzieli się na części puszczane obok siebie, tak żeby nie przeciążyć komputera.
   - Podróż, która trwa dłużej niż 3600 minut gry, skrypt przerywa i liczy jako przeżytą.
2. **Cztery pary „postać i program”.**
   - Postać świeża: mag z tym, co dały mapy do „Las — głębiej” włącznie. Postać rozwinięta: mag z tym, co dały wszystkie mapy maga. Wprawę, gałęzie i rzeczy dostają tak, jak przyrząd do balansu buduje postać na mapę (D-438); ostatnią mapę wliczoną w postać skrypt dolicza sam, gdy przyrząd nie ma mapy po niej.
   - Oba programy grają tą samą postacią, z tymi samymi gałęziami, wyposażeniem i plecakiem, dobranymi pod rozsądny program, więc różni je tylko program.
   - Oba programy idą „Wędruj — dalej od obozu” i nie zawracają. Byle jaki je, rozpala ogień i kopie w walce. Rozsądny dodatkowo odskakuje, bije bronią, opatruje się, pilnuje zapasów i używa czarów: „Otul” na mróz i „Podmuch”, gdy walka idzie źle, z zachowaną rezerwą energii natury. Każdy używa tylko tego, co jego postać ma i umie.
   - Programy ustala się przed pierwszą rundą i nie zmienia między rundami, żeby nie dopasować ich do progów.
3. **Ustawienie liczb przeciwników podróży** w `src/browser/sim/data/lands.ts`, tak żeby spełnić progi z „Acceptance criteria”.
   - Najpierw trzy: o ile procent przeciwnik rośnie za kafelek (dziś 2), o ile minut skraca się za kafelek przerwa między napaściami (dziś 2) i najkrótsza przerwa (dziś 40 minut).
   - Gdy nie wystarczą: przerwa przy obozie (dziś 120 minut), szansa napaści na minutę i odległość, od której dany przeciwnik napada.
   - Po drugie liczby sięga się, gdy próby pokazują przyczynę, której pierwsze nie usuną, na przykład jednego przeciwnika, który od swojego kafelka zabija prawie każdą postać.
   - Najwyżej cztery rundy, czyli zmiana liczb i próba po niej. Gdy pierwsza próba na dzisiejszych liczbach spełnia progi, liczby zostają.
   - Nie zmienia się temperatury i zasobów krain, liczb zwierząt na mapach ani zasad walki.
   - Testy i komentarze, które podają zmienione liczby, idą za nimi, tak samo opis podróży w skillu `loop2-play`, w kopiach `.claude` i `.agents`.
4. **Ostatnie sprawdzenie na innych światach.** Liczby stroi się na ziarnach 1–100, a progi rozstrzyga próba na ziarnach 101–200, na liczbach, które wchodzą do gry.
5. **Kiedy zadanie wraca do doradcy dnia z wynikiem**, zamiast dalej stroić. Sprawdza się to po każdej rundzie i w ostatnim sprawdzeniu:
   - po czterech rundach albo w ostatnim sprawdzeniu któryś próg nie jest spełniony;
   - postać z rozsądnym programem ginie z mrozu i głodu, liczonych razem, częściej niż we wszystkich walkach razem;
   - więcej niż 1 walka na 20 w którejś parze kończy się odejściem przeciwnika po 40 rundach;
   - po zmianie tempa wzrostu wilk albo lis ma ponad 100 zdrowia bliżej niż 100 kafelków od obozu, bo wtedy wraca pytanie o zakres „Zdrowie przeciwnika”.

   Zostaje wtedy szkic PR oznaczony jako zablokowany, z wynikami i najlepszymi liczbami, a podróże z punktu 6 robi się po decyzji doradcy dnia, na ostatecznych liczbach.
6. **Podróże w prawdziwej grze**, na liczbach, które wchodzą do gry. Agent ogląda po jednej podróży postaci świeżej z każdym z obu programów, a oprócz nich:
   - walkę w podróży przy 2×;
   - przypadki, których nie obejrzano w https://github.com/mariusznazar/loop2/pull/344: pasek podróży przy drużynie z jedną postacią, wczytanie prawdziwego zapisu z poprzedniej wersji z trwającą podróżą, wyzerowanie gry i zamknięcie okna końca podróży krzyżykiem na telefonie;
   - przypadki, których nie obejrzano w https://github.com/mariusznazar/loop2/pull/345: plakietka nad głową przy kierunku „Gdziekolwiek” i po zmianie reguły w trakcie kroku, stukanie palcem w kafelki na telefonie, okno dużej mapy, karta „Okolica” daleko od obozu, przy kafelkach o dwucyfrowych numerach;
   - ucieczkę „Podmuchem” i napaść po niej;
   - regułę z „Czas do możliwej napaści”, osobnym programem i postacią, która ma gałąź „Czujność”, bo to ona otwiera ten warunek;
   - walkę przy ograniczonym ruchu, na komputerze;
   - walkę, do której doszło się zwykłą grą, bez ułożonego stanu;
   - podróż przy 1× w naprawdę ukrytej karcie przeglądarki: po 2 minutach przybywa około 120 minut gry albo znak podróży mówi, co się stało.
7. **Błędy gry znalezione po drodze** agent opisuje w PR i zgłasza doradcy dnia jako nowe zadanie. Drobiazg na kilka linii, który nie zmienia zasad gry, wolno naprawić w tym samym PR, osobnym commitem. Gdy błąd fałszuje próby, zadanie staje z pytaniem do doradcy dnia.
8. **Opis PR** podaje każdą zmienioną liczbę przed i po, a dla każdej z czterech par, na dzisiejszych liczbach i w ostatnim sprawdzeniu, oba na ziarnach 101–200: środkowe „Najdalej w tej podróży”, środkową długość podróży, ile razy zabił każdy przeciwnik, ile razy mróz i ile razy głód, każde osobno i także przy spełnionych progach, na których kafelkach, i ile walk skończyło się po 40 rundach. Podaje też wynik każdego sprawdzenia z punktu 6: widziane, nie działa albo niesprawdzone.

### Acceptance criteria

Progi przyjął agent, są do zmiany po wyniku. Każdy liczy się na ziarnach 101–200, osobno dla postaci świeżej i rozwiniętej:

- środkowe „Najdalej w tej podróży” rozsądnego programu jest co najmniej 1,5 raza większe niż byle jakiego;
- postać z rozsądnym programem ginie przed 1800. minutą gry w co najmniej 90 światach na 100, a w ponad połowie tych śmierci ginie w walce;
- środkowa podróż z rozsądnym programem trwa od 600 do 1800 minut gry;
- z rozsądnym programem najwyżej w 10 światach na 100 postać ginie, zanim doszła do 10. kafelka.

### Questions to settle

- 1. Jak agent robi próby?
  - Answer: Jednorazowym skryptem, który gra setki podróży na zasadach gry, a potem kilkoma podróżami w prawdziwej grze. Skrypt służy tylko do ustawienia liczb startowych i nie jest warunkiem scalenia, więc definicja zostaje bez zmian. Przyjęty koszt: definicja odrzuciła „a measure of how far a good program gets”, a skrypt liczy to jednorazowo.
  - Not chosen:
    - tylko prawdziwa gra — podróż trwa przy 2× 5–15 minut, a każdy świat jest inny, więc z kilku podróży nie widać, czy pomógł program, czy szczęście
    - nowy tryb przyrządu do balansu — wymaga zmiany definicji, która mówi, że przyrząd podróży nie mierzy
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a” i „skrypt jest jednorazowy, służy tylko do ustawienia liczb startowych i nie jest warunkiem scalenia”.
- 2. Po czym poznać, że liczby są dobre?
  - Answer: Po progach z „Acceptance criteria”, na 100 światach, dla dwóch postaci i dwóch programów, z innymi ziarnami do strojenia i do ostatniego sprawdzenia. Przyjęty koszt: progi nie mają oparcia w graniu, a obie postacie mogą się nie zmieścić w jednych liczbach.
  - Not chosen:
    - bez progów, agent ocenia sam — nie wiadomo, kiedy skończyć strojenie, a „wyraźnie dalej” ocenia się dopiero w PR
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „2 a”, „progi są do zmiany po wyniku” i „Gdy głównym zabójcą jest mróz albo głód, zadanie wraca do mnie z wynikiem”.
- 3. Które liczby wolno zmienić?
  - Answer: Najpierw tempo siły, tempo skracania przerwy i najkrótszą przerwę, a gdy nie wystarczą, przerwę przy obozie, szansę na minutę i odległość, od której przeciwnik napada; najwyżej cztery rundy. Przyjęty koszt: więcej liczb łatwiej dopasować do dwóch próbnych programów niż do gracza.
  - Not chosen:
    - tylko trzy pierwsze — gdy jeden przeciwnik od swojego kafelka jest ścianą, nie ma czym tego poprawić
    - także krainy — są wspólne z mapami, więc zmieniają mapy i zapis gry
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „3 a”.
- 4. Czy „Zdrowie przeciwnika” ma przyjmować w programie liczby powyżej 100?
  - Answer: Nie, zostaje 0–100. Przyjęty koszt: nie da się napisać „uciekaj, gdy ma ponad 150 zdrowia”; zastępuje to „Odległość od obozu”.
  - Not chosen:
    - zakres do 300 — pole w każdym programie dostaje liczby, których mapy nie używają, a zabranie ich później psuje reguły graczy
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „4 a”.
- 5. Czy zmienić granicę 40 rund, po której przeciwnik odchodzi bez łupu?
  - Answer: Nie, a w próbach policzyć, ile walk tak się kończy. Przyjęty koszt: daleko od obozu postać, która dobrze się broni, a słabo bije, może doczekać końca walki bez wygranej.
  - Not chosen:
    - podnieść albo znieść granicę w podróży — dochodzi osobna zasada podróży, a walka bez granicy może się nie skończyć
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „5 a”.
- 6. Co z błędem gry znalezionym w próbach?
  - Answer: Opis w PR i nowe zadanie; drobiazg na kilka linii, który nie zmienia zasad gry, wolno naprawić w tym samym PR osobnym commitem. Przyjęty koszt: większy błąd czeka na swoje zadanie.
  - Not chosen:
    - naprawa każdego błędu od razu — liczby mieszają się z naprawami i PR trudniej przejrzeć
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „6 a” i „drobiazg na kilka linii, który nie zmienia zasad gry, wolno naprawić w tym samym PR osobnym commitem”.
- 7. Czy rozsądny program używa czarów?
  - Answer: Tak, „Otul” i „Podmuch”, z zachowaną rezerwą energii natury. Przyjęty koszt: trudniej powiedzieć, która reguła dała wynik.
  - Not chosen:
    - bez czarów — bez „Otul” częściej zabija mróz, więc wynik mówi o słabym programie, a nie o liczbach
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a”.
- 8. Co znaczy, że głównym zabójcą jest mróz albo głód?
  - Answer: Mróz i głód razem zabijają częściej niż wszystkie walki razem. Ich udział stoi osobno w tabeli wyniku, także gdy próg jest spełniony. Przyjęty koszt: warunek mówi prawie to samo co próg śmierci w walce.
  - Not chosen:
    - pojedyncza najczęstsza przyczyna — przy trzech zwierzętach zadanie wraca częściej, niż trzeba
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „2 a” i „udział mrozu i głodu osobno ma stać w tabeli wyniku, także gdy próg jest spełniony”.
- 9. Co zostaje, gdy zadanie wraca do doradcy dnia z wynikiem?
  - Answer: Szkic PR oznaczony jako zablokowany, bez podróży w prawdziwej grze. Przyjęty koszt: błędy gry z tych sprawdzeń wychodzą później.
  - Not chosen:
    - sprawdzenia w grze od razu — po zmianie liczb trzeba je powtórzyć
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „3 a”.

## Context

- Cel w planie: „Postać z rozsądnym programem dochodzi w próbach agenta w grze wyraźnie dalej niż z byle jakim, a przeciwnicy w końcu ją zatrzymują; tempo ich wzrostu i najkrótsza przerwa są ustawione na podstawie tych prób.”
- Definicja projektu, „In scope”, punkty 6 i 22. Progi 600–1800 minut biorą się z punktów 7 i 11: podróż trwa 10–30 minut przy 1×, czyli minucie gry na sekundę.
- Zadanie czeka na zadanie 14 planu, a przez nie na drogowskazy (7) i rekordy (9): bez „Wędruj — dalej od obozu” o odległości decyduje głównie los.
- Kod odczytany 2027-01-01 na `22ba8b964`. Zadania 7, 9 i 14 mogą przesunąć miejsca, więc cykl szuka ich po zachowaniu:
  - tempo siły, tempo skracania przerwy i najkrótsza przerwa stoją w `JOURNEY`, a przeciwnicy krain i przerwa przy obozie w `LANDS` i `JOURNEY_QUIET_MINUTES`, wszystko w `src/browser/sim/data/lands.ts`;
  - granica 40 rund to `combatTurns` w `src/browser/sim/data/balance.ts` i jest wspólna z mapami;
  - podróż minuta po minucie, razem z przejściem przez pauzy odkryć, gra już pomocnik testów `toItsEnd` w `tests/sim/journey-fixture.mjs`;
  - dzisiejsze liczby sprawdzają testy w `tests/sim/journey-attacks.test.mjs`.
- Co dają dzisiejsze liczby, policzone, nie zagrane (zdrowie i najmocniejszy cios; postać ma 100 zdrowia):

  | Przeciwnik | Na mapie | 40 kafelków | 100 kafelków | Ponad 100 zdrowia |
  |---|---|---|---|---|
  | wilk | 24 i 10 | 43 i 18 | 72 i 30 | od 160. kafelka |
  | lis | 30 i 10 | 54 i 18 | 90 i 30 | od 118. kafelka |
  | niedźwiedź | 66 i 24 | 119 i 43 | 198 i 72 | od 27. kafelka |

- Sam kop zabiera 3 zdrowia, więc w 40 rundach najwyżej 120; byle jaki program najprędzej dojdzie do granicy rund.
- Krok trwa 5 minut gry, więc 600 minut samego marszu to 120 kafelków; postoje na jedzenie, ogień i walkę skracają tę drogę.
- Zmiana liczb przeciwników nie zmienia świata odtwarzanego z ziarna, więc sama nie wymaga nowej wersji zapisu (dziennik planu, wpis o przyjęciu zadania 8).
- Zadanie zmienia, jak gra się toczy, ale nie dodaje ani nie zmienia mapy, więc przed scaleniem nie ma pomiaru map; robi go zadanie 16.
- Sprawdzenia w grze z „To do” 6 pochodzą z PR 342 i PR 340, które ich nie zrobiły.
- Nowe decyzje tego zadania biorą numery od D-1625 do D-1629.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Z definicji projektu, wpis, który plan każe zapisać temu zadaniu, w całości:

- „Is the difficulty of a journey measured?”: „The balance instrument does not measure journeys, and their first numbers come from an agent's trials and are corrected after the author of the game has played them.” Uzasadnienie i odrzuconą drogę podaje definicja.

Obecne decyzje:

- D-1161: „A land holds as well its opponents on a journey: who attacks in it, how often each attacks before the distance adds to it and the distance from the camp from which it attacks, and no game map is bound by these.” Bez zmiany; zmieniają się najwyżej liczby.
- D-1162: „The opponents of a journey grow with the distance from the camp of the tile on which they attack, without end: their health and the damage of their blows and of their counterattack pass every number, and their attacks come ever more often, toward a shortest time between two attacks that the data give.” Bez zmiany; liczby, o których mówi, stoją w danych.
- D-142: „In a journey an attack takes its chance and its quiet from the opponents of the land of the tile the character stands on and from the distance of that tile from the camp (D-1161, D-1162).” Bez zmiany.
- D-146: „The current data limits an encounter to 40 rounds, in each of which the character has an action and a defence; if both survive that limit the creature leaves and the attack remains unbeaten.” Zmiana: wiersz 2.
- D-151: „both offer 0–100 in steps of 1, with defaults 50 and 10 respectively”. Zmiana: wiersz 1.
- D-438: „The character that the balance instrument builds for a map from what those maps gave also holds the passive branches, those that open no action, that its reference program names, bought from its practice as far as the practice goes.” Bez zmiany; tak samo buduje się postacie do prób.
- D-1240: „The fox has 30 health”, „The wolf has 24 health”, „The bear has 66 health”. Bez zmiany; od tych liczb rosną przeciwnicy podróży.

## Settlements to record

Candidates: 2 shown, 2 accepted — 2027-01-01

Oba wiersze to wybory doradcy dnia między wariantami, w imieniu Mariusza, niepotwierdzone przez niego.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | „Zdrowie przeciwnika” przyjmuje liczby od 0 do 100 także wtedy, gdy przeciwnik w podróży ma więcej zdrowia. | sentence of D-151 | pytanie 4 | zakres podniesiony do zdrowia dalekiego niedźwiedzia |
| 2 | Granica 40 rund obowiązuje w podróży tak samo jak na mapie, przy każdej sile przeciwnika. | sentence of D-146 | pytanie 5 | wyższa granica w podróży, bo przeciwnicy mają tam więcej zdrowia |

## Out of scope

- Poprawki liczb po graniu Mariusza — krok po projekcie.
- Pomiar map — zadanie 16 planu.
- Programy, które zawracają do obozu, oraz kucharz i rzemieślnik w próbach.
