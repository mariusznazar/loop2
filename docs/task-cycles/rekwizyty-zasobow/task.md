---
title: "Rekwizyty zasobów — w scenie stoi rzecz każdego zasobu mapy i postać do niej podchodzi"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie, loop2]
related: ["the private note (P) Loop", "the private note plan_projektu_5_loop2", "the private note definicja_projektu_5_loop2"]
---

# Rekwizyty zasobów — w scenie stoi rzecz każdego zasobu mapy i postać do niej podchodzi

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — rekwizyty-zasobow
Defect introduced by: none

„Rekwizyt” to rzecz stojąca w scenie, z której postać zbiera zasób, na przykład krzak przy jagodach.

## Description

### Need

- Cel zadania w planie (wiersz 14): „W scenie stoją rekwizyty wszystkich zasobów, które mapa ma, i tylko tych, każdy zasób ma własny, postać podchodzi do rekwizytu tego, co zbiera, a ikona zebranej rzeczy i kurz po chybieniu wychodzą od niego; przy zbieraniu postać schyla się jak dziś, a dzisiejsze patyki, krzak i mech zostają.”
- Dziś rekwizyt mają trzy zasoby z siedmiu: patyk, jagoda i mech. Przy włóknie, kamieniu, grzybie i ziole postać schyla się nad pustym śniegiem tam, gdzie akurat stoi.
- Patyki, krzak i mech stoją dziś na każdej mapie, także na Pustkowiu, które ma same jagody.
- To część celu projektu: gracz widzi w scenie, bez czytania napisów, co robi jego program. Osobny ruch każdego zasobu dokłada zadanie 7.

### To do

1. Włókno, kamień, grzyb i zioło dostają po jednym własnym, nieruchomym rysunku.
   - Rysuje je wykonawca, w duchu obrazków paczki Pixel Crawler, ale nieprzerysowane z żadnej paczki. Nowa paczka nie wchodzi.
   - Każdy zasób poznaje się po rysunku w obu rozmiarach sceny. Trzy rośliny (włókno, zioło i dzisiejszy mech) różnią się kształtem, nie samym kolorem.
   - Rysunek nie ma wrysowanego światła ani cienia, bo daje je scena (D-315).
   - Kolory są takie, żeby przy rzeczy było widać dzisiejszy brązowy obłok kurzu; ocenia to wykonawca, z liczbami i obrazem w prośbie o scalenie (D-415).
   - Cztery rysunki to pierwszy, osobny krok pracy. Zanim wykonawca ustawi miejsca z punktu 3, przysyła doradcy dnia (sesja „Pętla /doradca-dnia”) ścieżkę do jednego obrazu, na którym widać całą czwórkę w obu wielkościach sceny. Doradca pokaże go Mariuszowi. Cykl nie czeka na odpowiedź i idzie dalej.
2. Scena pokazuje rekwizyty tych zasobów, które ma mapa wyprawy, i żadnych innych. Stoją zawsze, także gdy na polu postaci zasobu już nie ma.
3. Każdy z siedmiu zasobów ma w danych gry własne miejsce w scenie i miejsce, w którym staje przy nim postać. Dokładne miejsca wybiera wykonawca, w tych granicach:
   - Żadne dwa rekwizyty nie zachodzą na siebie, także te, których dziś nie ma razem żadna mapa. Mapę dodaje się samymi danymi (D-18), więc nowe zestawienie zasobów nie może wymagać przestawiania sceny.
   - Wyjątek: gdy na wąskim telefonie siedmiu rzeczy nie da się ułożyć czytelnie, włókno i kamień mogą dzielić miejsce. Wykonawca zapisuje to w prośbie o scalenie, ze zrzutem.
   - Porównuje się całe prostokąty obrazków, także z ogniskiem; przy postaci liczy się prostokąt jej figury, a nie cała klatka z pustym brzegiem.
   - Żaden nie zachodzi na ognisko (kolumny 124–156) ani na postać, która czeka na środku polany.
   - Żaden nie stoi dalej niż linia 122, na której stoi dziś krzak, ani bliżej widza niż linia, na której stoi postać (136).
   - Żaden nie stoi w pasie 16 pikseli przy bocznych brzegach kadru, gdzie zasłoniłby go szron.
   - Przy każdym rekwizycie zwierzę mieści się w kadrze po prawej stronie postaci, tak jak dziś.
   - Obrazki patyków, krzaka i mchu się nie zmieniają. Przesunąć wolno je tylko wtedy, gdy inaczej wszystkie się nie zmieszczą.
