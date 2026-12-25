---
title: "Ubrania na postaci — założona rzecz jest widoczna na magu i rzemieślniku"
status: draft
created: 2026-12-24
updated: 2026-12-24
tags: [zadanie, loop2]
related: ["the project's note", "the plan of the project", "the definition of the project"]
---

# Ubrania na postaci — założona rzecz jest widoczna na magu i rzemieślniku

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — ubrania-na-postaci
Defect introduced by: none

„Gotowe klatki” to obrazki, z których gra rysuje postać, gdy ta stoi, biegnie i umiera. „Części” to osobne rysunki głowy, tułowia, rąk i nóg, z których gra składa każdy inny ruch.

## Description

### Need

- Gracz zakłada postaci czapkę albo kaftan, a na obrazku nic się nie zmienia. „Załóż” nie zostawia w scenie śladu.
- To część celu projektu: gracz widzi w scenie, bez czytania napisów, co robi jego program i co postać ma na sobie.
- Zadanie obejmuje rzeczy noszone na ciele. Broń w ręce poza ciosem robi zadanie 16, `bron-w-rece`.

### To do

1. Każda rzecz, którą da się założyć na głowę, tułów, nogi, plecy albo do drugiej ręki, ma własny rysunek na magu i na rzemieślniku. Dziś jest ich siedem:

   | Miejsce | Rzecz | Rysunek |
   |---|---|---|
   | Głowa | czapka z włókna | do narysowania |
   | Tułów | kaftan z włókna | jest dla obu postaci, zostaje bez zmian |
   | Tułów | kaftan ze skóry | do narysowania |
   | Tułów | kaftan z futra | do narysowania |
   | Nogi | nogawice z włókna | do narysowania |
   | Druga ręka | tarcza ze skóry | do narysowania |
   | Plecy | nosidło ze skóry | do narysowania |

   - Rysuje je wykonawca, w duchu wybranych postaci, i nie przerysowuje z żadnej paczki.
   - Ubranie rysuje się raz na częściach postaci, a nie na każdej klatce ruchu.
   - Trzy kaftany odróżnia się w obu wielkościach sceny, nie samym odcieniem.
   - Maga, rzemieślnika i ich ubrań startowych się nie przerysowuje.
2. Założona rzecz zakrywa ubranie startowe swojego miejsca i żadnego innego. Gdy się zniszczy albo zostanie zdjęta, znów je widać. Tarcza i nosidło niczego nie zakrywają, tylko dochodzą.
3. Rzeczy widać w każdym ruchu postaci w scenie: w staniu, biegu i umieraniu oraz w ruchu składanym z części.
   - Nagie ciało, ubranie startowe i każda rzecz są osobnymi warstwami, w gotowych klatkach i w obrazkach części. Gra kładzie jedną na drugą i pomija ubranie startowe tam, gdzie leży rzecz z tego samego miejsca. Dzisiejsze pliki mają ubranie startowe wrysowane, więc samo nałożenie rzeczy na nie nie wystarcza.
   - Podział na warstwy zachowuje kolejność części, na przykład bliższą rękę przed kaftanem. Warstwa gotowych klatek jest dlatego podzielona jeszcze na sześć głębokości, po jednej na część postaci, od najdalszej do najbliższej w danej klatce. Gra rysuje najpierw wszystkie warstwy najdalszej głębokości, potem następnej.
   - Kolejność warstw stoi w jednym miejscu danych gry.
   - Nosidło widać na plecach, także na pelerynie maga.
   - Tarcza siedzi na przedramieniu dalszej ręki, na jej głębokości, i zostaje tam także wtedy, gdy ruch wkłada do tej dłoni inną rzecz. Jest na tyle duża, że wystaje zza tułowia; wykonawca ogląda to w przeglądarce.
   - Cień i poświata Otuliny traktują ubraną postać jak jedną figurę, a plakietka nad głową stoi na dzisiejszej wysokości, cokolwiek postać nosi.
   - Warstwy gotowych klatek obu postaci wczytują się razem ze sceną, a warstwy części wtedy, kiedy dziś obrazki części (D-711). Nigdzie nie widać postaci ubranej w połowie.
   - Arkusze schylania nie dostają warstw: po zadaniu 7 żadna czynność ich nie używa.
