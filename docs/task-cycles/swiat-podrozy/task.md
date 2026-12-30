---
title: "loop2: świat podróży — krainy z granicami liczb i kafelki, które powstają w miarę odkrywania"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: ["the project's note", "the project definition", "the note of the long journey"]
---

# loop2: świat podróży — krainy z granicami liczb i kafelki, które powstają w miarę odkrywania

Status: ready for cycle
Project relation: source only: definicja_projektu_7_loop2.md
Defect introduced by: none

## Description

### Need

- Podróż z projektu 7 potrzebuje świata bez granic, który powstaje po drodze, a dziś cała mapa powstaje przed pierwszą minutą, ma podane wymiary, a szukanie drogi przegląda wszystkie jej kafelki.
- Najbardziej ryzykowna niewiadoma projektu 7 to rozmiar odkrytego świata w zapisie gry (najwyżej 64 KB na gracza, D-104). Zadanie rozstrzyga ją, zanim projekt ruszy.
- Do startu projektu 7 ten kod leży w grze nieużywany i gracz niczego nie widzi. Ten koszt Mariusz przyjął.

### To do

1. W danych gry jest wzór krainy: granice temperatury oraz, dla każdego zasobu krainy, granice szansy, że leży na kafelku, liczby sztuk i minut odnawiania jednej sztuki, a do tego lista umiejętności, które kraina wycisza. Każda granica ma koniec łatwiejszy i trudniejszy. Trudniej znaczy: zimniej, mniejsza szansa, mniej sztuk, dłuższe odnawianie. Wzoru zwierząt nie ma, też jako pustego pola.
2. Są trzy krainy, z granicami od łatwiejszego do trudniejszego końca (jedna liczba: oba końce równe):

   | Kraina | Temperatura | Zasób | Szansa | Sztuki | Odnawianie (min) |
   |---|---|---|---|---|---|
   | Las | 0…−9 °C | patyk | 1…0,5 | 12…8 | 30…40 |
   | | | jagoda | 1…0,4 | 8…6 | 40…50 |
   | | | mech | 0,4…0,3 | 6 | 60 |
   | | | włókno | 0,4…0,3 | 6 | 60 |
   | | | grzyb | 0,4 | 6 | 60 |
   | | | zioło | 0,4 | 6 | 60 |
   | Pustkowie | −13…−22 °C | jagoda | 0,3 | 6 | 60 |
   | Martwa strefa | 37 °C | patyk | 0,7 | 12 | 30 |
   | | | jagoda | 0,5 | 8 | 40 |
   | | | mech | 0,4 | 6 | 60 |
   | | | włókno | 0,4 | 6 | 60 |

   Las i Pustkowie niczego nie wyciszają, a Martwa strefa wycisza to, co dziś mapa o tej nazwie. Wejście na kafelek trwa 5 minut w każdej krainie; to jedna liczba świata podróży.
