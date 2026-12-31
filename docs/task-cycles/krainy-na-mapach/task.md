---
title: "loop2: każda mapa mówi, w jakiej jest krainie"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["the author's project note", "the plan of project 7", "the definition of project 7"]
---

# loop2: każda mapa mówi, w jakiej jest krainie

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — krainy-na-mapach
Defect introduced by: none

## Description

### Need

- W programie dojdzie warunek „Jestem w: [kraina]”, więc gracz musi wiedzieć, w jakiej krainie leży każda mapa, i widzieć ją pod tym samym słowem.
- Dziś mapy „Martwa strefa”, „Martwa strefa II” i „Martwa strefa III” stoją na ekranie Mapy w regionie Pustkowie, a ich strona mówi „Pustkowie”, chociaż w danych gry należą do krainy Martwa strefa.

### To do

1. Martwa strefa jest w grze osobnym regionem map, czwartym po Lesie, Zboczu i Pustkowiu. Mapy „Martwa strefa”, „Martwa strefa II” i „Martwa strefa III” stoją na własnym pasie pod Pustkowiem w zakładce „Krainy” i we własnej grupie w „Postępie”, z własnym licznikiem, a ich strona mówi „Martwa strefa”. Kolejność map w danych, warunki ich otwarcia, ich liczby i kraina, do której należą, zostają bez zmian.
2. Pas i góra strony tych trzech map mają własny obraz, 672 × 100 px, narysowany dla gry na wzór krajobrazu Martwej strefy ze sceny: spękana popielata ziemia i zwęglone, martwe pnie, bez śniegu. Obraz powtarza się w bok bez widocznego szwu, a nazwy map, warunki pod kłódkami i napisy na górze strony dają się na nim przeczytać w obu układach.
   - Rysunek powstaje jako pierwszy krok wdrożenia, w dwóch wersjach. Obie wykonawca wkleja w prawdziwy ekran Mapy i prawdziwą stronę mapy, w układzie komputera i telefonu, i od razu wysyła ścieżki tych obrazów sesji doradcy dnia, „Pętla /doradca-dnia”, ze wskazaniem wersji, którą poleca.
   - Wykonawca nie czeka na odpowiedź i pracuje dalej na wersji polecanej. Gdy Mariusz odpowie przed scaleniem, do gry wchodzi wersja, którą wybrał; gdy nie, wchodzi polecana, a podmiana jest później osobną drobną poprawką.
3. Nazwa krainy, którą pokazuje mapa, zgadza się dla każdej mapy krainy podróży, stopni II, III i IV włącznie, z krainą, do której mapa należy w danych gry. Pilnuje tego test, który czerwienieje także dla mapy dodanej później z niezgodną nazwą.
4. Mapy Zbocza mówią dalej „Zbocze”, na pasie i na stronie mapy, bez dopisku o podróży.
5. Opis PR pokazuje zrzuty z działającej gry z nowym obrazem: pas „Martwa strefa” na ekranie Mapy i górę strony mapy „Martwa strefa”, każde w układzie komputera i telefonu. Na pasie jest co najmniej jedna mapa otwarta i jedna pod kłódką, żeby było widać i nazwę, i warunek.

### Questions to settle

- 1. Gdzie na ekranie Mapy stoją mapy Martwej strefy?
  - Answer: Na własnym pasie „Martwa strefa” pod Pustkowiem, z własnym narysowanym tłem, a ich strona mówi „Martwa strefa”. Przyjęty koszt: ekran Mapy jest dłuższy o jeden pas, a nowy gracz widzi nazwę „Martwa strefa”, zanim tam dojdzie.
  - Not chosen:
    - Mapy zostają na pasie i w grupie „Pustkowie”, a pod nazwą mapy przy kółku stoi „kraina: Martwa strefa” i tak samo mówi strona mapy — nagłówek pasa mówi co innego niż dopisek, a na telefonie dopisek łamie się na dwie linie
  - Source: Mariusz, 2026-12-31, na pytanie z makietami `krainy-1a.png` i `krainy-1b.png`: „a”