4. Scena pokazuje to, co postać ma na sobie w tej wyprawie: zmienia się w chwili, gdy kończy się „Załóż”, i w chwili, gdy rzecz się zniszczy. Postać, która zginęła, leży w tym, co miała, także wtedy, gdy śmierć zabiera jej wyposażenie (D-190).
5. To samo widać poza sceną, wszędzie tam, gdzie stoi postać gracza: na pasku obrazków Siedziby, wśród miejsc wyposażenia na ekranie Postać, w jego nagłówku, na karcie postaci w Siedzibie i na kafelku „Wyślij na wyprawę”.
   - Obraz zmienia się od razu po założeniu albo zdjęciu rzeczy przez gracza.
   - Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia. W czasie wyprawy ręcznej jest to więc to, z czym na nią weszła.
   - Mag w oknie samouczka i postać spotkana na mapie zostają w ubraniu startowym.
6. Rzecz noszona, która nie ma własnej warstwy dla każdej postaci albo ma obraz innej rzeczy, nie przechodzi testów. Komunikat mówi, której rzeczy i której postaci brakuje.
7. Strona przeglądu rysunków pokazuje każdą z siedmiu rzeczy na obu postaciach, w każdym ich ruchu poza schylaniem, oraz trzy pełne ubrania każdej postaci, po jednym na kaftan.
8. Skrypty składające postacie, spis obrazków w `README.md` i obie kopie skilla `loop2-scene-art` mówią, jak dodać nową rzecz noszoną.
9. Do fundamentu wchodzą zdania wymienione w *Decisions in play*.

### Acceptance criteria

- W staniu ubrana postać mieści się tam, gdzie dziś nieubrana: w kolumnach 20–44 klatki w scenie i w polu 32 × 34 na ekranie Postać. Zwierzę i rekwizyty stoją więc tam, gdzie dotąd.
- Postać bez założonych rzeczy, złożona z warstw, jest piksel w piksel taka jak dziś, w gotowych klatkach i w ruchu z części. Pilnuje tego test.
- Postać w rzeczach złożona z warstw jest piksel w piksel taka, jaką skrypt składa z części w tych samych rzeczach, także w klatkach umierania rzemieślnika, w których głowa jest przed bliższą ręką.
- Prośba o scalenie pokazuje z prawdziwej przeglądarki obie postacie w ruchu, bez rzeczy, w każdej rzeczy osobno i w pełnym ubraniu, a także Siedzibę i ekran Postać w układzie komputera i telefonu. Na jednym obrazie stoją obok siebie mag w kapeluszu startowym i w czapce z włókna.
- Agent obejrzał każdą rzecz na obu postaciach w ruchach zbierania i w każdym innym ruchu, który jest w grze przy scalaniu. Żadna nie jest zasłonięta przez część, przed którą ma leżeć, ani nie odstaje od ciała.
- Wyprawa zapisana przed scaleniem wczytuje się, a postać od razu ma na sobie to, co ma w wyposażeniu.

### Questions to settle

- Jak założone rzeczy trafiają na gotowe klatki? (Q1 rozmowy)
  - Answer: skrypt zapisuje osobne pliki warstw, a gra kładzie je jedną na drugą. „kolejność warstw niech stoi w jednym miejscu danych, z testem, że każda założona rzecz ma warstwę dla każdej postaci.” Zmienia D-539.
  - Not chosen:
    - gotowy plik na każde zestawienie rzeczy — 64 zestawienia na postać, z bronią 384, każde po kilka arkuszy, i każda nowa rzecz mnoży tę liczbę
    - gra zawsze składa postać z części, a gotowe arkusze znikają — zmienia D-710, a Siedziba i ekran Postać potrzebują nowego sposobu poruszania postacią
  - Source: doradca dnia za Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „2 a”
- Czy broń w ręce robi to zadanie?
  - Answer: nie, robi ją zadanie 16, `bron-w-rece`, które czeka na 6, 7, 8 i to zadanie i kończy D-540, D-720 i `scene-picture-coverage`.
  - Not chosen:
    - jeden cykl na całość — czeka na zadania 6, 7 i 8
  - Source: doradca dnia za Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „1 a”
- Kto wybiera rysunki ubrań i czy scalenie czeka na Mariusza?
  - Answer: wykonawca; nie czeka. „A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human, who may have the drawing changed afterwards.” Żadna z tych rzeczy nie ma dziś obrazka w scenie; ikona na kafelku nim nie jest.
  - Source: `definicja_projektu_5_loop2.md`, sha256 b08713b34bcd, *Projected foundation changes*, D-415. Według uzasadnienia tego wpisu Mariusz tego zdania jeszcze nie potwierdził.
