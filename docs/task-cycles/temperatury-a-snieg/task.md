---
title: "loop2: temperatury map i wychładzanie pasują do śniegu w krajobrazie"
status: draft
created: 2026-12-23
updated: 2026-12-29
tags: [zadanie]
related: "the project's note"
---

# loop2: temperatury map i wychładzanie pasują do śniegu w krajobrazie

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Skraj lasu i Las mają w grze 25 °C, a scena pokazuje w nich śnieg; na dalszych mapach leśnych i na większości map Zbocza śnieg leży przy 7 °C albo 12 °C.
- Gracz widzi śnieg i czyta temperaturę, przy której śnieg by nie leżał.
- Temperatura mapy ma pasować do miejsca, a obraz ma ją pokazywać; im zimniej, tym szybciej postać marznie.

### To do

1. Ciało stygnie w minucie poza walką o 0,0004 × d + 0,00004 × d² °C, gdzie d to liczba stopni, o jaką otoczenie mapy leży poniżej 20 °C; przy 20 °C i cieplej nie stygnie wcale. Próg i obie liczby stoją w danych gry. Dziś jest to 0,002 °C za każdy stopień poniżej 37 °C.
2. Każda mapa dostaje temperaturę z tabeli; to punkt wyjścia, który pomiar z punktu 3 może jeszcze poprawić. „Bez ognia” to minuty gry, które postać bez rzeczy spowalniających stygnięcie wytrzymuje, zanim zacznie tracić zdrowie z zimna.

   | Mapa | Dziś °C | Nowa °C | Powód | Bez ognia dziś (min) | Bez ognia po zmianie (min) |
   |---|---|---|---|---|---|
   | Skraj lasu | 25 | 0 | skraj | 83 | 83 |
   | Las | 25 | −1 | las | 83 | 76 |
   | Las — polana | 12 | −5 | polana | 40 | 57 |
   | Las — polana II | 12 | −6 | wieczór | 40 | 53 |
   | Las — głębiej | 7 | −6 | głębiej | 33 | 53 |
   | Las — głębiej II | 7 | −7 | ranek | 33 | 50 |
   | Las — głębiej III | 7 | −8 | zachód | 33 | 46 |
   | Las — głębiej IV | 7 | −9 | śnieżyca | 33 | 44 |
   | Las — wataha | 7 | −6 | zmierzch | 33 | 53 |
   | Las — wataha II | 7 | −6 | zachód | 33 | 53 |
   | Las — wataha III | 7 | −9 | noc | 33 | 44 |
   | Las — wilczy trop | 7 | −6 | świt | 33 | 53 |
   | Las — wilczy trop II | 7 | −6 | pochmurno | 33 | 53 |
   | Las — matecznik | 7 | −6 | świt | 33 | 53 |
   | Las — jar | 7 | −7 | dno | 33 | 50 |
   | Las — jar II | 7 | −7 | dno | 33 | 50 |
   | Las — jar III | 7 | −8 | zmierzch | 33 | 46 |
   | Las — wyręb | 7 | −7 | otwarto | 33 | 50 |
   | Las — wyręb II | 7 | −9 | zamieć | 33 | 44 |
   | Zbocze | 7 | −10 | stok | 33 | 41 |
   | Zbocze II | 0 | −11 | wyżej | 27 | 39 |
   | Zbocze III | −2 | −13 | śnieżyca | 25 | 35 |
   | Zbocze — rumowisko | 7 | −10 | stok | 33 | 41 |
   | Zbocze — rumowisko II | 7 | −11 | zmierzch | 33 | 39 |
   | Zbocze — żleb | 7 | −11 | cień | 33 | 39 |
   | Zbocze — żleb II | 7 | −12 | zachód | 33 | 37 |
   | Zbocze — stary piec | 7 | −10 | stok | 33 | 41 |
   | Zbocze — długi stok | 7 | −13 | wiatr | 33 | 35 |
   | Zbocze — kuźnia pod granią | −5 | −14 | wyżej | 23 | 33 |
   | Zbocze — przełęcz | 0 | −16 | przeciąg | 27 | 30 |
   | Zbocze — przełęcz II | −10 | −19 | śnieżyca | 21 | 26 |
   | Zbocze — grań | −20 | −22 | szczyt | 17 | 22 |
   | Zbocze — grań II | −25 | −28 | zamieć | 16 | 17 |
   | Zbocze — grań III | −28 | −31 | noc | 15 | 16 |
   | Pustkowie | −5 | −18 | wiatr | 23 | 27 |
   | Pustkowie II | −8 | −20 | zachód | 22 | 25 |
   | Pustkowie III | −9 | −22 | świt | 21 | 22 |
   | Pustkowie — legowisko | 5 | −13 | osłona | 31 | 35 |
   | Pustkowie — legowisko II | 5 | −15 | noc | 31 | 31 |
   | Martwa strefa | 37 | 37 | żar | nie marznie | nie marznie |
   | Martwa strefa II | 37 | 37 | żar | nie marznie | nie marznie |
   | Martwa strefa III | 37 | 37 | żar | nie marznie | nie marznie |

