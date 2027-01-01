---
title: "loop2: krajobrazy krain — w podróży obraz łagodnie przechodzi z krainy w krainę"
status: draft
created: 2026-12-31
updated: 2027-01-01
tags: [zadanie]
related: links to the author's private notes
---

# loop2: krajobrazy krain — w podróży obraz łagodnie przechodzi z krainy w krainę

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — krajobrazy-krain
Defect introduced by: none

## Description

### Need

- Po zadaniu pierwsza-podroz scena bierze tło z pierwszej mapy krainy, a na granicy krain obraz przeskakuje.
- Gracz ma od razu widzieć, w jakiej krainie jest postać, a przejście granicy ma wyglądać jak część drogi. Podróż ma być czymś, co się ogląda.

### To do

1. **Widok każdej krainy.** Dane gry dają każdej krainie podróży jeden widok, jedną porę dnia i jedną pogodę, stałe przez całą podróż. Są takie jak na pierwszej mapie tej krainy:
   - Las: układ mapy „Las”, południe, bezchmurnie;
   - Pustkowie: układ mapy „Pustkowie”, południe, pochmurno;
   - Martwa strefa: układ mapy „Martwa strefa”, południe, upał.
2. **Łagodne przejście na granicy.** Gdy postać wchodzi na kafelek innej krainy, jeden obraz przenika w drugi przez 1,5 s. Przejście zaczyna się, gdy postać według stanu gry stoi już na nowym kafelku, a nie na początku kroku.
   - Przejście trwa tyle samo w tempie 1× i 2×.
   - Zmieniają się tło, światło i pogoda. Postać, ognisko, rekwizyty, zwierzęta i napisy są cały czas wyraźne, a światło na nich zmienia się razem z tłem.
   - Przejście kończy się przed następnym kafelkiem, bo krok trwa co najmniej 2,5 s. Gdyby po scaleniu zadań 1–4 krok mógł być krótszy niż 1,5 s, obraz idzie dalej od tego, co widać, bez skoku.
3. **Przejście, gdy gra staje.**
   - Przy odkryciu i przy śmierci przejście kończy się podczas postoju, razem z efektem tej chwili. Gdy gracz kliknie „Wznów” wcześniej, efekt odkrycia się urywa, a przejście idzie dalej do końca, bez skoku.
   - Tabliczki odkrycia wychodzą od razu z miejsc nowej krainy.
   - „Pauza” zatrzymuje przejście w pół drogi, a po „Wznów” idzie ono dalej od tego, co widać.
4. **Od razu, bez przejścia**, scena pokazuje krainę, w której stoi postać: na początku podróży, po „Restart”, po wczytaniu gry, po powrocie na ekran podróży, do karty przeglądarki albo do sceny przewiniętej poza okno i przy systemowym ustawieniu ograniczenia ruchu.
5. **Obrazki krain.** Obrazki wszystkich trzech krain ładują się na początku podróży, więc na granicy nic się nie doczytuje. Scena rusza, gdy ma komplet, a gdy któryś obrazek nie wczyta się także za drugim razem, stoi nieruchomy obrazek ze zdaniem, tak jak dziś przy mapie. Gdy scena nie może się narysować albo jej obrazki jeszcze się ładują, w jej miejscu stoi nieruchomy obrazek krainy, w której jest postać, i na granicy zmienia się od razu.
6. **Skill `loop2-play`**, w opisie podróży, mówi, jak obejrzeć przejście na granicy krain.

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740, przejście widać na granicy Lasu z Pustkowiem, Lasu z Martwą strefą i Pustkowia z Martwą strefą, w obie strony. Agent ogląda je klatka po klatce: obraz nigdzie nie skacze, nie robi się pusty i nie błyska.
- Podróż przechodzi w tempie 2× przez kilka granic i pozostaje płynna, a scena po przejściu nie rysuje klatek, gdy nic się nie rusza.
- Scena przejścia mapy wygląda i działa jak przed zmianą.

### Questions to settle