- Czy czapka z włókna zastępuje kapelusz maga?
  - Answer: tak. „The clothes an archetype starts in are a part of its figure and no item: they take no slot and give no warmth, and a worn item covers them.”
  - Source: ta sama definicja, D-540. Doradca dnia, 2026-12-24: „to może mu się nie spodobać. Zapytam go rano; do tego czasu trzymajcie się definicji.” Gdy Mariusz odpowie inaczej, zmienia się definicja i to zadanie.
- Na których obrazkach postaci widać ubranie?
  - Answer: „in the scene and in every picture of a player's character that D-272 places, save the one in a window of the tutorial”.
  - Source: ta sama definicja, D-540; miejsca wymienia D-272 w `foundations/decisions.md`, main 7abc3c23
- Czy tarcza znika, gdy ruch wkłada do tej ręki inną rzecz?
  - Answer: nie, bo każdą rzecz widać „from the moment it is put on until it is taken off or worn out”.
  - Source: ta sama definicja, D-540

## Context

- Stan gry opisany tutaj to `main` 6f6a61a5; definicja ma odcisk 6bef9e63. W grze stoją mag 2 i rzemieślnik 3, obu wybrał Mariusz.
- **Od jakiego commita rusza cykl:** od `main` 6f6a61a5 albo późniejszego; żadna otwarta prośba nie musi się przed nim scalić. **Scala się po zadaniu 7**, bo dopiero ono zdejmuje czynności z arkuszy schylania. Numery nowych decyzji: D-890 do D-909.
- **Zgodność ubrań z ruchami.** To zadanie sprawdza ubrania na ruchach zbierania z zadania 7. Z zadaniami 6 i 8 robi to ten, kto scala jako drugi: ogląda ubrania na ruchach, które są wtedy w grze, i poprawia kolejność warstw tam, gdzie rzecz jest zasłonięta albo leży źle.
- Co jest już gotowe:
  - `joinFigure(figure, worn)` w `scripts/mage-sprites.mjs` nakłada rzeczy na części i składa z nich wszystkie arkusze gotowych klatek, chowając ubranie startowe tego samego miejsca. Rzemieślnik używa tego samego kodu.
  - Kaftan z włókna leży w `assets/sprite-sources/mage/kaftan.png` i `assets/sprite-sources/craftsman/kaftan.png`. Złożony na próbę daje komplet klatek dla obu postaci. Nagie ciało i ubranie startowe leżą obok, w `body.png` i `start.png`. W grze go nie widać: skrypty zapisują postać tylko w ubraniu startowym.
- Czego brakuje:
  - `scripts/mage-materials.mjs` zna z nazwy tylko trzy warstwy (`LAYERS`) i trzy miejsca: głowę, tułów i nogi (`GEAR_PLACES`). Pleców i drugiej ręki nie zna.
  - Obrazek części (`mage-parts.png`, `craftsman-parts.png`) ma ubranie startowe wrysowane, więc nie da się go z niego zdjąć.
  - Kolejność części zmienia się w niektórych klatkach umierania rzemieślnika: głowa staje przed bliższą ręką.
- Podział na głębokości sprawdzony w pamięci na obu postaciach, bez rzeczy i w kaftanie z włókna: warstwy ułożone według niego dają zero różnych pikseli wobec tego, co składa skrypt. Kaftan położony jedną warstwą na dzisiejszy arkusz stania różni się w 272 pikselach u maga i 120 u rzemieślnika, licząc cztery klatki.
- Zestawień rzeczy z tabeli jest 64 na postać (2 czapki × 4 kaftany × 2 nogawice × 2 tarcze × 2 nosidła, licząc brak rzeczy), a z pięcioma broniami 384.
- W kieszeniach leżą opatrunek, okład i toporek. Definicja nie wymienia kieszeni wśród miejsc widocznych na postaci. Pochodni nie da się założyć.
- Miejsca zmiany: `ARCHETYPE_FIGURES` w `src/browser/sim/data/figures.ts`, `figureLayers` w `src/browser/view/scene-figure.ts`, `sceneDrawing` w `scene-picture.ts`, `sceneFigure` i rysowanie arkusza w `scene-timeline.ts`, `picturesOfScene` w `scene-pictures.ts`, `camp-picture.ts`, `character-figure.tsx`, `character-portrait.tsx`.
- W scenie wyposażenie bierze się z postaci wyprawy (`run.character.gear`), a poza nią z postaci drużyny (`character.gear`), jak kafelki w `character-gear.tsx`.
- Wspólne pliki; godzi je ten, kto scala jako drugi, i powtarza testy na połączonym kodzie:
  - z krajobrazami (3): `scene-picture.ts`, `scene-pictures.ts`, `scene-timeline.ts`, strona przeglądu, `sim/data/scene.ts`;
  - z walką (6): `scene-timeline.ts` i `figures.ts` (tam 6 dopisuje bronie w `THINGS`);
  - ze zbieraniem (7): `figures.ts` i `scene-figure.ts`, z których 7 usuwa nieużywane `LegsPosture`;
  - z pozostałymi czynnościami (8): `figures.ts`; ruch „Załóż” robi zadanie 8;
  - z następcami rzeczy (15): spis obrazków i D-271, a gdy Mariusz zechce w Siedzibie innego ogniska niż w scenie, także `camp-picture.ts`.