3. Po zmianie każda mapa jest zmierzona szybkim pomiarem przyrządu balansu (`progression` na ziarnach 1–500), a mapa, która nie spełnia kryterium z *Acceptance criteria*, jest poprawiona:
   - najpierw jej temperaturą, o najmniejszą potrzebną zmianę i tylko w granicach tego, co pasuje do miejsca (punkt 4);
   - gdy to nie wystarcza, inną liczbą tej mapy, na przykład ilością opału albo wymaganym czasem; punkt wyjścia: „Las — wataha II” i „III” oraz „Las — wyręb” częstszymi wilkami albo dłuższym wymaganym czasem, „Zbocze — kuźnia pod granią” mniejszą ilością opału albo większą liczbą rzeczy do zrobienia;
   - liczbę inną niż temperatura szczebel bierze od mapy otwierającej, jak każe D-464, chyba że podaje własną;
   - gdy i to nie wystarcza, wykonawca pyta w zablokowanej prośbie o scalenie.
4. Temperatury pasują do miejsc, także po poprawkach, a trudność mapy nie jest powodem, żeby jej temperatura wyszła z przedziału jej miejsca: mapy jednej krainy mają zbliżone temperatury, a różnicę między nimi da się wytłumaczyć graczowi (wyżej, noc, wiatr, zamieć); las jest łagodniejszy od otwartego zbocza, zbocze od przełęczy, przełęcz od grani. Przedziały, z których poprawka nie wychodzi: Skraj lasu i Las od 0 do −1 °C, pozostałe mapy Lasu od −5 do −9, otwarte zbocze od −10 do −14, przełęcz od −16 do −19, grań od −22 do −31, Pustkowie od −18 do −22, legowisko od −13 do −15, Martwa strefa 37 °C.
5. Śnieg pada i leży tylko na mapie, na której jest najwyżej 0 °C, także dodanej później. Pilnuje tego test: dla padającego śniegu po pogodzie mapy, dla leżącego po rodzaju miejsca (wszystkie rodzaje oprócz Pustkowia, legowiska i Martwej strefy). Przewodnik wyglądu, reguła „Śnieg pada — „prószy śnieg””, dostaje tę samą granicę.
6. Warunek rozwiązania mapy „Zbocze — przełęcz II”, który dziś mówi „w otoczeniu −10 °C”, podaje jej nową temperaturę.
7. Objaśnienie temperatury na ekranie wyprawy i czas bez ognia na stronie mapy liczą stygnięcie nową regułą. Niebieska ramka komórki temperatury znaczy, że mapa chłodzi ciało, a nie że jest od niego zimniejsza.
8. Mapy próbne w testach i przykładowa nakładka przyrządu balansu, `balance/overlays/example.json`, dostają temperatury, przy których dalej sprawdzają to, co dziś; mapa próbna, która ma chłodzić, musi mieć mniej niż 20 °C.

### Acceptance criteria

