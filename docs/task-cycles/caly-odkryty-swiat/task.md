---
title: "loop2: cały odkryty świat — w podróży gracz widzi okolicę postaci, drogę do obozu i wszystko, co odkrył"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: ["the project's note", "the project's plan", "the project's definition", "the task of the first journey"]
---

# loop2: cały odkryty świat — w podróży gracz widzi okolicę postaci, drogę do obozu i wszystko, co odkrył

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — caly-odkryty-swiat
Defect introduced by: none

## Description

### Need

- Po zadaniu pierwsza-podroz mały rysunek mapy pokazuje w podróży cały odkryty świat, więc im dalej postać zajdzie, tym mniejsze są kafelki. Kilkadziesiąt kafelków od obozu nie widać już, co leży przy postaci ani w którą stronę jest obóz.
- Gracz ma w każdej chwili widzieć, co jest wokół postaci i dokąd wraca, a gdy chce, całą podróż naraz. Podróż ma być czymś, co się ogląda.

### To do

Dotyczy tylko ekranu podróży. Rysunek zwykłej mapy, jego nagłówek „Rysunek mapy” i okno po „Powiększ” zostają bez zmian. Wzorem wyglądu są makiety z Context.

1. **Mały rysunek na komputerze pokazuje okolicę postaci.** Nagłówek brzmi „Okolica”, obok stoi „Powiększ”.
   - Postać stoi zawsze w środku, a wokół niej widać wszystkie kafelki do 3 kroków od niej, także nieodkryte, więc rysunek ma stałą wielkość. Po kroku postaci okolica zmienia się od razu, bez animacji.
   - Kolory krain, ikony, duże ognisko obozu, obrys postaci i cel kroku są takie jak dotąd.
   - Pod rysunkiem stoi „16 kafelków od obozu”, z tą samą odmianą co w nagłówku ekranu, a pod tym linia kafelka z liczbami, jak dotąd. Legendy krain tu nie ma, jest w dużym oknie.
   - Kafelek zaznaczony w tabeli, który leży poza okolicą, nie ma na małym rysunku obwódki, ale linia pod nim podaje jego liczby.
2. **Strzałka do obozu** wychodzi od kafelka postaci i pokazuje prosty kierunek do obozu.
   - Stoi, gdy obóz jest dalej niż 3 kroki od postaci. Bliżej jej nie ma, bo widać ognisko.
   - Ma kolor `accent` i ciemną obwódkę, żeby było ją widać na każdej krainie. Nie reaguje na mysz ani palec, więc kafelki pod nią dalej da się wskazać.
3. **„Powiększ” na komputerze** otwiera okno „Cały odkryty świat”: pod nagłówkiem „16 kafelków od obozu”, niżej rysunek, legenda krain i linia kafelka.
   - Rysunek zawsze mieści cały odkryty świat z obozem i postacią, bez przewijania i bez zbliżania; im większy świat, tym mniejsze kafelki. Na początku podróży kafelek rośnie najwyżej do dwukrotnej wielkości z telefonu (punkt 4), a wokół zostaje puste miejsce. Strzałki nie ma, bo widać obóz.
   - Okno jest szerokie jak na makiecie, a nie prawie kwadratowe jak przy mapie.
   - Otwiera się i zamyka tak jak okno dużej mapy.
4. **Na telefonie w zakładce „Teren”** stoi karta „Cały odkryty świat”: pod nagłówkiem „16 kafelków od obozu”, niżej rysunek świata, legenda krain i linia kafelka, a pod kartą tabela odkrytych kafelków, jak dotąd. Osobnego rysunku okolicy i przycisku „Powiększ” nie ma.
   - Kafelki mają stałą wielkość, przy której ikony są ostre: około 8 kafelków na szerokość telefonu.
   - Świat stoi w ramce o stałej wysokości. Cała karta od nagłówka do linii kafelka mieści się na ekranie 360 × 740 pod przyklejonym paskiem zakładek.
   - Postać jest w środku ramki i ramka idzie za nią po każdym kroku, od razu, bez animacji. Tu też stoi strzałka z punktu 2.
   - Palec przesuwa świat w ramce w każdą stronę, a w wąskim oknie komputera robi to kółko myszy albo pasek przewijania. Po przesunięciu ramka przestaje iść za postacią i pokazuje wciąż te same kafelki, także gdy świat rośnie, a w ramce pojawia się przycisk „Pokaż postać”, który wraca do postaci i znika.
   - Ramka znowu idzie za postacią także po ponownym wejściu na ekran podróży albo do zakładki i po „Restart”.
   - Każdy narysowany kafelek da się przesunąć na środek ramki, ale nigdy nie znikają z niej wszystkie. Gdy w danym kierunku nie ma już czego przesunąć, palec przewija stronę, tak jak przy zwykłej przewijanej ramce w przeglądarce.
   - Przesunięcie palcem nie zaznacza kafelka, a dotknięcie zaznacza go jak dotąd. Zaznaczenie w tabeli kafelka spoza ramki jej nie przesuwa; jego liczby podaje linia kafelka.