- 1. Jaki widok, porę dnia i pogodę ma każda kraina w podróży?
  - Answer: Takie jak na pierwszej mapie tej krainy: Las w bezchmurne południe, Pustkowie w pochmurne południe, Martwa strefa w upalne południe. Przyjęty koszt: gracz zna te widoki z map, a pora dnia jest wszędzie ta sama.
  - Not chosen:
    - te same widoki, każdy o innej porze (Las rankiem w prószącym śniegu, Pustkowie o zmierzchu, Martwa strefa o zachodzie słońca) — po jednym kroku ranek zmienia się w zmierzch, a Pustkowie jest ciemne przez wiele minut
    - głębszy las rankiem, Pustkowie po południu w pyle, Martwa strefa o zmierzchu — pora też skacze, a zieleń Lasu na rysunku podróży słabiej pasuje do brązowych pni
  - Source: Mariusz, 2026-12-31, przez doradcę dnia: „1. na razie tak samo jak na mapach”.
- 2. Jak obraz przechodzi na granicy krain?
  - Answer: Jeden obraz przenika w drugi przez 1,5 s. Przyjęty koszt: przez chwilę widać drzewa obu krain naraz.
  - Not chosen:
    - widok zasnuwa mgła i odsłania następny, 1,5 s — przez około pół sekundy tła prawie nie widać i wygląda to jak pogoda, której w grze nie ma
    - następna kraina nadchodzi z prawej, 2,5 s — najwięcej pracy i widoczny szew między dwoma niebami; Mariuszowi podoba się najbardziej, ale na później
  - Source: Mariusz, 2026-12-31, przez doradcę dnia: „2. na razie zrobiłbym to co jest łatwiejsze; wizualnie przemawia do mnie najbardziej chyba c, bo wygląda najbardziej ciągle, ale kiedyś to też by wypadało dopracować, żeby może kamera była bardziej wycentrowana na postaci, tylko to by zmieniło bardzo dużo animacji, więc na pewno nie teraz”.
- 3. Co dzieje się z przejściem, gdy na pierwszym kafelku nowej krainy gra staje przy odkryciu albo śmierci?
  - Answer: Kończy się podczas postoju, razem z efektem tej chwili. Przyjęty koszt: przez chwilę coś się rusza, choć czas stoi; dziś wolno tak tylko kamerze, która wraca z walki.
  - Not chosen:
    - obraz od razu nowy — przeskok wraca właśnie przy pierwszym wejściu do krainy
    - przejście czeka na „Wznów” — gra mówi o odkryciu w Pustkowiu, a obraz pokazuje Las
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „3 a”.
- 4. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: ten sam czas w obu tempach; zawrócenie bez skoku; „Pauza” w pół drogi; od razu właściwa kraina po wczytaniu, po powrocie na ekran i przy ograniczeniu ruchu; zmienia się tylko tło, światło i pogoda; obrazki trzech krain ładują się na początku; nieruchomy obrazek zmienia się od razu; złote światło po powrocie i nazwa krainy w nagłówku zostają z zadania pierwsza-podroz, a osobnego napisu przy wejściu do krainy nie ma.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „4 a–h tak”.

## Context

- Cel w planie: „Każda kraina ma w podróży własny krajobraz, porę dnia i pogodę, a na granicy krain obraz łagodnie przechodzi w następny.”
- Definicja projektu, „In scope”, punkt 34: „Każda kraina ma w podróży jeden krajobraz z własną porą dnia i pogodą, a na granicy obraz łagodnie przechodzi w następny. Mariusz, 2026-12-31: „na razie zróbmy a, a do b wrócimy”.”
- Wzory wyglądu leżą w folderze makiet w prywatnych notatkach autora:
  - `pytanie-14a.png`: ekran podróży wybrany przez Mariusza, z rzędem kolejnych chwil i dwiema granicami;
  - `krajobrazy-1.png`: zestawy do pytania 1, narysowane kodem sceny gry; wybrany jest zestaw a;
  - `krajobrazy-2.png` i `krajobrazy-2-ruch.gif`: przejścia do pytania 2, złożone z obrazów tej sceny; wybrane jest przejście a; w ruchu otwiera je przeglądarka.
