---
title: "loop2: brakujące warunki reguł — zaprzeczenie warunku, pełny plecak, zdrowie dostępne razem z opatrunkiem"
status: draft
created: 2026-12-26
updated: 2026-12-27
tags: [zadanie]
related: "the project's note"
---

## Po co to

- **Jak jest dziś:** nie da się napisać „przeciwnik ma powyżej” ani „plecak jest pełny”. „Zdrowie poniżej” pojawia się dopiero po pierwszej napaści, choć opatrunek można zrobić wcześniej.
- **Kto to odczuwa:** gracz, który wie, co postać ma zrobić, a nie ma jak tego zapisać.
- **Co jeśli nic:** część pomysłów na program jest niemożliwa albo wymaga obejścia.

# loop2: brakujące warunki reguł — zaprzeczenie warunku, pełny plecak, zdrowie dostępne razem z opatrunkiem

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Gracz nie może napisać reguły na sytuację przeciwną do warunku z listy. Mariusz: „Barkuje reguły - przeciwnik ma powyżej x zdrowia (albo może po prostu brakuje negacji reguły, żeby to było uniwersalne)”.
- Gracz nie może napisać reguły na pełny plecak. Mariusz: „Brakuje mi reguły kiedy ekwipunek jest pełny”.
- Gracz może zrobić opatrunek, zanim dostanie warunek na zdrowie. Mariusz: „Mogę zrobić opatrunek, a nie mam dla niego reguły poniżej zdrowia”.

### To do

1. Warunek nazywa to, co sprawdza, a gracz wybiera kierunek przełącznikiem. Nazwy i kierunki:

   | Grupa | Nazwa | Kierunki | Przykład zdania | Dzisiejszy warunek |
   |---|---|---|---|---|
   | Ciało | Temperatura | poniżej / co najmniej | Temperatura poniżej 36,5 °C | Temperatura poniżej |
   | Ciało | Sytość | poniżej / co najmniej | Sytość poniżej 50 % | Sytość poniżej |
   | Ciało | Zdrowie | poniżej / co najmniej | Zdrowie co najmniej 80 pkt | Zdrowie poniżej |
   | Ciało | Energia natury | poniżej / co najmniej | Energia natury co najmniej 30 pkt | Energia natury poniżej |
   | Ciało | Miejsce wyposażenia | puste / zajęte | Miejsce wyposażenia puste — Kieszeń | Puste |
   | Plecak | Zapas | poniżej / co najmniej | Zapas co najmniej 3 szt. · Patyk | Zapas poniżej; Mam co najmniej |
   | Plecak | Wolne miejsca w plecaku | poniżej / co najmniej | Wolne miejsca w plecaku poniżej 1 | nowy |
   | Teren | Tu leży | mniej niż / co najmniej | Tu leży mniej niż 1 szt. · Patyk | Tu leży mniej niż |
   | Teren | Czas palenia ogniska | poniżej / co najmniej | Czas palenia ogniska poniżej 20 min | Zostało mniej niż — ognisko |
   | Teren | Ognisko tutaj | jest / nie ma | Ognisko tutaj: nie ma | Z dala od — ognisko (kierunek „nie ma”) |
   | Inne | Zawsze | brak | Zawsze | Zawsze |
   | Inne | Zdrowie przeciwnika | poniżej / co najmniej | Zdrowie przeciwnika co najmniej 40 pkt | Przeciwnik ma poniżej |
   | Inne | Czas do możliwej napaści | poniżej / co najmniej | Czas do możliwej napaści poniżej 40 min | Napaść możliwa za mniej niż |

   - Drugi kierunek jest dokładnym przeciwieństwem dzisiejszego warunku: „co najmniej” jest spełnione od podanej liczby w górę, a „Miejsce wyposażenia zajęte — Kieszeń” dopiero wtedy, gdy pełne są wszystkie trzy kieszenie.
   - Zakres, krok i liczba początkowa są te same w obu kierunkach i takie jak dziś; „Zapas” ma zakres od 0 do 50 i zaczyna od 8.
   - Opis warunku pod nazwą nie zakłada kierunku.
   - Kolejność w grupach jest dzisiejsza, jak w tabeli.