- W ostatnim szybkim pomiarze, zrobionym na wszystkich mapach bez `--maps`, każda mapa ma w drugiej tabeli `Can be solved` „yes” i `Harder than the opener` „yes”, a wiersz pod tabelą nie wymienia żadnej mapy.
- Opis prośby o scalenie podaje obie tabele pomiaru, tabelę temperatur i czasów bez ognia po poprawkach oraz listę map, na których zmieniono inną liczbę niż temperatura, z wynikiem przed i po.
- „Zbocze — grań III” zostaje do przejścia z zapasem: opis prośby o scalenie podaje jej udział rozwiązanych prób przed zmianą (85,4 %) i po niej; progu liczbowego nie ma, zapas ocenia człowiek.
- Ubranie, ciepły posiłek, „Otul”, ognisko i piec działają tymi samymi liczbami co dziś.

### Questions to settle

- 1. Jaką zasadą łączymy temperaturę, śnieg i marznięcie? (Mariusz)
  - Answer: grafika pokazuje to, co dzieje się w grze; im zimniej, tym szybciej postać marznie; obecne reguły nie są punktem odniesienia. Punktem odniesienia jest tabela, ile postać w zwykłym ubraniu wytrzyma bez ognia:

    | Na dworze | Wytrzyma bez ognia | Co widać |
    |---|---|---|
    | 20 °C i więcej | nie marznie | lato |
    | 10 °C | ok. 4 godziny | jesień, bez śniegu |
    | 0 °C | ok. 1,5 godziny | pierwszy śnieg |
    | −10 °C | ok. 45 minut | śnieg |
    | −25 °C | ok. 20 minut | ostra zima |

    Przyjęte razem z tabelą: każda mapa dostaje temperaturę pasującą do miejsca, a grafika ją pokazuje; śnieg tylko w okolicach zera i niżej; cieplejsze ubranie i ogień wydłużają te czasy tak jak dziś; mapy trzeba zmierzyć i poprawić tam, gdzie mapa przestaje być do przejścia albo robi się łatwiejsza od poprzedniej; nowe mapy maga i kucharza czekają na to zadanie.
  - Not chosen:
    - nowe temperatury i reguła dobrane tak, żeby trudność każdej mapy została taka sama — „punktem odniesienia nie mogą być obecne reguły, bo dojdziemy do abstrakcyjnych sytuacji”
    - temperatury bez zmian, a śnieg znika z rysunków — trzeba narysować od nowa mapy Lasu i Zbocza
    - same temperatury, bez zmiany reguły — Las przy −1 °C chłodziłby ponad trzy razy szybciej niż dziś
  - Source: Mariusz, 2026-12-29: „generalna zasada jest taka, że dopasowujemy grafikę do tego co się dzieje w grze, ale żeby zachować, albo pokazać gdzieś śnieg powinniśmy zmienić reguły liczenia marznięcia - im zimniej, tym szybciej postać marźnie; ale punktem odniesienia nie mogą być obecne reguły, bo dojdziemy do abstrakcyjnych sytuacji”; o tabeli: „tabela jest ok”
- 2. Jaką regułą postać marznie?
  - Answer: a — 0,0004 × d + 0,00004 × d² °C na minutę, d to stopnie poniżej 20 °C. Daje 250 / 83 / 41 / 20 minut przy 10 / 0 / −10 / −25 °C wobec 240 / 90 / 45 / 20 z tabeli.
  - Not chosen:
    - 0,0005 i 0,000035 w miejscu tych liczb — 235 / 83 / 43 / 21 minut
    - tabela w danych i prosta między jej punktami — pięć par liczb zamiast dwóch liczb, a poniżej −25 °C trzeba dopisać punkt
  - Source: decyzja doradcy dnia, nie Mariusza, 2026-12-29: „1 a”
