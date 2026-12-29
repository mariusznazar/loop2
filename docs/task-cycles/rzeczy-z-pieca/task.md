---
title: "Rzeczy z pieca — żelazny kilof, napierśnik i dwie kolejne mapy z piecem"
status: draft
created: 2026-12-27
updated: 2026-12-27
tags: [zadanie]
related: ["the project's note", "the project plan's note", "the project definition's note", "the earlier task's note"]
---

# Rzeczy z pieca — żelazny kilof, napierśnik i dwie kolejne mapy z piecem

Status: ready for cycle
Project relation: plan item: plan_projektu_3_loop2.md — rzeczy-z-pieca
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 16): „Rzemieślnik robi przy piecu także żelazny kilof, który pracuje dłużej niż dzisiejszy, i napierśnik, który chroni w walce, ale grzeje słabiej niż futro; w katalogu map stoją dwie kolejne mapy z piecem: jedna prosi o miecze i kładzie rudę daleko od pieca, więc program z pierwszej mapy na nią nie wystarcza, a druga, zimna i z wilkami, prosi o miecz i napierśnik; każda liczy tylko rzeczy zrobione na niej w tym przejściu i przed wejściem do gry przechodzi sprawdzenie przyrządem balansu, który mierzy ją rzemieślnikiem, a razem z mapami zadań 9, 12, 13 i 15 map rzemieślnika będzie około piętnastu.”
- Po zadaniu 13 z pieca wychodzi tylko miecz, a mapa z piecem jest jedna.

### To do

Liczby są wartościami początkowymi w danych gry; ostateczne ustawia pomiar w cyklu, na piecu, który zostawi zadanie 13.

1. **Żelazny kilof.** Powstaje tylko przy palącym się piecu, z 4 rud, patyka i sznura, w 40 minut. Trzyma się go w ręce głównej i odłupuje się nim rudę tak jak dzisiejszym kilofem, tylko dłużej: 50 użyć wobec 30. Ostrzy się go jak dzisiejszy, za kamień albo użycie osełki, a „Rozłup” go łamie.
2. **Napierśnik.** Powstaje tylko przy palącym się piecu, w 40 minut, z 6 rud i 2 skór wilka, dla obu postaci, na miejsce „Tułów”.
   - Zmniejsza każdy cios stworzenia o 2, a jego ochrona dodaje się do ochrony tarczy. Zużywa się o jeden cios, gdy cios do niego dochodzi, tak jak tarcza, i wytrzymuje 40 ciosów; od czasu noszenia się nie zużywa. Grzeje 10%. Ochrona jest stała: nie zmienia jej los ani poziom wytwórcy. Sam napierśnik nie zbija ciosu do zera: cios, który bez niego zabrałby co najmniej 1, zabiera co najmniej 1. „Zaklnij ciepłem”, „Załataj”, „Napraw” i „Wielka odnowa” na niego nie działają. Opis napierśnika mówi graczowi, że chroni przed ciosami i słabo grzeje.
   - Pęknięcie napierśnika ma wpis w kronice przejścia, jak pęknięcie ubrania.
3. **Drzewo „Praca przy piecu”.** Robienie obu rzeczy uczy tylko tej umiejętności i z niej bierze się premia za poziom wytwórcy. Na obie rzeczy działają te same gałęzie co na miecz: „Wprawne kucie” skraca pracę, „Hartowanie” dodaje użyć kilofowi i ciosów napierśnikowi, a „Przekucie” zamienia sztukę z plecaka zużytą co najmniej w połowie w połowę jej rudy: kilof w 2, napierśnik w 3. Opisy gałęzi mówią o wszystkich trzech rzeczach. Gałęzie „Wytwarzania narzędzi” i „Wytwarzania ubrań”, które zmieniają rzecz przy robieniu, na nie nie działają; „Ostrzenie” na żelazny kilof działa.
4. **Druga mapa z piecem, „Zbocze — długi stok”,** prosi o 2 miecze zrobione na niej w tym przejściu i o 240 minut przetrwania. Ruda nie leży na niej bliżej niż 3 kafelki od pieca, a mapa jest większa niż 5 × 5, więc program planuje drogę. Odległość rudy od pieca to nowa dana mapy, a zdanie o celu mówi, że ruda leży daleko. Ze skrzynki nie wnosi się miecza, rudy ani kilofa, zwykłego i żelaznego; kilof w ręce wchodzi.
5. **Trzecia mapa z piecem, „Zbocze — kuźnia pod granią”,** zimna i z wilkami, prosi o miecz i napierśnik zrobione na niej w tym przejściu i o 240 minut przetrwania, a przy piecu można się ogrzać. Nie wolno wnieść miecza ani napierśnika, a rudę wolno.
   - Rudy na mapie nie ma, gracz przynosi 12 z domu, a zdanie o celu na stronie mapy to mówi.
   - Skór wilka nie wolno wnieść, a wilki przychodzą tak często jak na „Las — wilczy trop”.