- 2. Co mówią o krainie mapy Zbocza, którego w podróży nie ma?
  - Answer: Mapy Zbocza dalej mówią „Zbocze”, a „Jestem w” ma tylko trzy krainy podróży i opis warunku mówi to wprost. Przyjęty koszt: nie da się napisać reguły tylko dla Zbocza. Opis warunku pisze zadanie 7 planu, które go dodaje.
  - Not chosen:
    - „Jestem w” dostaje też Zbocze, spełnione tylko na mapach — gracz może czekać w podróży na krainę, której tam nie ma, a słowo trafia do programów graczy
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „2 a”
- 3. Czy scalenie czeka, aż Mariusz obejrzy nowy obraz pasa?
  - Answer: Nie czeka, ale dwie wersje rysunku powstają na początku wdrożenia i trafiają do Mariusza przez doradcę dnia; jego wybór wchodzi, jeśli przyjdzie przed scaleniem, a inaczej wchodzi wersja polecana przez wykonawcę. Przyjęty koszt: gracze mogą zobaczyć obraz, który Mariuszowi się nie spodoba.
  - Not chosen:
    - Scalenie czeka, aż Mariusz obejrzy albo wybierze rysunek — zadanie blokuje zadania 7, 11 i 13 planu do jego odpowiedzi
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „scalenie nie czeka, ale rysunek powstaje jako pierwszy krok wdrożenia”

## Context