- 3. Skąd biorą się temperatury map?
  - Answer: z samego miejsca. „ta sama kraina to zbliżona temperatura; różnicę między mapami musi dać się wytłumaczyć graczowi (wyżej, noc, wiatr, zamieć); las łagodniejszy od otwartego zbocza, zbocze od przełęczy, przełęcz od grani. Mapy Lasu i Zbocza ze śniegiem najwyżej 0 °C, Pustkowie zostaje bez nowych rysunków ze szronem.”
  - Not chosen:
    - spośród temperatur pasujących do miejsca ta najbliższa dzisiejszej trudności — „Mariusz wprost odrzucił dzisiejsze reguły jako punkt odniesienia”; Las — głębiej miałby wtedy −14 °C, tyle co Zbocze
    - łagodniejsza lista (głębszy las −10 °C, Pustkowie −15 °C) — odrzucona razem z poprzednią: „Na 2 ani a, ani b”
  - Source: decyzja doradcy dnia, nie Mariusza, 2026-12-29
- 4. Czy lista temperatur z *To do* 2 pasuje do miejsc? (Mariusz)
  - Answer: a — tak; lista jest punktem wyjścia, a wykonawca dostraja mapy w granicach miejsca. Mariusz widział tabelę miejsc i wie, że 14 map będzie jeszcze mierzonych.
  - Not chosen:
    - tak, ale ze zmianą podanych miejsc albo map — poprawka w opisie
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „przejmujemy”; o granicach poprawek doradca dnia, nie Mariusz: „pustynia przy −22 jest jeszcze w porządku, a grań III ma zostać z zapasem na przejście”
- 5. Co mierzymy przed scaleniem i co wolno poprawić?
  - Answer: a — szybki pomiar wszystkich map w cyklu tego zadania; „Poprawiaj najpierw temperaturą w granicach tego, co pasuje do miejsca; gdy to nie wystarcza, inną liczbą tej mapy (np. opał, wymagany czas), nie naciąganą temperaturą.” To odstępstwo od `AGENTS.md` („No change of how the game plays waits before its merge for a measurement of every map”) obowiązuje tylko w tym zadaniu.
  - Not chosen:
    - samo krótkie sprawdzenie z `AGENTS.md` — scalenie wstrzymuje tylko mapa nie do przejścia, a „łatwiejsza od poprzedniej” czeka na koniec projektu; to mniej, niż chciał Mariusz
  - Source: decyzja doradcy dnia, nie Mariusza, 2026-12-29: „3 a” z poprawką zacytowaną wyżej
- 6. Co znaczy „zwykłe ubranie” w tabeli?
  - Answer: a — postać bez żadnej założonej rzeczy, która spowalnia stygnięcie; tak gra liczy czas „bez ognia” na stronie mapy.
  - Not chosen:
    - postać w ubraniu z włókna — bez ubrania postać marzłaby szybciej, niż mówi tabela, a regułę trzeba by policzyć od nowa
  - Source: decyzja doradcy dnia, nie Mariusza, 2026-12-29: „4 a”
- 7. Kiedy zadanie startuje względem zadań, które dodają mapy?
  - Answer: a — po scaleniu rzeczy z pieca (PR 290), a przed nowymi mapami maga i pierwszą mapą kucharza, które od razu używają nowej skali.
  - Not chosen:
    - od razu — gałąź rzeczy z pieca trzeba by potem przeliczyć
  - Source: decyzja doradcy dnia, nie Mariusza, 2026-12-29: „4 a”
- 8. Jaka temperatura zostaje na mapach ciepłych i jaka jest granica śniegu?
  - Answer: Martwa strefa zostaje przy 37 °C; śnieg pada i leży tylko na mapach do 0 °C, czego pilnuje test, także dla nowych map; Pustkowie zostaje bez śniegu, ze szronem.
  - Source: założenia autora opisu przyjęte przez doradcę dnia, nie Mariusza, 2026-12-29: „Twoje trzy założenia przyjmuję”; potwierdzone przy przyjęciu opisu: „razem z granicą śniegu 0 °C i Pustkowiem tylko ze szronem”
- 9. Gdzie wykonawca mierzy mapy?
  - Answer: na GitHubie, gdy zadanie the task on measuring maps on GitHub jest już scalone; na komputerze, przez wspólną kolejkę `.runs/heavy/heavy.py`, tylko mapy, które w danej poprawce zmienia (`--maps`).
  - Source: decyzja doradcy dnia, nie Mariusza, 2026-12-29