2. W edycji reguły i grupy reguł przełącznik kierunku stoi pod listą warunków, a nad liczbą i celem, na komputerze i na telefonie.
   - Zmiana kierunku zostawia liczbę i cel.
   - Warunek świeżo wybrany z listy zaczyna w kierunku dzisiejszego warunku; „Zapas” i „Wolne miejsca w plecaku” zaczynają od „poniżej”.
   - Odwraca się pojedynczy warunek, nie nawias.
3. Gdy nie ma o co pytać, niespełnione są oba kierunki: zdrowie przeciwnika poza walką, energia natury u postaci, która jej nie ma, czas do możliwej napaści w trakcie walki. Na mapie bez napaści „Czas do możliwej napaści co najmniej N” jest spełniony.
   - Brak palącego się ogniska to nadal 0 minut palenia, więc „Czas palenia ogniska co najmniej 20 min” nie jest wtedy spełniony, a „poniżej 20 min” jest.
4. „Wolne miejsca w plecaku” czyta, ile jeszcze sztuk zmieści plecak razem z rzeczą noszoną na plecach, nigdy mniej niż 0 (`backpackRoom` w `src/browser/sim/character.ts`). Liczba w warunku: od 0 do 50 co 1, na początku 1. Opis mówi, że poniżej 1 znaczy pełny plecak. Warunek odsłania pierwsza minuta z pełnym plecakiem, razem z „Wyrzuć”.
5. „Zdrowie” odsłania pierwszy zebrany mech albo pierwsza napaść dowolnego stworzenia, co nastąpi wcześniej.
6. „Zapas” w obu kierunkach odsłania pierwsza ukończona eksploracja.
7. Znak „!” przy regule, która na pewno nie ruszy, i jego wyjaśnienie obejmują każdy warunek połączony ze swoim przeciwieństwem, gdy obu nie da się spełnić naraz, także przy różnych liczbach, np. „Zdrowie poniżej 30” i „Zdrowie co najmniej 50”.
   - Wzór zdania z liczbą, jak dziś przy zapasie: „Ta reguła nigdy nie ruszy. Zdrowie nie może być naraz poniżej 30 i co najmniej 50.”
   - Bez liczby: „Kieszeń nie może być naraz pusta i zajęta.” oraz „Ognisko nie może naraz tutaj być i nie być.”
   - Gdy jeden z warunków stoi w regule, a drugi w jej grupie, zdanie mówi, który jest gdzie, jak dziś przy zapasie.
8. Zapisane programy graczy przechodzą na nowe warunki i działają jak dotąd.
   - Test: program ze wszystkimi dzisiejszymi rodzajami warunków, także w nawiasach i w warunku grupy, podejmuje po przeniesieniu te same decyzje co przed nim, w ręcznej wyprawie i w pętli zarobkowej uruchomionej z tym programem.
   - Gracz, który znał „Zapas poniżej” albo „Mam co najmniej”, zna „Zapas”; pozostałe znane warunki też zostają znane.
9. Programy wzorcowe do pomiaru map, zapisane nowymi warunkami, dają te same wyniki co przed zmianą. Dowód: `sweep` przed zmianą i po niej według `.claude/skills/loop2-balance/SKILL.md`, sekcja „A rebuild of the simulation”.
10. Zdania gry, które wymieniają warunki, mówią nowymi nazwami: pasek odkrycia i wpis kroniki o odkryciu, opis reguł stworzenia, wyjaśnienia znaku „!” i przykład reguły w samouczku.
   - Pasek odkrycia i wpis kroniki podają samą nazwę, bez kierunku i liczby. Pozostałe zdania podają nazwę, kierunek i liczbę.

### Questions to settle