4. Przy „Zbierz” i „Obchód” postać idzie do rekwizytu zasobu, który zbiera, i schyla się zwrócona do niego, tym samym ruchem co dziś. Dotyczy to wszystkich siedmiu zasobów, maga i rzemieślnika.
5. Ikona zebranej rzeczy wylatuje zawsze od rekwizytu, a kurz po chybieniu staje zawsze przy nim. Znika przypadek „spod nóg postaci”.
6. Zasób bez rekwizytu nie przechodzi testów, tak samo zasób z tym samym obrazkiem co inny. Testy pilnują też granic z punktu 3 i tego, że scena pokazuje dokładnie zasoby mapy. Gdy włókno i kamień dzielą miejsce, test zatrzymuje mapę, która ma oba naraz, i mówi wprost dlaczego.
7. Teksty mówią o nowych rzeczach: spis obrazków w `README.md` i tabela w `tests/view/icons.test.mjs` znają własne rysunki gry obok czterech paczek, a obie kopie skilla `loop2-scene-art` (`.claude/skills/` i `.agents/skills/`) mówią, jak powstaje własny rysunek rzeczy. Gdy zrobiło to już inne zadanie, to dopisuje tylko swoje pliki.
8. Do fundamentu wchodzą zdania wymienione w *Decisions in play*.

### Acceptance criteria

- Prośba o scalenie pokazuje zrzuty sceny z prawdziwej przeglądarki, narysowanej przez kartę graficzną (z jej nazwą), w układzie komputera i przy obszarze strony 360 px: po jednej mapie z każdego z pięciu dzisiejszych zestawów zasobów.
- Agent obejrzał przy 1× zbieranie każdego z siedmiu zasobów, magiem i rzemieślnikiem. Widać, przy której rzeczy postać się schyla, a tej rzeczy nie zasłania ona w całości.
- Dla każdej z czterech nowych rzeczy agent obejrzał lot ikony i kurz po chybieniu.
- Po scaleniu gra jest grywalna i żadna czynność nie traci obrazu, a wyprawa zapisana przed scaleniem, także w trakcie zbierania włókna, wczytuje się i idzie dalej.
- Jeśli krajobrazy map (zadanie 3) są już scalone, agent obejrzał każdą mapę z pięcioma i sześcioma zasobami: krajobraz nie zasłania rekwizytów, a one odróżniają się od podłoża.

### Questions to settle

- Czy rysunki czterech nowych rzeczy wybiera Mariusz i czy scalenie na niego czeka?
  - Answer: nie. „A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human, who may have the drawing changed afterwards.”
  - Source: `definicja_projektu_5_loop2.md`, sha256 b08713b34bcd, *Projected foundation changes*, D-415. Definicję w tym brzmieniu zatwierdził doradca dnia za Mariusza; według uzasadnienia tego wpisu Mariusz tego zdania jeszcze nie potwierdził. Sam potwierdził, że kolory efektów ocenia wykonawca („2. a”, 2026-12-23)
- Czy rekwizyt znika, gdy na polu postaci nie ma już zasobu?
  - Answer: nie. „The props of the resources the map holds, and no others, always stand in the scene”.
  - Source: ta sama definicja, D-316
- Co z zasobem dodanym później bez rekwizytu?
  - Answer: nie przechodzi testów od scalenia tego zadania: „własnego rekwizytu każdego zasobu pilnuje test zadania 14, a własnego ruchu test zadania 7; nowy zasób bez rekwizytu nie przechodzi więc testów już od scalenia zadania 14”.
  - Source: `plan_projektu_5_loop2.md`, *Change log*, 2026-12-23, pozycja o `scene-picture-coverage`; zgodnie z definicją, D-365, *Rationale*: „every resource has a prop, so the case of a resource without one goes”