6. **Obie mapy** otwiera „Zbocze — stary piec” i obie mierzy rzemieślnik. Każda dostaje własny układ krajobrazu, wolną parę pory dnia i pogody i program wzorcowy.
7. **Miecz albo napierśnik założony na postać** wchodzi na te mapy mimo zakazu, jak każde wyposażenie, i nie liczy się do celu. Można nim walczyć i można go przekuć.
8. **Żelazny kilof na starszych mapach.** Ze skrzynki nie wnosi się go na „Zbocze — żleb” i jego drugi stopień, na „Zbocze — stary piec” ani na „Zbocze — odkrywka”, jeśli mapa z zadania 15 już stoi. Ten w ręce wchodzi. Zmienione mapy przechodzą krótkie sprawdzenie.
9. **Rysunki.** Ikona napierśnika i ikona żelaznego kilofa wybrane przez Mariusza: `.runs\project-refinement\piec\ic\lorc_breastplate.svg of the main checkout` i `.runs\project-refinement\piec\ic\delapouite_war-pick.svg of the main checkout`. Warianty napierśnika na obu postaciach i żelaznego kilofa w ręce powstają na początku cyklu i od razu idą do Mariusza do wyboru, żeby jego wybór nie wstrzymał scalenia.
10. **Zrozumienie.** Obie rzeczy wchodzą do Zrozumienia przy rozpaleniu pieca, tak jak miecz; kto rozpalił piec wcześniej, dostaje je przy najbliższym rozpaleniu.
11. **Zapis gry.** Obie rzeczy i ich zużycie przeżywają zapis i wczytanie, a starsze zapisy działają dalej.

### Acceptance criteria

- „Zbocze — długi stok” spełnia całą decyzję D-959, ze zwykłym i z żelaznym kilofem: ostrzenie wygrywa z tym samym programem bez ostrzenia i z robieniem nowych kilofów, także przy gałęziach „Wydobycia”, które ta decyzja wymienia.
- Na mapach z rudą, na które wchodzi żelazny kilof w ręce, ostrzenie go nadal się opłaca, także przy pełnym „Hartowaniu” i przy „Bogatej żyle”, każdej z tych gałęzi z osobna. Gdy nie, cykl obniża jego trwałość, nie poniżej 45 użyć; gdy i to nie wystarcza, wraca z pytaniem.
- Na „Zbocze — długi stok” program z pierwszej mapy z piecem, w którym zmieniono tylko liczbę mieczy, wygrywa najwyżej połowę tego, co program napisany na tę mapę. Po trzech nieudanych próbach strojenia cykl wraca z pomiarem i pytaniem.

### Questions to settle

- 1. Skąd na trzeciej mapie bierze się ruda i ile jej kosztuje napierśnik?
  - Answer: a — napierśnik kosztuje 6 rud, a na mapie rudy nie ma.
  - Not chosen:
    - b: napierśnik za 8 rud, a ruda leży też na mapie — ręka musi starczyć na kilof i broń, a opłacalność ostrzenia (D-959) trudno zapewnić, skoro rudę można przynieść
    - c: napierśnik za 8 rud, rudy na mapie nie ma — mapa w praktyce wymaga nosidła, a gra tego nie mówi
  - Source: Mariusz, 2026-12-27, „2. a”, w rozmowie z doradcą pod numerem 2, przez doradcę dnia; brzmienie pytania w `.runs\project-refinement\rzeczy-z-pieca\pytania.md of the main checkout`