5. **Styleguide i skill `loop2-play`** opisują rysunki podróży: okolicę, strzałkę, okno całego świata i przesuwanie świata na telefonie. Ramka świata jest zapisana jako wyjątek od zakazu przewijania w bok, także w pomiarze z tego skilla.

### Acceptance criteria

- W prawdziwej grze, na komputerze 1280 × 720 i na telefonie 360 × 740 z dotykiem, rysunki działają tuż przy obozie, kilkanaście i co najmniej 40 kafelków od obozu oraz po końcu podróży. Strona nie przewija się w bok, a gracz telefonu zawsze może przewinąć stronę do tabeli i z powrotem.
- Przy świecie z podróży na 1800 minut rysunki nadążają za minutami w tempie 2×.
- PR pokazuje zrzuty z komputera i z telefonu, blisko obozu, kilkanaście i co najmniej 40 kafelków od niego, żeby Mariusz ocenił wygląd. Nie blokuje to zadania.

### Questions to settle

- 1. Jak na telefonie ogląda się świat większy niż ekran i gdzie stoją tam okolica postaci, strzałka do obozu i odległość?
  - Answer: Kafelki mają stałą wielkość, postać stoi w środku ramki ze strzałką do obozu, odległość stoi pod nagłówkiem, a resztę świata gracz przesuwa palcem; „Pokaż postać” wraca do postaci. Przyjęty koszt: w długiej podróży całego świata nie widać naraz, a na telefonie dochodzi trzeci wyjątek od zakazu przewijania w bok.
  - Not chosen:
    - cały świat zawsze zmniejszony do szerokości telefonu, bez przesuwania — kilkadziesiąt kafelków od obozu zostaje cienka kreska i nie widać, co leży przy postaci
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a”.
- 2. Ile świata pokazuje mały rysunek na komputerze?
  - Answer: Wszystko do 3 kroków od postaci, razem 37 kafelków. Przyjęty koszt: ikony są drobne, a kafelki trochę mniejsze niż na makiecie Mariusza.
  - Not chosen:
    - do 2 kroków, 19 kafelków — ikony większe, ale widać mało i gracz częściej sięga po „Powiększ”
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „2 a”.
- 3. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: a) strzałka tylko dalej niż 3 kroki od obozu, a w dużym oknie wcale; b) strzałka bursztynowa z ciemną obwódką; c) wszędzie „16 kafelków od obozu”; d) legenda krain w dużym oknie i na telefonie, a spod małego rysunku znika; e) linia z liczbami kafelka zostaje pod każdym rysunkiem; f) duże okno zawsze mieści cały świat, a kafelek ma górną granicę wielkości; g) w wąskim oknie komputera świat przesuwa kółko myszy albo pasek przewijania; h) po przesunięciu ramka stoi do „Pokaż postać”, powrotu na ekran albo do zakładki lub „Restart”, a rysunki zmieniają się od razu, bez animacji.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „3 tak dla wszystkich liter”.

## Context

- Cel w planie: „Gracz widzi w podróży rysunek okolicy postaci ze strzałką do obozu i cały odkryty świat z krainami, na komputerze po „Powiększ”, a na telefonie w zakładce z rysunkiem.”
- Definicja projektu, „In scope”, punkt 19: „Mały rysunek mapy pokazuje okolicę postaci, ze strzałką do obozu i odległością, a „Powiększ” cały odkryty świat z krainami. Na telefonie cały odkryty świat stoi w osobnej zakładce (wybór Mariusza, 2026-12-31)”. Punkt 35: „odległość brzmi na ekranie „12 kafelków od obozu””.
- Wzory wyglądu leżą w the folder of mockups in the author's notes:
  - `pytanie-8b.png`: ekran podróży wybrany przez Mariusza. Zmieniło się od niego: zakładka nazywa się „Teren”, a nie „Świat”; kolory krain są z `pierwsza-podroz-2.png`; odległość pod małym rysunkiem brzmi „16 kafelków od obozu”, a nie „obóz: 16 kafelków”, bo tak mówi punkt 35;
  - `caly-swiat-1.png`: telefon, mały rysunek i duże okno, 16 i 60 kafelków od obozu. To szkic z kolorami i ikonami gry, nie zrzut z niej; świat i liczby są przykładowe.