- Czy każdy z siedmiu zasobów ma własne miejsce, choć dziś żadna mapa nie ma ich wszystkich?
  - Answer: tak. Włókno i kamień mogą dzielić miejsce tylko wtedy, gdy na wąskim telefonie siedem rzeczy nie układa się czytelnie; test zatrzymuje wtedy mapę, która ma oba.
  - Not chosen:
    - rzeczy, których dziś nie ma razem żadna mapa, dzielą miejsce od razu — w kadrze jest luźniej, ale późniejsza mapa z obiema wymaga przestawiania sceny
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „1 a, każdy z siedmiu zasobów ma własne miejsce. […] Powód: projekt 3 przyniesie nowe mapy, więc włókno i kamień mogą się spotkać. Furtka: jeśli na wąskim telefonie siedem rzeczy nie da się ułożyć czytelnie, włókno i kamień mogą dzielić miejsce, a test ma wtedy zatrzymać mapę, która ma oba naraz, z jasnym komunikatem. Wykonawca zapisuje to w PR ze zrzutem.”
- Które zadanie kończy wpis D-415?
  - Answer: to.
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D-415 kończy 14.”

## Context

- Stan gry opisany tutaj to `main` 80866e7c; definicja projektu ma odcisk 6bef9e63.
- **Od jakiego commita rusza cykl:** od fe5dce56 albo późniejszego commita gałęzi `task/strona-przegladu-rysunkow` (zadanie 2). Scala się wtedy dopiero po zadaniu 2. Gdy zadanie 2 jest już w `main`, cykl rusza z `main`. Numery nowych decyzji: od D-720 do D-729. Powody:
  - Strona przeglądu bierze rekwizyty z tych samych danych (`SCENE_PROPS`), więc nowe pokaże sama, a jej testy trzeba przejść razem z nimi.
  - Na tej gałęzi budowanie gry odrzuca obrazek, który ma w sobie coś poza pikselami.
  - Z plików tego zadania strona zmienia sama tylko `foundations/decisions.md`, w innych wpisach.
- Słowo Mariusza może jeszcze zmienić to, kto wybiera cztery nowe rysunki; do tego czasu wybiera wykonawca. Źródło, także numerów decyzji i osobnego kroku z obrazem: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „Mówię Mariuszowi dziś wprost, że cztery nowe rzeczy rysuje wykonawca bez czekania na niego. Jeśli będzie wolał wybierać sam, przyślę poprawkę.”
- Pliki wspólne z innymi zadaniami; godzi je ten, kto scala jako drugi:
  - z krajobrazami (3): `src/browser/sim/data/scene.ts`, `src/browser/view/scene-picture.ts`, `tests/view/scene-picture.test.mjs`, `tests/view/scene-landscape.test.mjs`, `tests/view/icons.test.mjs`, `README.md`, przewodnik wyglądu, skill `loop2-scene-art`, wpisy D-271, D-316 i D-415;
  - z ruchem osobno od rysunku (12) i własnym magiem (4): `src/browser/sim/data/scene.ts`, w innych stałych.