3. Test sprawdza każdą mapę należącą do krainy: temperatura mieści się w granicach, każda szansa, liczba sztuk i czas odnawiania, które mapa podaje, też, mapa nie ma zasobu spoza wzoru krainy, a wycisza dokładnie te same umiejętności. Do Martwej strefy należą mapy o rodzaju miejsca `deadZone`, do Lasu mapy regionu Las, do Pustkowia pozostałe mapy regionu Pustkowie, a mapy Zbocza do żadnej. Zasób o szansie 0 liczy się jak niepodany, a brak czasu odnawiania (Las — wyręb I i II) nie jest liczbą poza granicami. Mapa dodana później podlega temu sama.
4. Świat podróży powstaje z ziarna, kafelek po kafelku, bez wymiarów. To samo ziarno daje na danym miejscu ten sam kafelek niezależnie od kolejności odkrywania. Losowania świata nie ruszają żadnego losowania na mapach.
5. Świat dzieli się na płaty krain szerokie na około 8 kafelków; ta szerokość to jedna liczba w danych. Dwa stykające się kafelki różnych płatów należą zawsze do różnych krain, co sprawdza test na wielu ziarnach. Obóz leży w środku płatu Lasu, a w promieniu 3 kroków od niego jest zawsze Las. Kształt płatów, lekko nieregularny, i to, która z dwóch pozostałych krain leży po danej stronie, zależą od ziarna.
6. Każda liczba kafelka losuje się osobno, równomiernie z połowy granic krainy, która z odległością od obozu przesuwa się równo od łatwiejszej połowy (odległość 0) do trudniejszej (odległość 40 i dalej); 40 to jedna liczba w danych. Żadna liczba nigdy nie wychodzi poza granice. Temperatura, sztuki i minuty są po wylosowaniu zaokrąglone do najbliższej liczby całkowitej. Potem dla każdego zasobu jedno losowanie z jego szansą mówi, czy na kafelku leży.
7. Kafelek obozu leży w Lesie, jest odkryty od początku i nie ma na nim żadnego zasobu.
8. Kafelek podróży odnawia zasoby tak jak kafelek mapy (D-67): jedna sztuka w każdej minucie podróży, która jest wielokrotnością czasu odnawiania tego zasobu na tym kafelku, najwyżej do liczby sztuk, z którą powstał. W podróży odnawia się każdy zasób.
9. Odległość dwóch kafelków to najmniejsza liczba kroków między nimi. Każdy kafelek ma sześciu sąsiadów.
10. Szukanie drogi w świecie podróży prowadzi najkrótszą drogą, także przez kafelki nieodkryte, do obozu albo do najbliższego odkrytego kafelka, na którym leży co najmniej jedna sztuka danego zasobu, i podaje kafelek, minuty drogi oraz pierwszy krok. Gdy cel leży na kafelku postaci, droga trwa 0 minut, a pierwszym krokiem jest ten kafelek, jak dziś na mapie. Gdy celu nie ma, nie ma też wyniku. Remis, także przy pierwszym kroku, rozstrzygają współrzędne (najpierw wiersz, potem kolumna), niezależnie od kolejności odkrywania.
11. Zapisana postać świata zawiera ziarno, listę odkrytych kafelków i stan tylko tych, z których czegoś ubyło i jeszcze się nie odnowiło. Reszta odtwarza się z ziarna. Świat zapisany i odczytany jest taki sam jak przed zapisem i tak samo się dalej odnawia. Wersji zapisu gry zadanie nie podnosi, a dokumentu zapisu gry nie zmienia.
12. Test mierzy rozmiar tej postaci dla podróży 1800 minut i oblewa powyżej 16 KB (16 384 bajty tekstu JSON). Liczy się największy rozmiar po którymkolwiek postoju, na kilku stałych ziarnach, w dwóch najgorszych przypadkach. W obu krok trwa 1 minutę, eksploracja 7 minut i odkrywa też sześciu sąsiadów, a postoje dzielą trzy kroki, tak że prawie każdy odkryty kafelek jest nowy. W pierwszym postać tylko odkrywa, w drugim na każdym postoju zbiera po minucie cały zapas każdego zasobu, który tam leży, najwyżej czterech. Opis prośby o scalenie podaje oba rozmiary i rozmiar typowego przypadku: krok 5, eksploracja 20 bez sąsiadów, jedno zbieranie jednej sztuki 10 minut.

### Acceptance criteria

- Mapy gry działają dokładnie jak dziś, a pliki, które ładuje przejście mapy, zostają bez zmian. Gdy któryś jednak się zmienia, prośba o scalenie niesie dowód z sekcji „A rebuild of the simulation” skilla `.claude/skills/loop2-balance/SKILL.md`.

### Questions to settle

- Jak duże są krainy i jak często się zmieniają?
  - Answer: Płat krainy ma około 8 kafelków szerokości, sąsiednie są zawsze różne, a obóz leży w środku Lasu.
  - Not chosen:
    - 12 kafelków — krainy odczuwa się jako większe, ale wszystkie trzy widzi 66% podróży zawracających na 26. kafelku zamiast 85%
    - 8 kafelków i kraina losowana bez zakazu powtórki — wszystkie trzy widzi około 60% podróży na 24. kafelku
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „jeśli chodzi o rozmiar krain to na początek przyjmę Twoją rekomendację, bo nie mam preferencji”; rekomendację 1 a przyjął doradca dnia, 2026-12-30
- Jakie są granice liczb krain?
  - Answer: Dokładnie rozpiętość dzisiejszych map tych krain, jak w punkcie 2 *To do*.
  - Not chosen:
    - granice szersze niż mapy, ustalone teraz — kafelki bardziej różne, ale liczby bez oparcia w grze
  - Source: doradca dnia za Mariusza, 2026-12-30: „2 a”
- Co z mapami, które nie podają jakiejś liczby, np. nie odnawiają zasobów?
  - Answer: Test sprawdza tylko liczby, które mapa podaje, a w podróży zasoby zawsze się odnawiają.
  - Not chosen:
    - „nie odnawia się” jako trudniejszy koniec granicy w Lesie — daleko od obozu pola wyczerpują się na stałe
  - Source: doradca dnia za Mariusza, 2026-12-30: „3 a”