- 2. Czy na trzecią mapę wolno wnieść skóry wilka?
  - Answer: a — nie wolno.
  - Not chosen:
    - b: wolno — wilki są tylko przeszkodą i program może ich unikać
  - Source: Mariusz, 2026-12-27, „3. a”, w rozmowie z doradcą pod numerem 3, przez doradcę dnia; brzmienie pytania w `.runs\project-refinement\rzeczy-z-pieca\pytania.md of the main checkout`
- 3. Co z mieczem wniesionym na postaci na mapę, która liczy tylko miecze zrobione na miejscu?
  - Answer: a — wchodzi, nie liczy się do celu, wolno nim walczyć i wolno go przekuć; tak samo napierśnik.
  - Not chosen:
    - b: mapa zatrzymuje także założone rzeczy — zmienia D-187, a postać wchodzi bez broni
    - c: „Przekucie” bierze na tych mapach tylko miecze zrobione na miejscu — gałąź traci tam sens, a gracz ma wyjątek do zapamiętania
  - Source: „3 a” — doradca dnia za Mariusza, 2026-12-27, niepotwierdzone przez Mariusza
- 4. Jak działa napierśnik: ochrona, zużycie, zaklinanie?
  - Answer: a — jak zbroja, bez zaklinania.
  - Not chosen:
    - b: jak zbroja, ale mag może go zakląć ciepłem — słabnie wybór między ciepłem a ochroną
    - c: jak ubranie, zużywa się od minut i da się go łatać — niszczeje także tam, gdzie nikt nie atakuje
  - Source: Mariusz, 2026-12-27, „4. a”, przez doradcę dnia; brzmienie pytania w `.runs\project-refinement\rzeczy-z-pieca\pytania.md of the main checkout`
- 5. Jak trwały jest żelazny kilof i czy wolno go wnieść ze skrzynki na mapy z rudą?
  - Answer: a — 50 użyć na start, D-959 obowiązuje także z żelaznym kilofem, a ze skrzynki się go na mapy z rudą nie wnosi; cykl obniża trwałość, nie poniżej 45, a potem wraca z pytaniem.
  - Not chosen:
    - b: 80 użyć, a D-959 dotyczy tylko zwykłego kilofa — z „Bogatą żyłą” ostrzenie przestaje być potrzebne
  - Source: „5 a” z dopiskiem o granicy 45 — doradca dnia za Mariusza, 2026-12-27, niepotwierdzone przez Mariusza
- 6. Które gałęzie „Pracy przy piecu” działają na kilof i napierśnik?
  - Answer: a — „Wprawne kucie”, „Hartowanie” i „Przekucie”.
  - Not chosen:
    - b: tylko „Wprawne kucie” — drzewo służy wtedy głównie mieczowi
  - Source: „6 a” — doradca dnia za Mariusza, 2026-12-27, niepotwierdzone przez Mariusza
- 7. Kiedy uznajemy, że program z pierwszej mapy nie wystarcza na drugą?
  - Answer: a — gdy z poprawioną samą liczbą mieczy wygrywa najwyżej połowę tego, co program napisany na drugą mapę; najwyżej trzy nieudane próby strojenia.
  - Not chosen:
    - b: gdy wygrywa o co najmniej 4 przejścia na 100 mniej — przejdzie też mapa, na której wystarczy drobna poprawka
  - Source: „7 a” z dopiskiem o trzech próbach — doradca dnia za Mariusza, 2026-12-27, niepotwierdzone przez Mariusza