- Dzisiejsze miejsca zmiany: `SCENE_PROPS` w `src/browser/sim/data/scene.ts`; `PROPS`, `bendFacingOf` i `sceneEffect` w `src/browser/view/scene-gathering.ts`; `goalOf` w `src/browser/view/scene-actions.ts`; `sceneDrawing` w `src/browser/view/scene-picture.ts`. Zestaw wczytywanych obrazków i początek mgły liczą się z `SCENE_PROPS` same.
- Zestawy zasobów na 29 mapach: sześć zasobów (jagoda, włókno, zioło, mech, grzyb, patyk) na 6 mapach; pięć (jagoda, zioło, grzyb, patyk, kamień) na 3; cztery (jagoda, włókno, mech, patyk) na 11; jagoda z patykiem na 4; sama jagoda na 5.
- Miejsca w kadrze 336 × 152: mech w kolumnach 40–52, patyki 80–102, krzak 252–281; figura czekającej postaci 164–188. Zwierzę mieści się po prawej, gdy lewa krawędź klatki postaci stoi najdalej w kolumnie 225; przy krzaku stoi dziś w 224.
- W walce i przy spotkaniu zwierzę albo spotkana postać może zasłonić sąsiedni rekwizyt, a drobinki po rozwiązaniu mapy wznoszą się w kolumnach 104–248, więc mogą przejść nad nowymi rzeczami. Dziś tak samo zasłaniane jest ognisko; czy efekt widać, ocenia wykonawca (D-415).
- Cykl krajobrazów ma zapisane, że każdy zostawia miejsce na sześć rekwizytów, żaden dalej niż linia 122 (`.runs/worktrees/krajobrazy-map/.runs/task-cycles/krajobrazy-map/cycle.md`, Q2). Jego krajobrazy nie mogą wyglądać jak rzeczy do zebrania: patyki, krzak z jagodami, mech, roślina na włókno, kamienie, grzyby i zioła.
- Gracz niczego się przez to nie dowie przed czasem: lista pól na ekranie wyprawy już dziś ma kolumnę każdego zasobu mapy (`src/browser/view/tile-list.ts`).
- Zadanie 7 każe potem postaci przy „Obchodzie” chodzić wokół rekwizytu, a zadanie 15 daje Mariuszowi do wyboru następców patyków, krzaka, mchu, kurzu i ogniska.
- Projekt 3 idzie obok. Gdyby dodał nowy zasób po scaleniu tego zadania, dokłada też jego rekwizyt.
- Program może nazwać zasób, którego mapa nie ma, ale takiej czynności gra nie zacznie: „Zbierz” i „Obchód” wymagają zasobu na polu postaci (`src/browser/sim/program.ts`, `case "gather"`). Osobnego zachowania na ten przypadek się nie buduje.
- Zasady gry, zapis gry i pomiar balansu się nie zmieniają.
- Wytyczne do przeczytania: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`.

## Questions carried to cycle

- Plan nie przypisuje temu zadaniu żadnego otwartego pytania.
- Gdzie dokładnie stoi każda rzecz i z której strony podchodzi do niej postać.
- Czy test powtórzonego obrazka, poza nazwą pliku w danych, porównuje też piksele.

## Human actions

none

## Decisions in play

Zadanie wpisuje do fundamentu to, co jego kod czyni prawdą, i usuwa zdania, które przestają być prawdą. Brzmienie „z definicji” pochodzi z *Projected foundation changes*, odcisk 6bef9e63; „dziś” to `foundations/decisions.md` na `main` 80866e7c. Zdań, które wcześniej wpisało inne zadanie, cykl nie cofa.

### Wpisy, które to zadanie zmienia

#### D-316 — What does the scene show, and from what does it draw?

W części: jedno zdanie. Resztę wpisują zadania 3, 6 i 7.

- Dziś: „Sticks, the berry bush and moss always stand in the scene, and the campfire only while it stands on the character's tile […]”
- Z definicji: „The props of the resources the map holds, and no others, always stand in the scene, and the campfire only while it stands on the character's tile, burning with a fire that moves or extinguished, the same picture in `grayscale(1) brightness(0.55)` and without motion.”

#### D-318 — Where does the mage go for each action?

W całości. Znika lista miejsc, w których postać zbiera bez rekwizytu. Czynności, które do tego czasu dopisze projekt 3, zostają.

> The character walks to the place its current action leads it to: with „Zbierz” and „Obchód” to the prop of the resource the target names, with „Wytwórz — ognisko”, „Zapal — ognisko” and „Zasil” with every fuel to the place of the campfire, with „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” to the right edge of the scene, and while it waits, no program rule fitting, to the middle of the clearing. At every other action, and in a fight, it stays where it stands.

#### D-364 — How does the mage show a gathering?

W części: postać jest zawsze zwrócona do rekwizytu („facing the prop”). Schylanie zostaje; ruch każdego zasobu i chodzenie przy „Obchodzie” wpisuje zadanie 7.

- Dziś znika: „fibre included” oraz „and where the resource has no prop it bends as it stands”.
- Dziś zostaje: „It faces the prop of what it gathers, as the game's data gives its side”.

#### D-365 — What flies when something is gathered?

W całości. Znika zdanie „A resource with no prop sends it from under the mage's feet”.

> When a gathering ends with a piece more in the backpack, the icon of the gathered resource, the one the game's data gives it and the drawing of the map shows, flies in an arc from the prop of the resource to the mage on a small plaque on a solid `panel` background, and vanishes at the mage. „Obchód” sends one icon for its whole result.
>
> The icon on its plaque stands in `text-strong`, a role of the kind text, though it is no text and no text stands beside it, the role the icon in the badge over the mage's head takes too (D-320).

#### D-366 — Where does the dust of a miss stand?

W całości. Znika „and where the resource has no prop, under the mage's feet”.

> When „Zbierz” ends with no piece more in the backpack, a cloud of dust stands at the prop of the resource.

#### D-271 — Where do the scene's pictures come from?

W części: rzeczy bez obrazka w scenie mają własne rysunki gry. Zdanie wpisuje to z zadań 4, 6, 8 i 14, które wejdzie pierwsze. Dzisiejsze zdanie „The scene's pictures […] are sprites of the packs […]” przestaje obejmować takie rzeczy; obrazki paczek zostają. Resztę wpisu, także zdanie o obrazkach paczek, które czekają na wybór człowieka, wpisują inne zadania planu.

> The game's own drawings are the source of its pictures: […] the things […], drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack […]

#### D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen?

W części: zdanie o rzeczy bez obrazka, i tym to zadanie kończy wpis. Zdanie wpisuje to z zadań 6, 8 i 14, które wejdzie pierwsze; gdy zadanie 6 albo 8 wejdzie wcześniej, zdanie już tam jest. Słowa o pogodzie i zdanie o krajobrazach wpisuje zadanie 3.

> A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human, who may have the drawing changed afterwards.

#### (new) — How does the scene show what the character does?

W części: dane gry podają rekwizyt każdego zasobu, a wchodzi on do gry razem z zasobem. Ruch zasobu wpisuje zadanie 7, a wpis kończy zadanie 9. Gdy wpisu jeszcze nie ma, to zadanie zakłada go z samą tą częścią.

> The game's data name […] the movement and the prop of each resource […], and each of these enters the game together with them.

#### scene-picture-coverage (niezmiennik)

W części: każdy zasób ma w danych gry własny rekwizyt, którego nie ma żaden inny. Ruch zasobu dokłada zadanie 7, a niezmiennik kończy zadanie 9. Gdy niezmiennika jeszcze nie ma, to zadanie zakłada go z samą tą częścią.

> Every action other than „Zbierz” and „Obchód”, every resource, every creature and every item worn or held in the hand that the game's data hold names in those data a picture for the scene that no other of them names.

### Wpisy, których to zadanie się trzyma

- **D-18:** „A game map, an item or a creature of a kind the simulation already handles is added by a change of data alone.”
- **D-315** (z definicji): „The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file.”
- **D-317:** krótki efekt trwa najwyżej 300 ms: „An effect of an ordinary event is a short sign of one event at the character or in a part of the scene — the flight of an icon, a cloud of dust […] — and lasts at most 300 ms”.
- **D-319:** „The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms, at every pace”.
- **D-349:** scena ma dwa rozmiary, jeden i dwa razy 336 × 152 px: „Whatever the scene draws is drawn for these two sizes”.
- **D-372:** szron ma „16 pixels of the scene at its deepest”.
- **D-554:** „Automatic tests hold what the scene is to show, and an agent looks at its appearance in a real browser, in a scene the graphics card draws.”
- **Niezmienniki** `sprite-credits`, `sprite-file-content`, `loop2-container-sprites` i `content-identifiers`: nowe pliki mają swoje miejsce w spisie obrazków, zawierają same piksele i podaje je serwer gry, a kod widoku nie nazywa żadnego zasobu.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2026-12-23

Wiersz przyjął doradca dnia za Mariusza; Mariusz jeszcze go nie potwierdził.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Każdy zasób ma w scenie własne miejsce, które nie zachodzi na miejsce żadnego innego, także takiego, którego dziś żadna mapa nie ma razem z nim; włókno i kamień mogą dzielić miejsce tylko wtedy, gdy na wąskim telefonie siedem rzeczy nie układa się czytelnie, a test zatrzymuje wtedy mapę, która ma oba. | data or code: `SCENE_PROPS` w `src/browser/sim/data/scene.ts`, z testem | *Questions to settle*, pytanie o własne miejsce, z *Not chosen* | Postawiłby kamień w miejscu włókna bez powodu i bez testu, a pierwsza mapa z obydwoma pokazałaby je jedno na drugim. |

## Out of scope

- Osobny ruch zbierania każdego zasobu i chodzenie przy „Obchodzie”: zadanie 7.
- Następcy dzisiejszych patyków, krzaka, mchu, obłoku kurzu i ogniska: zadanie 15.
- Rekwizyty czynności innych niż zbieranie: zadania 6 i 8.