- Które liczby rosną z odległością i jak szybko, i czy mogą przekroczyć granice?
  - Answer: Wszystkie liczby z granic, razem i równo, od łatwiejszej połowy przy obozie do trudniejszej od 40. kafelka. Granic nie przekraczają nigdy, co wynika z definicji: „A tile of a journey draws its numbers within the bounds of its land”.
  - Not chosen:
    - pełna trudność od 25. kafelka — typowa podróż do niej dochodzi, a trudność miała rosnąć „delikatnie”
  - Source: doradca dnia za Mariusza, 2026-12-30: „4 a”; the project definition, „Whose are the lands of a journey?”
- Czy odległość liczy się w linii prostej, czy w krokach drogi, i którędy prowadzi droga?
  - Answer: W świecie bez przeszkód to jedno i to samo: najmniejsza liczba kroków. Droga prowadzi też przez kafelki nieodkryte, jak dziś na mapie.
  - Not chosen:
    - droga tylko przez odkryte kafelki — powrót dokładnie tą samą trasą, ale dłuższy przy krążeniu, a „Idź” działa inaczej niż na mapie
  - Source: doradca dnia za Mariusza, 2026-12-30: „5 a”
- Co leży na kafelku obozu?
  - Answer: Nic do zebrania; jest odkryty od początku i leży w Lesie.
  - Not chosen:
    - zwykły kafelek Lasu — miejsce, które ma kończyć podróż, byłoby też miejscem zbierania
  - Source: doradca dnia za Mariusza, 2026-12-30: „6 a”
- Co z odkrytego świata trafia do zapisu?
  - Answer: Ziarno, lista odkrytych kafelków i stan tych, z których coś ubyło i się nie odnowiło; najwyżej 16 KB na najdłuższą podróż. Doradca przyjął próg 24 KB, gdy model pokazywał 19 KB; model nie usuwał kafelków odnowionych, a poprawiony pokazuje 11 KB, stąd niższy próg.
  - Not chosen:
    - całe kafelki, jak dziś na mapie — najgorszy przypadek zajmuje 97–136 KB, więc serwer odrzuca zapis
  - Source: doradca dnia za Mariusza, 2026-12-30: „7 a”

## Context