- 8. Jak nazywają się mapy i co je otwiera?
  - Answer: a — „Zbocze — długi stok” i „Zbocze — kuźnia pod granią”, obie otwiera „Zbocze — stary piec”.
  - Not chosen:
    - b: trzecią mapę otwiera druga — jedna droga, a trzecia musiałaby być trudniejsza od drugiej
  - Source: „8 a” — doradca dnia za Mariusza, 2026-12-27, niepotwierdzone przez Mariusza
- 9. Czy gra mówi graczowi, że napierśnik pękł?
  - Answer: a — tak, wpis w kronice jak przy ubraniu.
  - Not chosen:
    - b: nie, jak przy tarczy — gracz dowiaduje się dopiero z ekranu postaci albo z licznika celu
  - Source: „9 a” — doradca dnia za Mariusza, 2026-12-27, niepotwierdzone przez Mariusza
- Które mapy i ikony?
  - Answer: trzy różne mapy; ikona napierśnika i ikona żelaznego kilofa A.
  - Source: Mariusz, 2026-12-27, „1. b” na dopytanie o mapy i „5. jest ok / 6. jest ok” o ikonach, przez doradcę dnia; `piec_rzemieslnika_loop2.md`, „Questions to settle”, odpowiedzi 4 i 6
- Przyjęcie całego dokumentu z sześcioma ustaleniami, wersja sha256 f04144c4e140: „11 a” — doradca dnia za Mariusza, 2026-12-27, niepotwierdzone przez Mariusza; Mariusz sam wybrał odpowiedzi 1, 2 i 4 oraz mapy i ikony.

## Context

- Kod czytany na `main` przy db66b5da, a piec z gałęzi `task/piec-rzemieslnika` i z jej planu, przed wdrożeniem. Cykl tego zadania rusza po scaleniu zadania 13 i czyta stan po nim.
- Próba trwałości kilofa, 2026-12-27: skrypt porównań z cyklu wydobycia (PR 271) na „Zbocze — żleb”, losowania 1–1000, do 4000 minut gry. Pierwsza liczba to udział wygranych z ostrzeniem, druga bez ostrzenia:

  | Użyć kilofa | bez gałęzi | z „Bogatą żyłą” |
  |---|---|---|
  | 30 (dziś) | 45,1% / 0% | 48% / 11,6% |
  | 45 | 45,9% / 0% | 48% / 33,6% |
  | 60 | 46% / 0% | 48% / 44,1% |
  | 80 | 46,1% / 11,1% | 48% / 49,1% |
- Ta sama próba z rudą na 0,6 kafelków i celem 12 rud, czyli na dwa miecze: 26,3% z kilofem na 30 użyć i 46,8% z kilofem na 60. Nie obejmuje drogi do pieca, palenia ani robienia mieczy.
- Plecak mieści 15 sztuk, a z nosidłem ze skóry 20 (D-64).
- Tarcza od rzemieślnika na 4. poziomie zmniejsza cios średnio o 5 (2 w danych i po 1 za poziom, `src/browser/sim/data/items.ts`, `hideShield`), a wilk zadaje 7.
- „Zbocze — żleb” trzyma poza mapą rudę i kilof ze skrzynki (`keepsOut` w `src/browser/sim/data/map-rows-ore.ts`); żelazny kilof to nowa rzecz, więc sama z siebie na tę listę nie wejdzie.
- Zmiana wiersza mapy wymaga przed scaleniem krótkiego sprawdzenia tej mapy (`AGENTS.md`), a pełny pomiar robi zadanie na końcu projektu.

## Questions carried to cycle

- Ostateczne liczby obu rzeczy i obu map ustawia krótkie sprawdzenie (`.claude/skills/loop2-balance/SKILL.md`, „The short check of a new or changed map”).

## Human actions

none

## Decisions in play

Pierwszy akapit każdego wpisu z `foundations/decisions.md` przy db66b5da; pełny tekst cykl czyta w pliku. Z definicji projektu zadanie realizuje D-136 i D-438, zapisane wcześniej przez zadania 9 i 5.