## Context

- Zadanie the task of the cook's dishes (gałąź `task/potrawy-kucharza`) jest przed scaleniem: wykonawca zaczyna od `origin/main`, a po jego wejściu scala `main` do swojej gałęzi.
- Rachunek czasów zrobiony jest funkcją gry `minutesUntilChilled` na 42 mapach z commita `aa9dd939f`; „dziś” to gra z tego commita, „po zmianie” to ten sam commit z regułą z *To do* 1 i temperaturami z *To do* 2.
- Pliki robocze leżą w `.runs/project-refinement/temperatury/`: `temperatury-z-miejsca.json` (temperatury), `nowe-dane.py` (wpisuje regułę i temperatury do czystego klonu), `lista-map.md` (tabela miejsc i lista map), `pomiar-dzis.md` i `pomiar-z-miejsca.md` (pomiar gry dzisiejszej i pomiar pierwszej wersji temperatur z `temperatury-zmierzone.json`).
- Temperatury z *To do* 2 po ostatnich poprawkach nie są jeszcze zmierzone.
- Poprawione po pomiarze niżej, w nawiasie temperatury zmierzone: „Pustkowie” I–III (−12, −14, −16), legowisko I–II (−8, −10), „Zbocze — grań II” i „III” (−25, −28), „Las — głębiej” I–IV (−4, −5, −6, −8), „Las — polana” I–II (−3, −4), „Zbocze — długi stok” (−11). Pozostałe 28 map zmierzono z temperaturami z *To do* 2.
- Pomiar z 2026-12-29 na regule z *To do* 1 i pierwszej wersji temperatur (ziarna 1–500): wszystkie 42 mapy da się rozwiązać, a 12 nie jest trudniejszych od mapy, która je otwiera. Porównanie z grą dzisiejszą stoi w `zestaw.md` w katalogu plików roboczych.
- Udział rozwiązanych prób tą samą postacią, mapa wobec mapy otwierającej: „Las — głębiej” 96,4 % wobec 93,6 %, „Las — wyręb” 78,8 % wobec 74,8 %, „Las — wataha II” 83,4 % wobec 61,4 %, „Las — wataha III” 100 % wobec 100 %, „Las — polana” 33 % wobec 28,2 %, „Zbocze — długi stok” 33 % wobec 32 %, „Zbocze — kuźnia pod granią” 43,6 % wobec 32 %, „Zbocze — grań II” 100 % wobec 100 %, „Pustkowie” 100 % wobec 93,6 %, „Pustkowie — legowisko”, „Pustkowie II” i „Pustkowie III” po 100 % wobec 100 %.
- „Zbocze — kuźnia pod granią” była łatwiejsza od poprzedniej już przed zmianą: 31,8 % wobec 31 %.
- Mapy, które w tym pomiarze były trudniejsze od otwierającej o najmniej prób: „Las — jar II” 2 próby na 500, „Zbocze — grań III” 9 prób na 500.
- Mapy, które dziś dziedziczą temperaturę po mapie otwierającej, potrzebują własnej w swoim wierszu danych; pozwala na to D-464.
- Ciało czyta temperaturę mapy w jednym miejscu, w funkcji `bodyMinute` w `src/browser/sim/body.ts`; objaśnienie temperatury liczy stygnięcie drugi raz, w `bodyExplanation` w `src/browser/view/body-row.ts`.
- Granica padającego śniegu, 7 °C, stoi dziś jako `WARMEST_SNOW` w `tests/sim/map-landscapes.test.mjs`.
- Test „every map on which a body cools has its measured ground” w `tests/view/scene-frost-contrast.test.mjs` uznaje za chłodzącą każdą mapę poniżej 37 °C; po zmianie chłodzi mapa poniżej 20 °C.
- Komentarze w `src/browser/sim/data/maps.ts` podają stare temperatury i wyniki pomiarów, na przykład przy Pustkowiu („Its frost, -5 degrees”) i jego szczeblach („at -8 degrees”).
- Pustkowie ma uczyć czaru „Otul”, a grań ubrania; na obu postać marznie po zmianie wolniej, więc to pierwsze miejsca do sprawdzenia w pomiarze.
- Żaden warunek programu nie czyta temperatury otoczenia: warunek „Temperatura” porównuje temperaturę ciała, więc programy graczy zostają ważne.
- Nowe mapy z the task of the mage's new maps i mapa „Las — rozstaje” z the task of the cook's first map biorą temperaturę według *To do* 4 i 5; przeliczenia podane wcześniej w obu notatkach nie obowiązują.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-58: „A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below the body's starting temperature, and the ambient temperature stands in the game map's data.” Zmiana: granicą jest 20 °C z danych gry zamiast temperatury początkowej ciała.
- D-387: „in a game minute outside combat it cools, with no clothing worn (D-58), by 0.002 °C for each degree its map's ambient temperature lies below 37.0”. Zmiana: reguła z *To do* 1.
- D-388: „Las is a grid of 4 × 4 tiles with its entrance fixed at column 1, row 1, an ambient temperature of 25 °C” oraz „Las — głębiej is a grid of 5 × 5 tiles with its entrance drawn by the map run (D-24), an ambient temperature of 7 °C”. Zmiana: temperatury z *To do* 2, po poprawkach z pomiaru. Gdy poprawka ruszy inną liczbę, którą nazywa D-388, zmienia się razem z decyzją, jak żąda D-449.
- D-398: „Skraj lasu is a grid of 4 × 4 tiles with its entrance fixed at column 1, row 1, an ambient temperature of 25 °C”. Zmiana: 0 °C; pierwsze marznięcie zostaje w minucie 84.
- D-509: „bluish while nothing warms the character and its map is colder than its body”. Zmiana: niebieska, gdy nic nie grzeje, a mapa chłodzi ciało.
- D-314 i D-372: ich uzasadnienia mówią, że śnieg leży też na mapach o 25 °C („snow lies also on maps of 25 °C, the edge of the forest and the forest”). Zmiana: to zdanie znika.
- D-464: szczebel podaje w swoim wierszu tylko liczby, którymi różni się od mapy otwierającej, także temperaturę. Bez zmiany.
- D-448: „A map is harder than the map that opens it”. Bez zmiany; pilnuje tego *Acceptance criteria*.
- D-449: „A number of a map is a requirement of the game only where a decision or an invariant of the foundation names it”. Bez zmiany; mapy zmienione w tym zadaniu wolno w nim stroić.
- Niezmiennik `first-map-balance`: „a decent program of twelve rules solves the map in at least 95 % of several hundred map runs that its test names, and a naive program of six rules in at most 50 % of them”. Bez zmiany.