- Mariusz, 2026-12-30: „a” na propozycję, żeby samą tę część projektu 7 zrobić wcześniej, obok projektu 6. Reszta projektu 7 czeka na koniec projektu 6 i rewizję definicji, która może kazać ten kod poprawić.
- Wdrożenie po scaleniu pierwszej mapy kucharza. Jej mapa „Las — rozstaje” (−5 °C; jagoda 0,7, 8, 40; patyk 0,5, 8, 40; mech 0,4, 6, 60) mieści się w granicach Lasu.
- Dokument przyjął z góry doradca dnia, 2026-12-30, w granicach odpowiedzi 1–7. To nie jest przyjęcie Mariusza; on sam przyjął tylko rekomendację wielkości krain. Pozostałych odpowiedzi nie potwierdził.
- Pomiary do pytań to jednorazowy model poza grą (`.runs/swiat/lands2.mjs` na 2000 światów i `.runs/swiat/size2.mjs`, w katalogu repozytorium, którego git nie śledzi). Nie są wzorem kodu.
- Tempo podróży w modelu jest założone, nie zmierzone w grze: 35 minut na kafelek (eksploracja 20, zbieranie 10, krok 5). Podróż 600–1800 minut w obie strony zawraca wtedy 9–26 kafelków od obozu.
- Wynik modelu dla 1800 minut: typowo 0,4 KB, samo odkrywanie 11,2 KB, odkrywanie z wyzbieraniem całych zapasów 9,9 KB. Pełny zapis gry z testów (`tests/sim/carried-document-41.mjs`) ma 30 KB, więc razem najwyżej 41 z 64 KB, a przy pełnym progu 46.
- W modelu z Lasu wychodzi się po około 5 kafelkach, a w jednej krainie postać spędza średnio około 6. Gdy środki płatów były przesunięte za mocno (0,6 szerokości), płaty tej samej krainy się stykały; przy 0,4 i mniej nie zdarzyło się to w żadnym ze 100 światów.
- Założenia agenta, wynik sprawdzenia luk, niepotwierdzone przez Mariusza: 3 kroki Lasu wokół obozu (5), zaokrąglanie (6), remis po współrzędnych (10), próg 16 KB i dwa najgorsze przypadki (12).
- Lista decyzji zostawionych wykonawcy, z krytyką i werdyktami: `.runs/ of the main checkout: decisions-list\the task's note`.
- Dzisiejszy kod: `src/browser/sim/layout.ts` (losowanie mapy), `src/browser/sim/hex.ts` (sąsiedzi i droga po liście kafelków), `src/browser/sim/world.ts` (odnawianie), `src/browser/sim/walk-targets.ts` (cele), `src/browser/sim/random.ts` (osobne losowanie na rodzaj), `src/browser/sim/data/map-defs.ts` i `src/browser/sim/data/maps.ts` (mapy).
- Kod, którego gra nie woła: żadna kontrola repozytorium go nie zgłasza, a wołają go testy. Test `content-identifiers` zakazuje nazw map i zasobów poza `src/browser/sim/data/`, więc nazwy krain i zasobów stoją tylko tam. Nowe pliki dostają wiersz w `guidelines/coding-content-data.md` albo `guidelines/coding-simulation-module.md`.
- Zmiana pliku, który ładuje przejście mapy, unieważnia zapisane wyniki pomiaru map (D-981); dlatego szukanie drogi podróży stoi obok dzisiejszego.
- Sprawy dla projektu 7, których to zadanie nie rozwiązuje:
  - Martwa strefa ma wszędzie te same liczby, więc bez zwierząt nie robi się trudniejsza z odległością.
  - Podróż dłuższa niż 1800 minut nie ma gwarancji, że zmieści się w zapisie; 3600 minut w najgorszym przypadku to w modelu 24 KB, czyli z dzisiejszym pełnym zapisem 54 z 64 KB.
  - Zmiana liczb krain albo sposobu losowania w trakcie podróży zmienia świat już zapisany, więc wymaga podniesienia wersji zapisu gry.
  - Zapis zwierząt, a także ognisk i samej postaci w podróży, dojdzie do zmierzonego rozmiaru.
  - Trzy pytania otwarte definicji mają tu odpowiedź tylko w części dotyczącej świata: zapis, wielkość krain bez zwierząt oraz odległość bez jej nazwy na ekranie. Rewizja definicji ma je odczytać stąd.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Nowe decyzje dostają numery od D-1160 do D-1179.

Z fundamentu:

- D-22: „Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw”. Bez zmiany; świat podróży losuje z własnego ziarna.
- D-24: „Which tile gets what is drawn by the map run from its seed, within the bounds the map sets.” Bez zmiany; świat podróży nie jest mapą gry.
- D-25: „Exploring reveals the tile the character stands on, cannot be repeated on a revealed tile and brings no item, and gathering takes only from a revealed tile, as much as lies on it.” Bez zmiany.
- D-26: „A program points at a thing of the world only as the nearest known one of its kind, counted in game minutes of walking”. Bez zmiany.
- D-67: „gains one piece of it in each game minute of the map run that is a whole multiple of the resource's time to renew one piece”. Bez zmiany; punkt 8 robi to samo dla minut podróży.
- D-58: „A map of 20 °C or warmer does not cool the body at all.” Bez zmiany.
- D-104: „the server stores at most 64 KiB of each player's saved game state”. Bez zmiany.
- D-120: „On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches”. Bez zmiany; kraina na razie tylko podaje listę.
- D-18: „The game's content — game maps, items, creatures, character skills and their numbers — stands in data files.” Bez zmiany; krainy stoją w danych.
- D-206: „The version rises with every change of the shape”. Bez zmiany; kształt zapisu gry się nie zmienia.
- D-325: „The tab „Krainy” shows each region of the game's data in the order of the data”. Bez zmiany; kraina podróży to coś innego niż region.
- D-464: „a resource the rung is not to give takes the density 0, so that no map run places it”. Bez zmiany; stąd zasada o szansie 0 w punkcie 3.
- D-1029: „maps of one region have close temperatures”. Bez zmiany.
- Niezmiennik `simulation-randomness`: „No file of the simulation draws a random number from any source other than a generator seeded from the map run's state or from the camp seed the game state keeps for a character.” Zmiana: dochodzi ziarno świata podróży.

Z definicji projektu 7, „Projected foundation changes” (przyjęta 2026-12-30):