- D-24 — What is a game map made of? — mapa ma piec; odległość rudy od pieca to nowa dana mapy; zmienia się: dopisek o odległości rudy
  > A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —, cost of a move, attacking creatures with how often they attack, and resources stand in the map's data, each resource with its density, stock per tile and time to renew one piece, no time meaning a resource that does not renew. What is not on the map's list of resources cannot be gathered or revealed there. Which tile gets what is drawn by the map run from its seed, within the bounds the map sets. […]
- D-136 — How is a map solved, and what opens the next one? — mapy liczą rzeczy zrobione na nich w tym przejściu
  > The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together — and a map opens when the map its data names as its opener is solved. A streak counts the successive game minutes in which the character loses no health to cold or hunger: a game minute with such a loss sets it to zero, wounds taken in combat do not, and every change, in a map run that has not ended, of the program rules or rule groups the map run carries out, and every switch of the character to another program during that map run, sets it to zero, on every map, while a change of the trip plan alone leaves it. […]
- D-144 — What actions does a character use in combat? — napierśnik zmniejsza cios stworzenia obok tarczy; zmienia się: dopisek o napierśniku
  > The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage of the piece in the main hand where its weapon is kept piece by piece (D-471) and the damage the weapon's data give, 6 for the stick, where it is counted in pieces, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike. Another dodge refreshes that reduction, the strike consumes it with damage floored at zero, a creature’s dodge leaves it pending, and the encounter’s end clears it. The wolf has 24 health and a strike of 7 damage, follows „Zdrowie poniżej 8 → Odskocz; Zawsze → Uderz”, and its dodge gives up its action with no protection. […]
- D-187 — How does a map cap equipment and loot? — listy rzeczy, których się nie wnosi; założone wyposażenie wchodzi
  > A map's data can set two independent whole-piece caps from zero up, one for entry and one for exit, each optionally unset. The entry cap clips the trip plan when the character enters and the exit cap at completion; gathering during the run is bounded by the backpack's height (D-64), which the map's caps leave unchanged. The caps clip no gear: the gear of the character goes into a map run and out of it whole and counts toward neither cap. […]
- D-438 — May the progression require the player's absence? — mapy rozwiązywalne z tego, co dały wcześniejsze
  > The progression never requires the player's absence: time away gives progress and additional things, and each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more. […]
- D-448 — How may a map differ from the map that opens it? — mapa trudniejsza od otwierającej
  > A map may differ from the map that opens it by its numbers alone, and it gives the next stage of the progression. Only a wall asks for something new that improves the result; a map may also bring a new rule into its solving condition, which every player meets — combat, a number of pieces of an item in the backpack, or work done on the map (D-136) — and such a map is neither a wall nor a map that differs by its numbers alone. […]
- D-456 — Which slots does the gear have, and which item fits which? — napierśnik na „Tułów”, kilof w ręce głównej
  > The gear has nine slots, each holding one piece: „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi”, three pockets of the belt and „Plecy”, each slot being of one place, the three pockets of the place „Kieszeń”. The data of each item name the place it fits. „Uderz — {rzecz}” takes its weapon from the main hand and from no other slot. […]
- D-466 — Where does a new map stand in the order of the game maps' data? — miejsce nowych map w danych
  > A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map, and, where the map opening it opens no map yet, right after the map opening it. The maps that one map opens stand in the order in which they were added, and the line of rungs that grows from a map stands after the maps that map opened before the line began and after their lines of rungs, so a line of rungs may stand apart from the map it grows from: the maps of Las stand as Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Las — wyręb II, Las — polana, Las — polana II, Las — wilczy trop, Las — wilczy trop II, Las — matecznik, Las — jar, Las — jar II, Las — jar III, Las — wataha II and Las — wataha III, the rungs of Las — głębiej standing after Las — wataha, which it opened before them, and those of Las — wataha after Las — jar, the last map that Las — wataha opens, and the maps behind it; and Zbocze, of the region „Zbocze”, which Las — głębiej opens, stands in the data after Pustkowie III and before Las — matecznik. Zbocze — żleb, which Zbocze opens, and its rung Zbocze — żleb II stand after Las — wilczy trop II, the line of rungs of the last map Zbocze opened before it, and before Las — matecznik. […]