## Settlements to record

Candidates: 5 shown, 4 accepted — 2026-12-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Obraz mapy pokazuje to, co dzieje się w grze: temperatura mapy pasuje do miejsca, a różnicę między mapami da się wytłumaczyć graczowi. | decision | pytania 1, 3 i 4 | czy nowa mapa bierze temperaturę z miejsca, czy z potrzebnej trudności |
| 2 | Im zimniej, tym szybciej postać marznie, a punktem odniesienia reguły jest tabela czasów bez ognia, nie dawne liczby. | sentence of D-387 | pytania 1, 2 i 6 | do czego dopasować regułę przy następnej zmianie liczb |
| 3 | Ciało stygnie dopiero, gdy na mapie jest mniej niż 20 °C. | sentence of D-58 | pytania 1 i 2 | czy ciepła mapa, na przykład 25 °C, dalej chłodzi |
| 4 | Śnieg pada i leży tylko na mapie, na której jest najwyżej 0 °C, także dodanej później. | guidelines: styleguide | pytanie 8 | czy mapa z 2 °C może mieć rodzaj miejsca ze śniegiem |

## Out of scope

- Nowe rysunki krajobrazu, także śnieg na Pustkowiu.
- Mapy jesienne, między 0 a 20 °C bez śniegu: reguła na nie pozwala, ale to zadanie żadnej nie dodaje.