- 1. Jak zaprzeczony warunek wygląda i brzmi dla gracza?
  - Answer: a) przełącznik kierunku pod wybranym warunkiem; warunek nazywa to, co sprawdza, bez kierunku, a zdanie czyta się po kolei: nazwa, kierunek, liczba. Słaby punkt: przełącznik widać dopiero po wybraniu warunku.
  - Not chosen:
    - b) słowo „nie:” przed warunkiem — gracz sam odwraca sens w głowie
    - c) osobne warunki na liście wyboru — lista rośnie prawie dwukrotnie
  - Source: Mariusz, 2026-12-27, przekazane dosłownie przez doradcę dnia: „Wydaje mi się, że opcja a miała by największy sens, ale musiałyby się zmienić opisy warunków - że nie Przeciwnik ma poniżej, tylko - Zdrowie przeciwnika > poniżej/conajmniej > liczba”
- 2. Czy zaprzeczyć można pojedynczemu warunkowi, czy także całemu nawiasowi?
  - Answer: a) tylko pojedynczemu. Słaby punkt: przy dużym nawiasie gracz odwraca każdy warunek osobno i sam zmienia łącznik.
  - Not chosen:
    - b) także nawiasowi — druga rzecz do nauczenia i kolejny przycisk w ciasnej na telefonie linii nawiasu
  - Source: doradca dnia za Mariusza, 2026-12-27: „2 a”; niepotwierdzone przez Mariusza
- 3. Co znaczy zaprzeczony warunek, gdy nie ma o co pytać, np. „przeciwnik ma co najmniej 40” poza walką?
  - Answer: a) oba kierunki są niespełnione; na mapie bez napaści „Czas do możliwej napaści co najmniej N” jest spełniony. Słaby punkt: przy obu kierunkach może stać ✗.
  - Not chosen:
    - b) zwykłe odwrócenie — reguła „przeciwnik ma co najmniej 40 → zjedz jagodę” działałaby cały czas poza walką
  - Source: doradca dnia za Mariusza, 2026-12-27: „3 a: skoro przy obu wersjach może stać ✗, pod warunkiem ma być widać krótki powód, np. „teraz nie ma przeciwnika”, o ile edytor ma już miejsce na takie zdanie. Jeśli nie ma, nie dodawaj nowego elementu, tylko zapisz to jako znany brak.”; niepotwierdzone przez Mariusza
- 4. Czy warunek plecaka mówi „pełny”, czy „wolnych miejsc mniej niż N”?
  - Answer: a) „Wolne miejsca w plecaku poniżej N”, na początku N = 1. Słaby punkt: „poniżej 1” jest mniej oczywiste niż „pełny”; łagodzi to opis.
  - Not chosen:
    - b) „Plecak pełny” bez liczby — nie wystarczy przy tuszy, która zajmie 5 miejsc, i trzeba będzie dodać drugi warunek
  - Source: doradca dnia za Mariusza, 2026-12-27: „4 a”; niepotwierdzone przez Mariusza
- 5. Kiedy gracz poznaje warunek plecaka?
  - Answer: a) przy pierwszym pełnym plecaku, razem z „Wyrzuć”. Słaby punkt: nie da się zabezpieczyć przed pierwszym zapełnieniem.
  - Not chosen:
    - b) od pierwszej eksploracji — kolejna pozycja na liście, zanim jest potrzebna
  - Source: doradca dnia za Mariusza, 2026-12-27: „5 a”; niepotwierdzone przez Mariusza
- 6. Co odsłania „Zdrowie poniżej”?
  - Answer: a) pierwszy zebrany mech albo pierwsza napaść, co nastąpi wcześniej. Słaby punkt: D-121 odrzuciła podobny pomysł, bo oddziela warunek od napaści, na którą odpowiada.
  - Not chosen:
    - b) tylko pierwszy mech — napadnięty przed zebraniem mchu walczy bez tego warunku
    - c) pierwszy zrobiony opatrunek albo napaść — warunek przychodzi dopiero po zrobieniu opatrunku
  - Source: doradca dnia za Mariusza, 2026-12-27: „6 a”; niepotwierdzone przez Mariusza