- D-469 — Which items are single pieces with numbers of their own? — obie rzeczy sztuka po sztuce
  > The game's data say of each kind of item whether it is counted or kept piece by piece. A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords; a counted item, such as a stick or a berry, is a count of pieces alike, beside which a map run on a map that asks for pieces of that item made there, or of that material extracted there, keeps how many of them were made or extracted there (D-136). Clothing, shields and the tools — the hatchet, the flint, the pickaxe and the whetstone — are kept piece by piece, as the club is, and loot, food, fuel, poultices and ore are counted. […]
- D-472 — How do the maker's skill and chance set a number of a piece at its making? — losowanie liczb obu rzeczy
  > The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data. Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind. […]
- D-479 — Which character skill do the making and the use of an item grow? — robienie obu rzeczy uczy tylko pracy przy piecu, jak zapisuje zadanie 13
  > The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds, which stand among the predispositions of the craftsman and not of the mage. The making of the rope, the making of the item that raises the backpack's height (D-64) and the repair of a weapon with a rope grow one of those three skills, as the game's data give, while the mage's spell „Odnów” stays a spell of the mage (D-145). […]
- D-481 — How do clothing and a shield wear? — zużycie napierśnika; zmienia się: napierśnik zużywa się od ciosów, a jego pęknięcie ma wpis
  > A piece of clothing wears by the game minutes it is worn in a map run, one minute for each worn piece in each game minute outside combat in which the step of the body runs, on every map. A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144). Each breaks at the limit of minutes or of blows of its piece, a number the data give its kind (D-471), and leaves its slot, and its wear lasts from map run to map run, as a weapon's does, and is a number of the piece. […]
- D-540 — Which figure does the scene show? — żelazny kilof w ręce i napierśnik na postaci
  > The scene shows the character of the map run by the frames of its archetype, which the game's data name for each archetype. What the decisions of the foundation give the mage as the figure of the scene, of the picture band of Siedziba and of the screen Postać — where it goes for an action, how it walks, what stands over its head, where it stands in the frame — holds for the figure of every archetype. […]
- D-561 — How does a flint wear, and how do „Naostrz” and „Załataj” give wear back? — ostrzenie żelaznego kilofa
  > Each finished „Skrzesaj” takes one use from the flint of the backpack that it takes, the first of them to come there (D-23), and a flint whose borne uses reach the uses it withstands breaks and leaves the backpack. With the branch „Oszczędne krzesanie” bought, chance decides whether a finished „Skrzesaj” takes no use, by the chance its ranks give (D-562), from a random generator of its own (D-22). […]
- D-562 — What do the branches of the craftsman's trees of making and of lighting give, and at what prices? — gałęzie trzech drzew wytwarzania
  > Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2; „Naprawa”, which opens „Napraw — {rzecz}” (D-145), price 3; „Ostra krawędź” +2 damage of every weapon made, price 2. […]
- D-621 — May two maps have the same time of day together with the same weather? — pora dnia i pogoda nowych map
  > Two maps of one kind of place (D-314) never have the same time of day together with the same weather (D-620), while maps of different kinds may. […]
- D-622 — How does a landscape stand in the game's data, and what does a layout keep clear? — układy krajobrazu nowych map
  > The game's data give each kind of place (D-314) its pictures, its tile of the ground and the edges of the frame by which a picture of it may leave the frame, and each map a layout of its own: a list of placed elements — far strips at the horizon, marks on the ground, standing things, side walls and the line where the ground ends — whose places are the same in every map run. An element names its picture and its place and holds no size, since the one place in the code that gives the scene its perspective (D-349) gives every size, and a landscape stays whole where that place gives all its things one scale. A layout belongs to one kind and to one map, and no two maps of one kind have the same elements in the same places. […]