- Dane ubrań najlepiej trzymać w osobnym pliku danych, żeby zderzeń było mniej.
- Rysunku, który Mariusz wybrał, nie zmienia się bez niego, także gdy jest słabo widoczny nocą.
- Zasady gry, zapis gry i pomiar balansu się nie zmieniają.
- Wytyczne do przeczytania: `guidelines/coding.md`, `coding-content-data.md`, `coding-browser-module.md`, `coding-node-script.md`, `testing.md`, `styleguide-browser-view.md` (wszystkie w `guidelines/`).

## Questions carried to cycle

- Plan nie przypisuje temu zadaniu żadnego otwartego pytania.
- Jak ułożyć głębokości i warstwy w plikach i jak położyć je na siebie w Siedzibie i na ekranie Postać, gdzie postacią porusza sam CSS (D-389, D-445). Wiąże to punkt 3 z *To do* i oba kryteria o równych pikselach.
- Czy tarcza i nosidło mają jeden rysunek dla obu postaci, czy po jednym.

## Human actions

none

## Decisions in play

Brzmienie „z definicji” pochodzi z *Projected foundation changes*, odcisk 6bef9e63; „dziś” to `foundations/decisions.md` na `main` 6f6a61a5. Zdań, które wcześniej wpisało inne zadanie, cykl nie cofa.

### Wpisy, które to zadanie zmienia

#### D-540 — Which figure does the scene show?

W części: bez słów „and a weapon in the hand”, które dopisuje `bron-w-rece`. Dochodzi wiersz 2 z *Settlements to record*.

> Once its own drawing is chosen (D-271), the figure wears, in the scene and in every picture of a player's character that D-272 places, save the one in a window of the tutorial, what the character has on its gear: a hat, a coat, leggings, a shield, a pack on the back and a weapon in the hand, each seen from the moment it is put on until it is taken off or worn out. The clothes an archetype starts in are a part of its figure and no item: they take no slot and give no warmth, and a worn item covers them.

#### D-389 — What does the picture band at the top of Siedziba show, and how does it stand and move?

W części: dochodzi ostatnie zdanie. Słowa definicji o polanie złożonej „of the pictures the scene of the forest is composed of” wpisuje się tylko wtedy, gdy są prawdą na połączonym kodzie; inaczej zostaje dzisiejsze brzmienie. Jeśli Mariusz odpowiedział już, które ognisko (zadanie 15) i który las (zadanie 10) pokazuje Siedziba, wpis przyjmuje jego odpowiedź. Gdy jeszcze nie odpowiedział, zadanie nie czeka i wpisuje zdanie prawdziwe w chwili scalenia.

> Each character in the picture band wears what it wears in the scene (D-540).

#### D-445 — How does the figure of a character stand on the screen Postać?

W części: dochodzi zdanie, ograniczone do rzeczy na głowie, tułowiu, nogach, w drugiej ręce i na plecach. Broń dopisuje `bron-w-rece`; o kieszeniach zdanie nie mówi, bo ich rzeczy postać nie pokazuje. Przykłady w *Verification* o jednym arkuszu stania mówią odtąd o tych samych warstwach.

> The figure wears what the character has on its gear, as in the scene (D-540), and changes at once when the player puts an item on or takes it off.

#### D-271 — Where do the scene's pictures come from?