- 7. Czy znak „!” rozpoznaje sprzeczność warunku z jego przeciwieństwem?
  - Answer: a) tak, dla każdego warunku i jego przeciwieństwa, ze zdaniem wyjaśnienia. Słaby punkt: więcej kodu i nowe zdania.
  - Not chosen:
    - b) nie, tylko zapas rzeczy, jak dziś — gra milczy o pomyłce, którą odwracanie warunków ułatwia
  - Source: doradca dnia za Mariusza, 2026-12-27: „7 a: sprzecznością jest też para z różnymi liczbami, której nie da się spełnić, np. „Zdrowie poniżej 30 i Zdrowie co najmniej 50””; niepotwierdzone przez Mariusza
- 8. Jak nazywają się wszystkie warunki i dwa kierunki każdego z nich, i czy „Zapas poniżej” i „Mam co najmniej” stają się jednym warunkiem „Zapas”?
  - Answer: a) nazwy z tabeli w punkcie 1 *To do*, razem z połączeniem w „Zapas” i z „Ognisko tutaj: jest / nie ma”. Słaby punkt: gracz zobaczy inne nazwy także w zapisanych programach.
  - Not chosen:
    - „Ognisko: daleko / tutaj” — „daleko” mówi co innego niż warunek, który sprawdza tylko kafelek postaci
    - c) „Zapas poniżej” i „Mam co najmniej” osobno — ta sama rzecz stoi na liście dwa razy i jako jedyna nie ma przełącznika
  - Source: Mariusz, 2026-12-27, przekazane przez doradcę dnia: „a”, przy wariancie „Tak, z »Ognisko tutaj: jest / nie ma«”
- 9. Od kiedy gracz zna „Zapas” i z jaką liczbą zaczyna?
  - Answer: od pierwszej eksploracji; najmniejsza liczba 0; liczba początkowa 8 w obu kierunkach. Osobna liczba 1 dla „co najmniej” wymagałaby pamiętania w edytorze, czy gracz już ruszył liczbę.
  - Source: doradca dnia za Mariusza, 2026-12-27: „»Zapas« znany od pierwszej eksploracji, najmniejsza liczba 0, liczba początkowa 8 dla »poniżej« i 1 dla »co najmniej« […] Jeśli to wymaga nowego stanu w edytorze, zostań przy 8 dla obu.”; niepotwierdzone przez Mariusza

## Context