- Mariusz, 2026-12-31: „a, tylko trzeba by było sensownie nazywać biomy na mapach”.
- Definicja projektu, „In scope”, punkt 27: Każda mapa krainy podróży mówi graczowi wprost, w jakiej jest krainie, tym samym słowem co warunek „Jestem w”. Mariusz, 2026-12-31: „a, tylko trzeba by było sensownie nazywać biomy na mapach”. Dziś mapa „Martwa strefa” stoi na ekranie Mapy w regionie Pustkowie, a Zbocze nie jest krainą podróży; co mówią jego mapy, rozstrzyga zadanie.
- Krainę mapy liczy `landOfMap` w `src/browser/sim/data/lands.ts`: w Pustkowiu jest 6 map („Pustkowie”, II, III, „legowisko”, „legowisko” II i „głusza”), w Martwej strefie 3, a mapy Zbocza nie mają żadnej (`c3deba0cf`).
- Bez tego zadania gracz ustawi „Jestem w: Pustkowie”, a na mapie Martwej strefy reguła nie zadziała.
- Dla map Lasu i Pustkowia nazwa krainy i nazwa regionu, którą strona mapy już pokazuje, są tym samym słowem.
- Dane krain (`LANDS`) nie mają polskich nazw, tylko identyfikatory; słowa krain podróży podaje D-1161: Las, Pustkowie i Martwa strefa.
- Regiony i ich obrazy stoją w `REGIONS` i `REGION_PICTURES` w `src/browser/sim/data/map-defs.ts`, region mapy w jej wierszu danych, a pasy rysuje `src/browser/view/region-strips.tsx`.
- Region jest osobną listą od krain, a kraina Pustkowie bierze mapy po regionie, więc zmiana regionu Martwej strefy nie zmienia krainy żadnej mapy.
- Stopnie II i III biorą region z mapy, która je otwiera, więc region zmienia się w jednym wierszu danych, `deadZone`.
- Własne rysunki krajobrazu Martwej strefy, wzór dla obrazu pasa, to `assets/sprites/dead-zone-*.png`; cała scena stoi w `assets/sprites/dead-zone-scene.png`. Kroki rysowania i sprawdzania daje skill `loop2-scene-art`, a zrzutów do opisu PR `loop2-play`, sekcja „Show a screenshot to the human”.
- Gra rysuje obraz regionu w dwukrotnym powiększeniu, powtórzony w bok i przyciemniony; pas, na którym wszystkie mapy są jeszcze zamknięte, jest ciemniejszy (D-149).
- Tego, czy napis na obrazie da się przeczytać, nie sprawdza żaden test (D-272), więc ocenia to autor zmiany na zrzutach.
- Trzy regiony wymieniają też: punkt 2 w `README.md` zaczynający się od „The graphics in `assets/sprites/`” oraz test w `tests/view/icons.test.mjs` „each region of the data has its picture file in assets/sprites”, który żąda, żeby każdy obraz regionu pochodził z paczki Pixel Crawler.
- Zadanie nie zmienia tego, jak gra się gra, więc nie wymaga pomiaru map.
- Makiety z prawdziwego ekranu gry: pliki `krainy-1a.png` i `krainy-1b.png` w prywatnych notatkach autora; wybrana jest `krainy-1a.png`, a obraz pasa na niej to przebarwione Pustkowie, a nie projekt rysunku.
- Pliki przewidywane: `src/browser/sim/data/map-defs.ts`, `src/browser/sim/data/maps.ts`, nowy obraz w `assets/sprites/`, `README.md`, `foundations/decisions.md` oraz testy, które wymieniają regiony albo liczą ich mapy: `tests/sim/data.test.mjs`, `tests/sim/land-bounds.test.mjs`, `tests/view/icons.test.mjs`, `tests/view/region-strips.test.mjs`, `tests/view/strip-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/map-page.test.mjs`, `tests/view/region-strip-layer.test.mjs` (liczy trzy pasy) i `tests/view/camp-picture.test.mjs` (cytuje D-271). Do sprawdzenia: `tests/view/maps-scroll.test.mjs`, `tests/view/maps-who.test.mjs` i `tests/view/tutorial-maps-catalogue.test.mjs`. Zadanie z tuszami (`tusze_i_mieso_loop2.md`) nie dotyka regionów map; wspólne z nim są dziennik decyzji, a możliwe, że też `README.md` i `tests/view/icons.test.mjs`, bo dodaje nowe obrazki.
- Numery nowych decyzji tego projektu to D-1380 do D-1399; to zadanie, gdyby potrzebowało nowej, bierze od D-1390, bo niższe bierze zadanie 1 planu.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- Z definicji projektu, wpis „By what does a program steer a journey?”: „Every game map of a land of the journeys names that land to the player by the word this condition uses.” To zadanie czyni prawdziwym tylko to zdanie; cały wpis zapisuje zadanie 7 planu.
- D-325: „The tab „Krainy” shows each region of the game's data in the order of the data, with its name as a section heading, a counter of its solved maps over all its maps in the game's data, those not yet opened included”.
- D-327: „and under it the name of the region.”
- D-271: „The picture of each region on the screen Mapy and at the top of the page of a map, the clearing of Siedziba with its chest, one still picture whatever it holds, and the picture behind the login card stay as they are, composed of the pictures of Pixel Crawler,”. Zmiana, wybrana w pytaniu 1: obraz regionu Martwa strefa jest własnym rysunkiem gry; obrazy trzech pozostałych regionów zostają. Zmiana, wybrana w pytaniu 3: scalenie nie czeka, aż Mariusz wybierze ten rysunek, a wybrany przez niego później wchodzi w miejsce poprzedniego. Zmienia się cały wpis, razem z przykładami, uzasadnieniem i odrzuconymi wariantami, które mówią, że każdy obraz regionu jest z paczki, albo nazywają Martwą strefę „a map of Pustkowie at 37 °C”. Zmieniane zdanie cytują dosłownie testy `tests/view/icons.test.mjs` i `tests/view/camp-picture.test.mjs`.
- D-272: „Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens”.
- D-415: „The landscapes of the other eleven kinds of place (D-314) the maker draws from the accepted description of what each of them shows, and the merge does not wait for the human, who may have any of them changed afterwards.”
- D-24: „The region a map belongs to stands in the map's data, and the catalog of the screen Mapy groups the maps by it (D-325).”
- D-466: „The catalog of the screen Mapy, within the groups each of its views makes”, pokazuje mapy „in the order of the game maps' data”.
- D-1161: „so a change of the land holds for the maps and the journeys alike.”

## Settlements to record

Candidates: 3 shown, 3 accepted — 2026-12-31

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Martwa strefa jest osobnym regionem map, czwartym, po Pustkowiu. | data or code: `REGIONS` i wiersz `deadZone` w `src/browser/sim/data/` | pytanie 1 | czy mapy Martwej strefy zostają w regionie Pustkowie z dopiskiem |
| 2 | Obraz regionu Martwa strefa jest własnym rysunkiem gry, na wzór jej krajobrazu ze sceny, a nie składanką z paczki Pixel Crawler. | sentence of D-271 | pytanie 1 | złożenie obrazu z paczki albo przebarwienie obrazu Pustkowia |
| 3 | Scalenie nie czeka, aż Mariusz wybierze rysunek regionu Martwa strefa; jego wybór wchodzi, gdy przyjdzie. | sentence of D-271 | pytanie 3 | wstrzymanie scalenia do wyboru Mariusza, bo D-271 każe czekać z zastąpieniem obrazu z paczki |

## Out of scope

- Sam warunek „Jestem w” i wysyłanie w podróż — zadania 7 i 4 planu.