- D-792 — How does a mage enchant a piece of an item, and what does it cost? — zaklinanie ubrań a napierśnik
  > The mage enchants on a map run, by a program rule and outside combat, with one action for each power: „Zaklnij płomykiem — {broń}”, „Zaklnij żarem — {broń}”, „Zaklnij szronem — {broń}” and „Zaklnij ciepłem — {ubranie}”. The targets of the first three are the weapons the game's data mark for it, each weapon kept piece by piece, and those of the last each piece of clothing. The mage enchants the weapon its main hand holds or the clothing it wears, and takes neither from the backpack. […]
- D-953 — How does the character take ore from the rock, and what does it cost? — kilof przy odłupywaniu; zmienia się: dopisek o żelaznym kilofie
  > The row of a material in the game's data may carry the mark of extraction, which holds everything that taking it asks: the game minutes, the chance to hit, the uses one attempt takes from the pickaxe, the pieces „Rozłup” brings and the fewest uses the pickaxe has left for it. A material with the mark, the ore, is taken by extraction alone: it is a target of „Odłup — {rzecz}” and „Rozłup — {rzecz}” and no target of „Zbierz” or „Obchód”, while the actions and conditions that only seek or count what lies on a tile take it as any other material. The numbers of this decision stand in that mark and are starting values (D-18). […]
- D-959 — What must sharpening give on a map with ore? — ostrzenie ma się opłacać na każdej mapie z rudą; zmienia się: obejmuje żelazny kilof
  > On a map with ore, a program that sharpens the pickaxe solves a larger share of the map runs than the same program without sharpening, and than a program that makes new pickaxes instead and takes as many places of the backpack, for a craftsman with no branch of „Wydobycie” and for one with „Rozłupanie” on both sides too. It also solves a larger share than without sharpening with each branch of „Wydobycie” bought alone and in full, and with „Bogata żyła” and „Wytrzymałe narzędzia” in full together. […]

Wpisy zadania 13, jeszcze niescalone, w brzmieniu z gałęzi `task/piec-rzemieslnika`; numery i treść mogą się zmienić do scalenia:

- D-991 — Where does a furnace stand on a map, and when does the player see it? — stały kafelek pieca
  > A furnace stands on one fixed tile of its map, which the map's data give, the same in every map run. The player sees it from the entry onto the map, before its tile is revealed, and „Idź — piec” leads the character to it from the first game minute, over tiles not yet revealed too. The furnace alone is seen so: its tile is revealed as any other, may hold resources and shows none of them until then. […]
- D-992 — How is a furnace lit and kept, and what does work at it ask for? — praca przy palącym się piecu
  > A furnace stands cold until the craftsman lights it and burns on only while it is fed, and a thing whose recipe names the furnace is made only on the tile of a burning furnace that has at least as many minutes left as the work lasts. The ore goes straight into such a thing, with no iron made of it first. In any other case the work does not start, uses nothing up and names the reason (D-380). […]
- D-993 — What does the tree „Praca przy piecu” give, and at what prices? — drzewo „Praca przy piecu”; zmienia się: gałęzie działają na trzy rzeczy
  > „Praca przy piecu”, a character skill among the predispositions of the craftsman alone that grows as D-479 gives, has a tree of its own, whose levels D-495 gives and whose tiers D-496 gives. Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Wprawne kucie” −4 minutes of the making of the sword and of „Przekuj — miecz”, prices 1, 1, 2; „Oszczędny ogień” +5 minutes of burning from each piece of fuel put into a furnace, the 60 minutes of a lighting staying as they are, prices 1, 1; „Żar pod popiołem”, which opens „Rozdmuchaj — piec”, price 2; „Hartowanie” +5 blows that a sword withstands, added at its making (D-473), prices 1, 2; „Przekucie”, which opens „Przekuj — miecz”, price 3. These numbers stand in the data of the character skills and are starting values (D-18). […]
- D-994 — What is the sword, and what acts on it? — miecz
  > The sword, „miecz”, is a weapon kept piece by piece (D-469) that either archetype holds in the main hand (D-456), made of 6 ores and one rope in 40 game minutes at a burning furnace alone (D-992). Its data give the damage 18, with an interval 4 wide and a bonus of 1, and 40 blows, with an interval 6 wide and a bonus of 2, both drawn as D-472 gives by the level of „Praca przy piecu”. These numbers are starting values (D-18). […]