- Źródło uwag: `the author's daily note`, „Notatki podręczne”.
- Stan kodu czytany na `origin/main` przy a4ce2d94.
- Lista ma 13 warunków (`src/browser/sim/data/conditions.ts`, `CONDITIONS`). „Zapas poniżej” i „Mam co najmniej” są już parą przeciwieństw; pozostałe pary nie mają.
- Gra liczy warunek w `src/browser/sim/program.ts`, funkcja `conditionHolds`. Poza walką „Przeciwnik ma poniżej” jest niespełniony; „Energia natury poniżej” jest zawsze niespełniona u postaci bez energii natury; „Napaść możliwa za mniej niż” jest niespełniona w walce i na mapie bez napaści.
- Mech leży już na mapie Las, na której nic nie napada, a pierwsze napaści są od mapy Las — głębiej (`src/browser/sim/data/maps.ts`, wiersze `forest` i `forestDeep`). Zdrowie spada też od zimna i głodu (D-60).
- Dziś każda rzecz w danych ma jedno zdarzenie, które ją odsłania (pole `revealedBy`).
- Odkrycie działa także w starym zapisie: gdy gracz warunku jeszcze nie zna, przynosi go następne takie zdarzenie.
- Zadanie nie dodaje ani nie zmienia mapy, więc według `AGENTS.md` nie wymaga pomiaru balansu przed scaleniem.
- Po zmianie kształtu zapisu trwająca ręczna wyprawa i pętle zarobkowe gracza kończą się przy wczytaniu (D-546), jak przy każdej takiej wersji: rzeczy wracają, o ile mieszczą się w skrzyni, pętle wypłacają wprawę, a wprawa trwającej ręcznej wyprawy przepada. Dlatego test z punktu 8 porównuje pętlę uruchomioną po przeniesieniu.
- Stare nazwy stoją w 28 decyzjach: D-121, D-125, D-128, D-140, D-143, D-144, D-145, D-151, D-175, D-178, D-288, D-289, D-290, D-291, D-295, D-300, D-305, D-309, D-316, D-345, D-376, D-380, D-404, D-423, D-455, D-459, D-772, D-958.
- Makiety, poza gitem, w `../../refine-warunki/`: `warianty.png` (trzy wersje z pytania 1), `komputer.png` i `telefon.png` (nowe nazwy z pytania 8; nieaktualne są tam „Ognisko daleko” i kolejność w grupie Inne).
- „Zapas poniżej” i „Mam co najmniej” czytają tę samą liczbę sztuk w plecaku i są dokładnym przeciwieństwem przy tej samej liczbie (`src/browser/sim/program.ts`, `conditionHolds`). Różnią się liczbą początkową (8 i 1), najmniejszą liczbą (0 i 1) i chwilą odkrycia (pierwsza eksploracja i pierwszy zebrany składnik przepisu).
- Obok stoi `the task on easier writing of a program in the author's backlog`, które zmienia ten sam edytor (podpowiadanie czynności do warunku), więc rusza dopiero po scaleniu tego zadania (doradca dnia, 2026-12-27).
- Znany brak: edytor nie mówi, dlaczego przy obu kierunkach warunku stoi ✗, np. „teraz nie ma przeciwnika”. Wiersz warunku ma dziś tylko swoje zdanie i znak ✓ albo ✗, bez miejsca na powód (`src/browser/view/condition-field.tsx`, `ConditionPart`; D-300).
- Projekt 6 wprowadza tuszę, która zajmuje w plecaku 5 miejsc (`the definition of project 6 in the author's notes`, punkt 12 zakresu).
- Wytyczne kodowania, testowania i wyglądu obejmują wszystkie dotknięte części; luk nie znaleziono.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-491: „The condition of a program rule and of a rule group is one condition of the closed list, or several conditions of the closed list joined by AND and OR, with brackets to any depth.” Zmiana: częścią warunku może być też przeciwieństwo pojedynczego warunku z listy, wybrane jako jego drugi kierunek.
- D-151: „Outside combat the own-health condition still reads the character’s health and the opponent-health condition is false”. Zmiana: poza walką niespełnione są oba kierunki „Zdrowia przeciwnika”.
- D-376: „A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it”. Zmiana: „co najmniej” jest spełnione od liczby w górę przy każdym warunku z liczbą; „Mam co najmniej” wchodzi w „Zapas”; dochodzą „Wolne miejsca w plecaku” i przypadki z punktu 3.
- D-121: „the first gathered moss brings the bandage”; „the first game minute in which a character's backpack is full brings „Wyrzuć””. Zmiana: pierwszy zebrany mech przynosi też „Zdrowie”, pierwszy pełny plecak „Wolne miejsca w plecaku”, a pierwsza eksploracja „Zapas” w obu kierunkach zamiast „Mam co najmniej” przy pierwszym składniku.
- D-143: „The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie poniżej” and „Przeciwnik ma poniżej” into the Understanding”. Zmiana: „Zdrowie” przychodzi z napaścią tylko wtedy, gdy nie przyniósł go wcześniej mech.
- D-128: „What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles”. Zmiana: jedną rzecz może odsłaniać więcej niż jedno zdarzenie, pierwsze, które nastąpi.
- D-64: „The backpack's cap counts the pieces of all items together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn.” Bez zmiany.
- D-290: „The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Puste; Plecak — Zapas, Mam co najmniej”. Zmiana: grupa Plecak ma „Zapas” i „Wolne miejsca w plecaku”, a pozostałe warunki stoją pod nowymi nazwami w swoich grupach.
- D-288 i D-306: edycja warunku w ramkach i to, co rozwija jego wiersz. Zmiana: rozwinięty wiersz warunku ma też przełącznik kierunku.
- D-300: „✓ in `positive` stands beside each condition of the closed list that holds now and ✗ in `text-label` beside each that does not”. Bez zmiany: gdy nie ma o co pytać, ✗ stoi przy obu kierunkach warunku.
- D-305: „the conditions of the rule and of its rule group can never hold together”. Zdanie zostaje; gra zaczyna je stosować do każdego warunku i jego przeciwieństwa, nie tylko do zapasu rzeczy.
- D-423: „A new condition „Mam co najmniej” starts with Patyk, beside the number 1, where the character knows Patyk”. Zmiana: zostaje jeden warunek „Zapas”, który zaczyna od Patyka i liczby 8.
- D-459: „The condition „Puste — {miejsce}” holds when the place it names holds nothing; „Puste — Kieszeń” holds when at least one pocket is empty.” Zmiana: nazwa „Miejsce wyposażenia”; kierunek „zajęte” jest dokładnym przeciwieństwem.
- D-345: „W regułach można teraz sprawdzić: Tu leży mniej niż … szt., Zapas poniżej … szt.” Zmiana: przykład mówi nowymi nazwami, bez kierunku.
- D-206: „A saved game state of an older version, from 24 up, is carried into the game in parts, for every player”; „The version rises with every change of the shape”. Bez zmiany.
- D-546: „The manual map run and the earning loops of a carried game (D-206) end”. Bez zmiany.
- D-549: „The reader of D-206 takes an element with such a successor as that successor”. Zmiana: następca warunku może nieść też kierunek.