W części: słowa „what they wear”.

> The game's own drawings are the source of its pictures: the characters, what they wear, the creatures, the things, the plants and the landscapes […]

#### D-550 — What draws the scene of a map run?

W części: słowa „and what it wears”. Dziś: „Siedziba, the screen Postać and the scene show a standing figure from the same picture files.” Przykład zgodności „one file for the scene, the picture band and the screen Postać” mówi odtąd o tych samych plikach warstw.

> Siedziba, the screen Postać and the scene show a figure and what it wears from the same picture files.

#### D-720 — How does the scene show what the character does?

W części: obraz każdej rzeczy, którą zakłada się na głowę, tułów, nogi, plecy albo do drugiej ręki, z nazwami tych miejsc zamiast samego „worn”. Słowa „or held in the hand” i resztę dopisują zadania 6, 7, 8 i `bron-w-rece`, które kończy wpis.

> The game's data name […] a picture of each item worn or held in the hand, and each of these enters the game together with them.

#### scene-picture-coverage (niezmiennik)

W części: każda rzecz, którą zakłada się na głowę, tułów, nogi, plecy albo do drugiej ręki, z nazwami tych miejsc. Samo „every item worn” objęłoby też broń, która przed zadaniem 6 nie ma obrazu, i rzeczy z kieszeni. Do brzmienia z definicji rozszerza go i kończy `bron-w-rece`.

> Every action other than „Zbierz” and „Obchód”, every resource, every creature and every item worn or held in the hand that the game's data hold names in those data a picture for the scene that no other of them names.

#### D-539 — Where do the layers of a joined sprite lie, and what joins them?

W części. Wpis mówi odtąd, że skrypty zapisują warstwy postaci i rzeczy jako gotowe pliki w `assets/sprites/`, a gra kładzie je jedną na drugą; materiały zostają w `assets/sprite-sources/`.

- W *Verification* naruszenie „a layer of the mage or of the craftsman, its body without clothes or its kaftan, in `assets/sprites/`” zwęża się do materiałów, których skrypt nie złożył.
- W *Rationale* przestają być prawdą słowa „since the game draws sprite files with no layer of clothing in its code” i „where each drawing has its clothes on already”.

### Wpisy, których to zadanie się trzyma

- **D-640:** „clothing is drawn on those parts once, in a few arrangements. A worn item takes the place of the starting clothes of its gear place and of no other.”
- **D-710:** „The movements that the sheets of an archetype hold — standing, running, bending and dying — stay on those sheets.” Schylanie wyjmuje z tego zdania zadanie 7.
- **D-711:** „the figure is one for its shadow, for the glow of Otulina and for the badge over its head” oraz „A figure that lacks a drawing the movement needs looks as it does with no movement, never half drawn.”
- **D-415:** „A drawing the human chose is not changed without the human, also where it is hardly seen by night.”
- **D-452:** „A character's gear belongs to the character and stays at it between map runs, but for a death that D-190 says takes it”.
- **D-600:** „The page shows everything the game's data give the scene to draw”.
- **D-554:** „Automatic tests hold what the scene is to show, and an agent looks at its appearance in a real browser, in a scene the graphics card draws.”
- **Niezmienniki** `sprite-file-content`, `sprite-credits`, `loop2-container-sprites` i `content-identifiers`: pliki rysunków mają same piksele i miejsce w spisie, serwer gry je podaje, a kod widoku nie nazywa żadnej rzeczy.

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-24

Oba wiersze przyjął doradca dnia za Mariusza („5 a, przyjmuję wszystkie siedem zdań”); Mariusz jeszcze ich nie potwierdził.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Skrypt zapisuje ubrania jako osobne pliki warstw w `assets/sprites/`, a gra kładzie je na gotowe klatki postaci. | sentence of D-539 | *Questions to settle*, pytanie o gotowe klatki, z *Not chosen* | Zapisałby każde zestawienie jako osobny plik albo złamał D-539. |
| 2 | Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. | sentence of D-540 | *To do* 4 i 5 | Pokazałby na ekranie Postać kaftan zniszczony w wyprawie jako zdjęty, choć kafelek obok dalej go ma. |

## Out of scope

- Broń w ręce poza ciosem i ostatni przegląd całości: `bron-w-rece`. Rysunki broni i broń w czasie ciosu: zadanie 6.
- Ruch „Załóż”: zadanie 8.