- „What world does a journey go through?”: „The world of a journey is made of hexagonal tiles as a game map is, has no bounds and comes into being as the character goes, by rules the player can foresee and with chances of what lies there that change on the way. Every start of a journey draws a new world, a „Restart” included.” Prawdziwe po tym zadaniu: pierwsze zdanie, jako opis samego świata. Drugie zdanie zapisze projekt 7.
- „Whose are the lands of a journey?”: „A land is a pattern in the game's data: the bounds of the ambient temperature, of the chance, the stock and the time of renewal of each resource and of the attacks of its creatures, together with the skills it suppresses. A tile of a journey draws its numbers within the bounds of its land, and the numbers of each game map of a land keep within them, so a change of the land holds for the maps and the journeys alike. The lands of a journey are Las, in which it starts, Pustkowie and Martwa strefa, and they alternate on the way.” Prawdziwe po tym zadaniu: całość bez „and of the attacks of its creatures”.
- „What grows harder with the distance from the camp?”: „The farther from the camp, the nearer to the hard end of the bounds of its land the numbers of a tile are drawn, while the rules of the land stay the same.” Prawdziwe po tym zadaniu: całość.
- Słownik, `journey`: „A journey is one going out of one character from the camp into a world without bounds, drawn anew for it, from its start until the player closes it with „Restart” or „Zakończ”, going, paused or ended by the return to the camp or by the character's death.” Zapisuje je to zadanie, bo używają go powyższe decyzje; termin mówi, co słowo znaczy, a nie że podróż jest już w grze.

## Settlements to record

Candidates: 10 shown, 10 accepted — 2026-12-30

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Dwa płaty obok siebie to zawsze różne krainy, a obóz leży w środku płatu Lasu. | decision | pytanie „Jak duże są krainy…” z *Not chosen* | losowałby krainę płatu bez zakazu powtórki |
| 2 | Płat krainy ma około 8 kafelków szerokości. | data or code: dane krain | pytanie „Jak duże są krainy…” z *Not chosen* | wybrałby własną wielkość |
| 3 | Granice liczb krainy to rozpiętość liczb jej dzisiejszych map. | data or code: dane krain | pytanie „Jakie są granice…” z *Not chosen* | poszerzyłby granice, żeby kafelki bardziej się różniły |
| 4 | Mapa krainy ma się mieścić w granicach tylko tym, co podaje; brak odnawiania na mapie jest dozwolony, a w podróży zasoby zawsze się odnawiają. | decision | pytanie „Co z mapami, które nie podają…” z *Not chosen* | uznałby wyręb za błąd danych albo wyłączył odnawianie w podróży |
| 5 | Liczby kafelka losują się z połowy granic, która przesuwa się z odległością, z pełną trudnością od 40. kafelka, i nigdy nie wychodzą poza granice. | decision | pytanie „Które liczby rosną…” z *Not chosen* | dałby liczbom rosnąć bez końca albo ustaliłby inne tempo |
| 6 | Odległość to najmniejsza liczba kroków, a droga w podróży prowadzi też przez kafelki nieodkryte. | decision | pytanie „Czy odległość liczy się…” z *Not chosen* | prowadziłby drogę tylko przez odkryte kafelki |
| 7 | Na kafelku obozu nie ma niczego do zebrania. | decision | pytanie „Co leży na kafelku obozu?” z *Not chosen* | wylosowałby na nim zasoby jak w Lesie |
| 8 | Zapis świata podróży trzyma ziarno, odkryte kafelki i stan tylko tych, z których coś ubyło; reszta odtwarza się z ziarna. | decision | pytanie „Co z odkrytego świata…” z *Not chosen* | zapisałby całe kafelki, jak na mapie |
| 9 | To samo ziarno daje w danym miejscu ten sam kafelek niezależnie od kolejności odkrywania. | invariant | punkt 4 *To do*; wynika z odpowiedzi na pytanie „Co z odkrytego świata…” | losowałby kafelki po kolei odkrywania, więc świata nie dałoby się odtworzyć |
| 10 | Kraina to wzór w danych gry, z którego powstają kafelki podróży, a nie region map na ekranie Mapy, choć zakładka nazywa się tam „Krainy”. | glossary term | the project definition, „Touched parts and decisions”: „kraina podróży to coś innego niż region” | użyłby jednego słowa na region i na krainę |

## Out of scope

- Zwierzęta i ich napady: czekają na walkę z zapowiedzią (zadanie o walce z zapowiedzią).
- Czynności i warunki programu, przebieg podróży, łup, wprawa, śmierć, rekordy, ekran, ikony i obrazki krain.
- Zmiana liczb i zachowania dzisiejszych map.
- Zmiana definicji projektu 7.