## Settlements to record

Candidates: 9 shown, 9 accepted — 2026-12-27

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Warunek nazywa to, co sprawdza, a kierunek („poniżej / co najmniej”) wybiera przełącznik pod nim. | sentence of D-306 | pytanie 1 | czy przeciwieństwo dostaje słowo „nie:” albo osobną pozycję na liście |
| 2 | Odwraca się pojedynczy warunek, nie cały nawias. | sentence of D-491 | pytanie 2 | czy nawias też dostaje przełącznik |
| 3 | Gdy nie ma o co pytać, niespełnione są oba kierunki; na mapie bez napaści „Czas do możliwej napaści co najmniej N” jest spełniony. | sentence of D-376 | pytanie 3 | czy „co najmniej” działa poza walką cały czas |
| 4 | Pełny plecak zapisuje się jako „Wolne miejsca w plecaku poniżej 1”, a nie osobnym warunkiem „pełny”. | sentence of D-376 | pytanie 4 | czy dodać warunek bez liczby |
| 5 | „Wolne miejsca w plecaku” przychodzi z pierwszym pełnym plecakiem, razem z „Wyrzuć”. | sentence of D-121 | pytanie 5 | czy warunek jest znany od pierwszej eksploracji |
| 6 | „Zdrowie” odsłania pierwszy mech albo pierwsza napaść, co nastąpi wcześniej, więc jedną rzecz może odsłaniać więcej niż jedno zdarzenie. | sentence of D-128 | pytanie 6 | czy przenieść odkrycie z napaści na mech |
| 7 | Znak „!” łapie każdy warunek połączony ze swoim przeciwieństwem, gdy obu nie da się spełnić naraz, także przy różnych liczbach. | sentence of D-305 | pytanie 7 | czy zostać przy samym zapasie rzeczy |
| 8 | „Zapas poniżej” i „Mam co najmniej” są jednym warunkiem „Zapas”, znanym od pierwszej eksploracji, który w obu kierunkach zaczyna od 8. | sentence of D-423 | pytania 8 i 9 | czy zostawić dwa warunki i osobną liczbę początkową |
| 9 | Nazwy warunków i ich kierunków, w tym „Ognisko tutaj: jest / nie ma”. | data or code: `src/browser/sim/data/conditions.ts` | pytanie 8, tabela w punkcie 1 *To do* | jakich słów użyć przy każdym warunku |

## Out of scope

- Zdanie z powodem przy warunku, którego oba kierunki są niespełnione: edytor nie ma dziś na nie miejsca.
- Odwracanie całego nawiasu.