- Krok na sąsiedni kafelek podróży trwa 5 minut gry (`JOURNEY.stepMinutes` w `src/browser/sim/data/lands.ts`), czyli 5 s w tempie 1× i 2,5 s w tempie 2×.
- Obóz leży w środku płatu Lasu, a do 3 kroków od niego jest zawsze Las (`JOURNEY.startRadius`), więc przejście nie zbiega się z powrotem do obozu i jego złotym światłem.
- Kod odczytany 2026-12-31 na `d12a995ba`:
  - `src/browser/view/scene-host.ts`: `follow` bierze krajobraz z identyfikatora mapy, a `open` otwiera scenę dla jednej mapy i zwalnia poprzednią;
  - `src/browser/view/stage.ts`: `openStage` dostaje jeden krajobraz i jedno światło na całe życie; rysują je `stage-landscape.ts`, `stage-light.ts`, `stage-weather.ts`, `stage-stars.ts` i `stage-finish.ts`;
  - `src/browser/view/map-landscape.ts`: `mapLandscape` i `mapLook`;
  - `src/browser/view/scene-pictures.ts`: zestaw obrazków wspólny i po jednym na rodzaj miejsca;
  - `src/browser/view/scene-readings.ts`, `scene-memory.ts` i `scene-timeline.ts`: pamięć i czas sceny; wzorem zmiany, która idzie dalej od tego, co widać, i staje w pauzie, jest pojawianie się rekwizytów (D-1012), a wzorem ruchu, który trwa na postoju, powrót kamery (`scene-closer-view.ts`);
  - `src/browser/view/run-entry.ts`: `stillPicture`;
  - `src/browser/sim/data/lands.ts` i `scene-landscape.ts`: dane krain i krajobrazów.
- Do sprawdzenia po scaleniu zadań 1–4 projektu:
  - zasady-z-kafelka i przebieg-podrozy: skąd scena bierze krainę kafelka postaci i jak nazywa się stan podróży;
  - pierwsza-podroz: gdzie stoi wybór tła z krainy i natychmiastowa zmiana na granicy, którą to zadanie zastępuje; czy scena podróży i scena przejścia mapy mają wspólnego gospodarza; które obrazki ładuje i kiedy; co rozpoznaje jako nową podróż i „Restart”; co zapisało o tle w D-314, D-620 i D-622, bo jego opis zostawia te decyzje bez zmiany;
  - zapis-podrozy: czy zapis nie trzyma niczego o obrazie; to zadanie niczego do zapisu nie dodaje i nie podnosi numeru wersji.
- Zadanie nie zmienia zasad gry ani mapy, więc nie ma pomiaru przed scaleniem.
- Zadanie nie idzie naraz z zadaniem, które dodaje mapę, bo dzielą dane krajobrazów, ani z innym, które zmienia `scene-host.ts` albo `stage.ts`.
- Przy pracy obowiązują skill `loop2-scene-art`, `guidelines/styleguide-browser-view.md` („The screen of a map run”), `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md` i `guidelines/testing.md`.
- Po tym zadaniu pierwszej mapy krainy szuka najwyżej jedno miejsce, przez `landOfMap`: dziś scena (`sceneMapOf` w `src/browser/view/map-landscape.ts`) i obrazek krainy (`regionOfLand` w `src/browser/view/journey-strip.tsx`) robią to dwiema różnymi zasadami; termin w tabeli „Znane powtórzenia” w `ramy_mechanik_loop2.md` (doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza).
- Nowe decyzje tego zadania biorą numery od D-1490 do D-1499.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Z definicji projektu, wpis przypisany przez plan, w całości zapisuje i czyni prawdziwym to zadanie, pod numerem D-1490:

- „What landscape does the scene show on a journey?”: „On a journey the scene shows the landscape of the land the character stands in, each land with one landscape, one time of day and one weather, and at a border the picture passes gently into the next.”

Obecne decyzje:

- D-314: „The game's data give each map its kind, and maps of one kind share its landscape in a layout of their own.” Bez zmiany dla map; tło podróży zapisuje D-1490.
- D-316: „it holds no state of the game”. Bez zmiany; scena pamięta tylko, jak daleko zaszło przejście.
- D-317: „a state of the whole scene, such as the light, the cold layer and the frost, are no effect: the first lasts as long as the action, and the second changes at the rate set for it”, „every change of its state shows its end at once” przy ograniczeniu ruchu i „The scene shows no flash of its whole area.” Bez zmiany; przejście krajobrazu jest takim stanem.
- D-322: „nothing but the effect, and a camera going back from a fight, moves while it plays”. Zmiana: wiersz 2 w *Settlements to record*.
- D-349: „It comes closer and goes back smoothly, in the same time of the clock at every pace.” Bez zmiany; przejście też nie zależy od tempa.
- D-415: „The maker of a change to the scene picks the colours of its light, its weather, its effects and its frost”. Bez zmiany.
- D-532: „The scene also draws from […] from where a thing it draws stands and how far its movement has gone, from whether its pictures have loaded”. Zmiana: wiersz 3.
- D-551: „in the place of the scene stands a still picture of the landscape of the map's kind of place”. Zmiana: wiersz 4.
- D-552: „Until the pictures the scene needs for the map have loaded, the still picture of the map's kind of place […] stands in the place of the scene”. Zmiana: wiersz 4.
- D-553: „The data of a map name its time of day and its weather by a word alone, and the game's data name no colour of the light or of the weather.” Bez zmiany; kraina też podaje same słowa.
- D-555: „Where time stands and nothing in the scene changes, and where the scene is out of sight, the scene draws no further frames.” Bez zmiany; przejście jest zmianą w scenie.
- D-620: „the game's data give each map one time of day and one weather, which stay the same through the map run”. Bez zmiany dla map; światło podróży zapisuje D-1490.
- D-622: „A layout belongs to one kind and to one map”. Zmiana: wiersz 5.
- D-1012: „where time stops at a discovery, a death or a solving of the map, the props stand at once as the game state says”. Bez zmiany; rekwizyty zmieniają się po swojemu także w trakcie przejścia.
- D-1161: „The lands of a journey are Las, in which it starts, Pustkowie and Martwa strefa, and they alternate on the way.” Bez zmiany.
- D-1163: „the camp lies in the middle of a patch of Las”. Bez zmiany.

## Settlements to record

Candidates: 5 shown, 5 accepted — 2026-12-31

Wiersze 1 i 5 niosą wybory Mariusza, a czas przejścia niezależny od tempa w wierszu 1 oraz wiersze 2–4 odpowiedzi doradcy dnia w imieniu Mariusza, niepotwierdzone przez niego.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Na granicy krain jeden obraz przenika w drugi przez 1,5 s, tyle samo w każdym tempie; zmieniają się tylko tło, światło i pogoda, a postać i rzeczy przy niej są cały czas wyraźne; po wczytaniu, po powrocie na ekran i przy ograniczeniu ruchu kraina stoi od razu. | sentence of D-1490 | pytania 2 i 4 | mgłę, przesuwanie obrazu albo przenikanie razem z postacią |
| 2 | Przejście na granicy krain kończy się podczas postoju przy odkryciu i śmierci, razem z efektem tej chwili, a „Pauza” zatrzymuje je w pół drogi. | sentence of D-322 | pytania 3 i 4 | obraz stojący w pół przejścia aż do „Wznów” |
| 3 | Scena pamięta poza stanem gry, z jakiej krainy obraz przechodzi i jak daleko zaszedł. | sentence of D-532 | „To do” 2 i 3 | zapis przejścia w stanie gry |
| 4 | W podróży nieruchomy obrazek pokazuje krainę, w której stoi postać, i na granicy zmienia się od razu, a scena ładuje na początku podróży obrazki wszystkich trzech krain. | sentence of D-551 i D-552 | pytanie 4 | doczytywanie obrazków na granicy |
| 5 | Kraina podróży bierze układ, porę dnia i pogodę pierwszej mapy swojej krainy. | sentence of D-622 | pytanie 1 | nowy układ dla każdej krainy, bo układ należy dziś do jednej mapy |

## Out of scope

- Pora dnia, która płynie razem z czasem podróży — możliwy późniejszy krok (definicja, „Out of scope”).
- Kraina, która nadchodzi z prawej, z postacią bliżej środka obrazu: docelowo podoba się Mariuszowi najbardziej, ale to późniejszy pomysł i to zadanie nie przygotowuje pod niego kodu.
- Nowe rysunki krajobrazów i kilka widoków jednej krainy.
- Kolory krain i legenda na rysunku mapy, pas „Podróż” i strona podróży — zostają takie, jak zrobiło je zadanie pierwsza-podroz.