- Kolor `accent` ma wobec kolorów krain tylko 2,77–2,79:1, a wobec ciemnego `tile-hidden` 8,48:1, stąd ciemna obwódka strzałki (próg 3:1, D-42).
- Krok w podróży trwa 5 minut gry, więc ramka i okolica przesuwają się najwyżej co 2,5 s.
- Kod odczytany 2027-01-01 na gałęzi `task/pierwsza-podroz` (`300cfd0d3`), przed jej scaleniem i przed zadaniem porzadek-po-pierwszej-podrozy, więc miejsca trzeba sprawdzić od nowa: karta i okno w `src/browser/view/map-card.tsx`, rysunek w `terrain-drawing.tsx` i `terrain-picture.ts`, kafelki podróży i linia kafelka w `tile-list.ts`, style w `journey-map.css` i `run-screen.css`.
- Dziś w podróży: mały rysunek i okno pokazują odkryte kafelki, jeden pierścień nieodkrytych wokół nich i kafelek postaci, także daleko poza pierścieniem. Postać może stać na nieodkrytym kafelku.
- Zadanie nie dodaje nic do zapisu gry i nie podnosi numeru wersji. Nie zmienia zasad gry, więc nie ma pomiaru przed scaleniem.
- Zadania 8, 9, 10 i 12 nie zmieniają rysunku mapy. Zadanie 10 puszcza podróż w tle, więc po powrocie na jej ekran rysunki pokazują obecne miejsce postaci.
- Przy pracy obowiązują `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md` i `guidelines/testing.md`.
- Nowe decyzje tego zadania biorą numery od D-1595 do D-1609.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Z definicji projektu, wpis przypisany przez plan, w całości zapisuje i czyni prawdziwym to zadanie. Zadanie pierwsza-podroz zapisało już odpowiedź na to samo pytanie jako D-1476, więc wpis wchodzi pod tym numerem, a nie jako drugi:

- „What does the drawing of the map show on a journey?”: „On a journey the small drawing of the map shows the surroundings of the character, with an arrow to the camp and the distance, and „Powiększ” shows the whole discovered world with its lands. The phone layout shows the whole in the tab that holds the drawing of a game map.”

Obecne decyzje (D-1476 i zmienione D-41 stoją na gałęzi `task/pierwsza-podroz`):

- D-1476: „The drawing of the map of a journey holds the revealed tiles, one ring of unrevealed tiles around them and the tile the character is on, however far from those.” Zmiana: zostaje prawdą o całym świecie, a mały rysunek pokazuje okolicę; wpis z definicji i wiersz 1 w *Settlements to record*.
- D-396: „Nothing in the phone layout scrolls to the side, in a frame either, save a bar of tabs wider than its frame (D-276) and the strip of a region on Mapy (D-331)”. Zmiana: wiersz 2, trzeci wyjątek.
- D-1100: „In the phone layout there is no button and no window: the drawing of the map takes the width of its card in its proportions” i „The drawing is as large as the window lets it be”. Zmiana: wiersze 2 i 3; dla map bez zmian.
- D-19: „The drawing of the game map is a picture, not a control: its only interactions are hovering a tile and tapping it”. Zmiana: wiersz 2, na telefonie dochodzi przesuwanie świata podróży.
- D-41: „On the drawing of the map of a journey a place known takes the colour of its land”. Bez zmiany.
- D-42: „Each role of a land on the drawing of a journey (D-41) has a contrast ratio of at least 3:1 against `tile-hidden` too.” Bez zmiany; obwódka strzałki trzyma ten próg.
- D-1420: „In the phone layout the drawing of the map with the line of a tile and the table of revealed tiles under it have a tab of their own, „Teren””. Bez zmiany.
- D-515: „a pick holds through the whole map run”. Bez zmiany; zapamiętana jest zakładka, a nie przesunięcie świata.
- D-1473: „in the place of the bar of the solving condition stand the land of the character's tile and the distance of that tile from the camp”. Bez zmiany.
- D-1166: „The distance between two tiles of a journey's world is the fewest steps between them”. Bez zmiany.

## Settlements to record

Candidates: 3 shown, 3 accepted — 2027-01-01

Wszystkie trzy to odpowiedzi doradcy dnia w imieniu Mariusza, niepotwierdzone przez niego („4 tak dla 1–3”).

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Mały rysunek podróży pokazuje wszystkie kafelki do 3 kroków od postaci, z postacią w środku, a strzałka do obozu stoi, gdy obóz jest dalej niż 3 kroki. | sentence of D-1476 | pytania 2 i 3 a | inny zasięg okolicy albo strzałkę stojącą także przy obozie |
| 2 | Na telefonie świat podróży przesuwa się palcem w swojej ramce, także w bok, a „Pokaż postać” wraca do postaci. | decision (D-1595), zmienia D-396, D-19 i D-1100 | pytania 1 i 3 h | świat zmniejszony do szerokości telefonu, bo D-396 zakazuje przewijania w bok |
| 3 | Okno całego świata podróży zawsze mieści cały odkryty świat, a kafelek ma w nim górną granicę wielkości. | sentence of D-1100 | pytanie 3 f | przewijanie w oknie albo kilka kafelków na całe okno na początku podróży |

## Out of scope

- Zbliżanie i oddalanie świata, także dwoma palcami.
- Rysunek zwykłej mapy, na komputerze i na telefonie.
- Ślad drogi, którą przeszła postać, i znaki miejsc, na przykład śmierci.
- Tabela odkrytych kafelków.