- D-995 — Does a map with a furnace ask for more than the thing made at it? — przetrwanie na mapach z piecem
  > A map with a furnace asks in its solving condition for a time of survival too, a streak (D-136), beside what is made at the furnace. […]
- D-996 — What does a furnace bring into the Understanding? — co piec wprowadza do Zrozumienia
  > The first game minute passed on a map whose data place a furnace brings the furnace, „Idź — piec”, „Rozpal — piec” and the conditions „Czas palenia pieca” and „Piec tutaj”, whichever character passes it, and with „Rozpal — piec” come its tree, „Praca przy piecu”, and the actions of the branches of that tree, „Rozdmuchaj — piec” and „Przekuj” (D-195). The first finished lighting of a furnace, by „Rozpal — piec” or by „Rozdmuchaj — piec”, brings „Dołóż do pieca” and the sword. […]
- D-999 — On which maps does the balance instrument make a thing of the furnace? — na których mapach przyrząd robi rzeczy z pieca
  > The instrument makes a thing whose recipe names the furnace from the stock (D-477), for a program of the mage and of the craftsman alike, only on a measured map that stands in the order of the game maps' data after the first map whose data place a furnace. On that map and on every map before it the thing is not made, and the report says that it cannot be. The instrument reads the place of work from the recipe and the order from the maps' data, and names neither the thing nor the map. […]

## Settlements to record

Candidates: 10 shown, 6 accepted — 2026-12-27

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | „Wprawne kucie”, „Hartowanie” i „Przekucie” działają na każdą rzecz z pieca, a gałęzie robienia narzędzi i ubrań na żadną. | sentence of D-993 (numer z gałęzi zadania 13) | pytanie 6, „6 a”, doradca dnia za Mariusza, niepotwierdzone przez Mariusza | że gałęzie pieca zmieniają tylko miecz, a żelazny kilof bierze „Wytrzymałe narzędzia” |
| 2 | Ostrzenie ma się opłacać także z żelaznym kilofem, a na mapy z rudą nie wnosi się go ze skrzynki. | sentence of D-959 | pytanie 5, „5 a”, doradca dnia za Mariusza, niepotwierdzone przez Mariusza | że zasada dotyczy tylko zwykłego kilofa, a zapasowy żelazny wolno przynieść |
| 3 | Mapa z piecem może trzymać rudę w podanej odległości od pieca. | sentence of D-24 | „To do”, punkt 4; przyjęte „10 a”, doradca dnia za Mariusza, niepotwierdzone przez Mariusza | że daleką rudę daje się samą gęstością albo ręcznie wpisanymi kafelkami |
| 4 | Żelazny kilof odłupuje rudę i ostrzy się jak zwykły, tylko wytrzymuje więcej użyć. | sentence of D-953 | „To do”, punkt 1; przyjęte „10 a”, doradca dnia za Mariusza, niepotwierdzone przez Mariusza | że żelazny ma inny czas albo szansę odłupania |
| 5 | Pęknięcie napierśnika ma wpis w kronice przejścia, jak pęknięcie ubrania. | sentence of D-481 | pytanie 9, „9 a”, doradca dnia za Mariusza, niepotwierdzone przez Mariusza | że napierśnik pęka po cichu, jak tarcza |
| 6 | Napierśnik działa jak zbroja: chroni przed każdym ciosem razem z tarczą, zużywa się od ciosów, a nie od czasu, słabo grzeje, jego ochrony nie zmienia los ani wytwórca, sam nie zbija ciosu do zera i mag go nie zaklina. | decision | pytanie 4, odpowiedź Mariusza „4. a” | że napierśnik jest ubraniem: niszczeje od noszenia, da się go łatać i zakląć ciepłem, a z tarczą daje odporność na wilka |

## Out of scope

- Piec w obozie i gotowanie (projekt 6).
- Trudniejsze szczeble map z piecem.
- Tarcza dalej pęka bez słowa w kronice; to zadanie tego nie zmienia.
