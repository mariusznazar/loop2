---
title: "Zbieranie każdego zasobu — po ruchu postaci widać, co zbiera i czy to „Zbierz”, czy „Obchód”"
status: draft
created: 2026-12-24
updated: 2026-12-24
tags: [zadanie, loop2]
related: [the notes of the project, its plan, its definition and two earlier tasks in the author's backlog]
---

# Zbieranie każdego zasobu — po ruchu postaci widać, co zbiera i czy to „Zbierz”, czy „Obchód”

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — zbieranie-kazdego-zasobu
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 7): „Patrząc na scenę bez napisów, gracz odróżnia po ruchu postaci, który z zasobów postać zbiera — ze wszystkich, które zadanie zastanie w grze, dziś siedmiu — i czy to „Zbierz”, czy „Obchód”, przy którym postać chodzi wokół rekwizytu.”
- Dziś postać przy każdym zasobie, także przy „Obchodzie”, schyla się tak samo. Zbieranie zajmuje większość czasu wyprawy, więc przez większość czasu nie widać, która reguła programu działa.

### To do

1. Każdy zasób, który cykl zastanie w danych gry, ma własny ruch zbierania, inny niż ruch każdego innego zasobu. „Zbierz” i „Obchód” tego samego zasobu używają tego samego ruchu.
   - Ruchy dzisiejszych siedmiu zasobów (Q2); dokładne obrazy układa wykonawca:
     - **patyk**: schyla się i prostuje; jedną ręką podnosi patyki i odkłada je na drugą, zgiętą przy piersi;
     - **jagoda**: stoi prosto i na przemian obiema rękami szybko skubie krzak na wysokości piersi;
     - **mech**: klęczy na jednym kolanie i krótkimi ruchami skrobie ziemię w przód i w tył;
     - **włókno**: stoi w rozkroku, chwyta trawę oburącz i ciągnie do siebie, odchylając się do tyłu;
     - **kamień**: kuca, łapie oburącz i powoli, ciężko dźwiga do pasa;
     - **grzyb**: kuca i zostaje nisko; jedną ręką wykręca grzyb przy ziemi, druga leży na kolanie;
     - **zioło**: schyla się na prostych nogach, zrywa jednym szarpnięciem i unosi rękę nad głowę, patrząc na nią.
   - Ręce są puste, a rekwizyty się nie ruszają.
   - Ruch powtarza się od chwili, gdy postać stanie przy rekwizycie, do końca czynności, we własnym rytmie, który nie idzie za tempem gry. Postać jest zwrócona do rekwizytu.
   - Każdy ruch wskazuje obraz, po którym widać, co postać robi, gdy system ogranicza ruch.
2. Przy „Obchodzie” postać chodzi wokół rekwizytu (Q1).
   - Po każdym powtórzeniu ruchu przechodzi na drugą stronę rekwizytu, zwraca się do niego i powtarza ruch tam, potem wraca, i tak do końca czynności. Miejsca są dwa: dzisiejsze i drugie, po przeciwnej stronie.
   - Idzie zwykłym chodem, zwrócona tam, dokąd idzie, tyle czasu, ile trwa każde przejście w scenie (640 ms).
   - Przy „Zbierz” nie odchodzi od swojego miejsca.
   - Oba miejsca mieszczą całą postać w kadrze, a część rekwizytu zostaje widoczna. Postać może na ten czas zasłonić sąsiedni rekwizyt albo ognisko.
   - Gdy na prawdziwej pozie postać zasłania w ruchu ponad połowę kępy włókna, cykl przesuwa punkt, w którym ona staje, albo zostawia ją przy włóknie po jednej stronie, i pisze to w prośbie o scalenie. Scalenia pytaniem nie wstrzymuje.
   - Gdy system ogranicza ruch, postać stoi w dzisiejszym miejscu.
3. Wszystko, co scena ustawia względem postaci, bierze miejsce, w którym postać podczas „Obchodu” naprawdę jest: zwierzę, które atakuje, spotkany rzemieślnik, koniec lotu ikony, poświata Otuliny, plakietka nad głową i upadek po śmierci.
   - Następna czynność zaczyna się z tego miejsca bez przeskoku, także „Zbierz” tego samego zasobu zaraz po „Obchodzie” i odwrotnie.
   - Drugi „Obchód” tego samego zasobu z rzędu idzie dalej od miejsca, w którym postać stoi, albo kończy rozpoczęte przejście. Po każdej innej czynności, także po „Zbierz”, „Obchód” zaczyna od dzisiejszego miejsca.
4. Testy pilnują, że:
   - każdy zasób z danych gry ma ruch zbierania, którego nie używa żaden inny zasób ani inna czynność, i „Obchód” bierze ten sam; nowy zasób bez ruchu nie przechodzi testów od scalenia tego zadania. Komunikat podaje nazwę zasobu i odsyła do rozdziału „Movements” skilla `loop2-scene-art`, bo kto dodaje zasób w innym projekcie, tego dokumentu nie zna. Test stoi we własnym pliku, a zadanie 6 obejmie potem całość;
   - „Obchód” chodzi między dwoma miejscami, a „Zbierz” stoi, i że punkt 3 się zgadza;
   - ruch przesuwa figurę tylko o całe punkty, w każdym ruchu z danych gry (dziś test nie łapie połowy punktu);
   - rekwizyt zostaje częściowo widoczny przy nowych ruchach, w obu miejscach, a nie przy dawnym schylaniu.
5. Porządki po zadaniu 12:
   - z kodu znika nieużywany wybór rysunku tułowia według ułożenia nóg (`LegsPosture`);
   - gdy to zadanie jako pierwsze z zadań 6, 7 i 8 daje prawdziwy ruch obu postaciom, usuwa ruch próbny ze strony przeglądu rysunków; co dokładnie, wylicza skill `loop2-scene-art`, akapit „The trial movement of the page stands only until the game has a real one”.
6. Zdania, które ta zmiana czyni nieprawdziwymi, są poprawione: wpisy fundamentu z *Decisions in play*, reguła „Schylenie zbierającej postaci stoi w osobnym arkuszu” w `guidelines/styleguide-browser-view.md` i, jeśli trzeba, obie kopie skilla `loop2-scene-art`.

### Acceptance criteria

- Agent obejrzał w działającej grze przy 1× każdy z siedmiu zasobów przy „Zbierz” i przy „Obchodzie”, na magu i na rzemieślniku, w obu wielkościach sceny, i ocenił, że żadnych dwóch ruchów nie myli, gdy zasłoni plakietkę i napisy. Prośba o scalenie pokazuje wszystkie ruchy obok siebie, w ruchu, na obu postaciach (D-415). Mariusz może je obejrzeć, ale scalenie na jego słowo nie czeka: ruch da się poprawić później.
- Agent obejrzał „Obchód” na mapie z sześcioma zasobami i przy palącym się ognisku oraz atak zwierzęcia w chwili, gdy postać jest po drugiej stronie rekwizytu.

### Questions to settle

Q1 i Q2 dotyczą tego, jak gra ma się czuć. Przyjęto je tymczasowo na zlecenie nocne; to nie są decyzje Mariusza.

- Q1. Jak postać chodzi przy „Obchodzie”?
  - Answer: między dwoma miejscami, po obu stronach rekwizytu, po każdym powtórzeniu ruchu. Może przy tym na chwilę zasłonić sąsiedni rekwizyt albo ognisko.
  - Not chosen:
    - b) kilka małych kroków po tej samej stronie rekwizytu — niczego nie zasłania, ale przy 1× łatwo wziąć to za „Zbierz”
    - c) dookoła, także za rekwizytem — najbliżej słowa „obchód”, ale postać za rekwizytem musiałaby być rysowana w głębi, za nim, czego scena dziś nie robi; więcej kodu i zderzeń z krajobrazami
    - d) druga strona tylko tam, gdzie jest wolne miejsce — nic nie jest zasłaniane, ale przy patyku, kamieniu, grzybie, mchu i włóknie miejsca nie ma, więc „Obchód” wyglądałby różnie przy różnych zasobach
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza
- Q2. Czym różnią się ruchy siedmiu zasobów?
  - Answer: całym ciałem — wysokością (stoi, schyla się, kuca, klęczy), liczbą rąk i rytmem — jak w *To do* 1.
  - Not chosen:
    - b) jedno schylanie, a różni się tylko praca rąk — mniej pracy, ale ręka ma w scenie kilka punktów i na telefonie różnicy nie widać
    - c) dwa ruchy, „z ziemi” i „z krzaka”, a resztę mówi rekwizyt — najtaniej, ale przeczy celowi zadania i definicji, według której każdy zasób ma własny ruch
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza
- Q3. Co z dzisiejszym arkuszem schylania maga i rzemieślnika, którego po tej zmianie nie używa żadna czynność?
  - Answer: arkusze na razie zostają, nieużywane, a usuwa je małe osobne zadanie po scaleniu zadań 3, 8 i 9. Koszt, przyjęty: do tego czasu gra wczytuje dwa obrazki, których nic nie pokazuje.
  - Not chosen:
    - b) usunąć w tym zadaniu — zmiana w materiałach i skryptach obu postaci, stronie przeglądu, `README.md` i testach, zderzenie z krajobrazami w kilku plikach, a zadanie 8 nie może już użyć arkusza
    - zostawić na stałe — gra zawsze wczytuje dwa niewidoczne obrazki, a gdyby któryś się nie wczytał, nie ma całej sceny
  - Source: doradca dnia za Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „3 a”
- Q4. Jak wpisać do spisu decyzji zdanie o rytmie ruchu poza walką? Zdanie z definicji przeczy D-710, według której ruch, który się nie powtarza, przyspiesza i mieści się w krótszym czasie. (pytanie zadania 8, wspólne, bo zdanie wpisuje to z zadań 7 i 8, które scala się pierwsze)
  - Answer: „Outside a fight a movement that repeats keeps its own beat at every pace, so at a faster pace it may be cut short, show as a glimpse or not show at all.” Definicja przejmie to zdanie przy swojej następnej zmianie.
  - Not chosen:
    - b) zdanie z definicji bez zmian, a „Załóż” jako ruch, który się powtarza — definicja zostaje, ale w krótkiej turze walki „Załóż” urwie się w połowie, a zdanie dalej przeczy D-710
  - Source: doradca dnia za Mariusza, 2026-12-24, jeszcze niepotwierdzone przez Mariusza: „4 a”

## Context

- Definicja: `definicja_projektu_5_loop2.md`, sha256 b08713b34bcd, odcisk 6bef9e63. Kod czytany na `main` 7abc3c23 i porównany z 6f6a61a5, a zadanie 3 na gałęzi `task/krajobrazy-map` f1462047.
- **Od czego cykl rusza:** od `main` 6f6a61a5 albo nowszego. Nic nie musi scalić się przedtem. Cykl może iść obok zadań 3, 6, 8 i 15.
- **Co daje się zrobić danymi, a co wymaga kodu.** Siedem ruchów to same dane: wiersze `MOVEMENTS` i `PLAYS` z polem `targets`. Chodzenie przy „Obchodzie” wymaga kodu sceny:
  - `shift` w opisie ruchu przesuwa tylko obrazki postaci, a poświata, plakietka i miejsce zwierzęcia zostałyby w starym miejscu; ruch nie umie też odwrócić postaci w połowie;
  - miejsce postaci liczy `characterX` w `src/browser/view/scene-timeline.ts`, a w pamięci sceny (`src/browser/view/scene-memory.ts`) trzyma je `shown.x`, z którego korzystają zwierzę, spotkana postać, upadek i koniec lotu ikony;
  - stronę, w którą patrzy postać, `propSide` w `scene-gathering.ts` bierze z danych rekwizytu, jedną na zasób.
- Miejsca, w których łatwo o przeskok:
  - `mageMoved` nie zaczyna przejścia, gdy nowa czynność prowadzi do tego samego `x`; „Zbierz” po „Obchodzie” tego samego zasobu przeskoczyłby więc na dzisiejsze miejsce;
  - `doingAfter` pozwala ruchowi trwać przez dwie kolejne czynności, które go używają (`goesOn`), więc „Obchód” zaraz po „Zbierz” liczyłby chodzenie od początku „Zbierz”.
- Pliki wspólne z zadaniem 3: `scene-timeline.ts` i `scene-memory.ts`, w innych funkcjach (tam odcień światła), oraz `drawings-page.tsx`, gdy to zadanie usuwa ruch próbny. Kto scala jako drugi, dołącza `main`, zachowuje obie części, powtarza testy i ogląda ruchy na nowych krajobrazach.
- Pliki wspólne z zadaniem 8: strona, w którą patrzy postać — `propSide` w `scene-gathering.ts`, `facingAfter` w `scene-memory.ts` i `characterThing` w `scene-timeline.ts`. Kształt tych danych ustala to zadanie, a 8 go rozszerza, z jego gałęzi albo z `main`; gdy 8 scala się pierwsze, to zadanie bierze kształt z 8.
- Dane ruchów stoją we własnym pliku `src/browser/sim/data/movements-gathering.ts`, dołączonym do `MOVEMENTS` i `PLAYS`, żeby zadania 6, 7 i 8 się nie zderzały. Nowy plik danych dostaje wiersz w tabeli `guidelines/coding-content-data.md`.
- Drugie strony rekwizytów, policzone z `SCENE_PROPS` i szerokości stojącej postaci (kolumny 20–44 klatki), nieobejrzane:
  - zioło i jagoda: miejsce jest wolne;
  - patyk: postać staje przed kamieniami; kamień: przed lewą połową ogniska; grzyb: przed krzakiem; mech: przed trawą;
  - włókno: trawa stoi 17 punktów od lewego brzegu, a kępa ma 18 punktów szerokości. Stojąca postać dosunięta do brzegu kadru zasłania około 8 z nich, a gdy doliczyć zasięg ruchu, tak szeroki jak przy dzisiejszym schylaniu, około 12. Cykl mierzy to na prawdziwej pozie; przy silnym mrozie szron zakryje część postaci.
- Czas: przy 1× „Zbierz” trwa 10 s, a „Obchód” 40 s; przy 16× 0,6 s i 2,5 s. Definicja przyjmuje, że przy przyspieszeniu ruch może mignąć albo zniknąć.
- Rysunków maga i rzemieślnika, które wybrał Mariusz, cykl nie zmienia bez niego. Nowy ruch albo brakującą pozę wolno dorysować bez pytania, a prośba o scalenie pokazuje je w ruchu (dziennik planu, 2026-12-23; D-415).
- Zadanie 15 podmienia potem patyki, krzak i mech; kto scala jako drugi, sprawdza ruch przy wybranym rekwizycie (dziennik planu, 2026-12-23).
- Zadanie nie ma zaległych ruchów po projekcie 3: żadna pozycja „zaległy ruch:” w dzienniku planu nie wskazuje zadania 7.
- Każde scalenie do `main` od razu aktualizuje grę na serwerze (dziennik planu, 2026-12-23).
- Nowe decyzje, gdyby były potrzebne, dostają numery od D-850 do D-869.
- Wytyczne: `guidelines/coding.md`, `coding-content-data.md`, `coding-browser-module.md`, `testing.md` i `styleguide-browser-view.md` w tym samym katalogu, `src/browser/AGENTS.md` oraz skill `loop2-scene-art`, sekcja „Movements”.

## Questions carried to cycle

- Gdzie w danych stoi drugie miejsce przy rekwizycie i skąd scena wie, że czynność chodzi. Wiąże D-18: bez wyjątku dla „Obchodu” z nazwy w kodzie sceny.
- Czy miejsce postaci w trakcie „Obchodu” liczy się z czasu, czy zapisuje je pamięć sceny. Wiąże *To do* 3 oraz to, że ta sama chwila zapytana dwa razy daje ten sam obraz (D-316).
- Jak długie są ruchy. Wskazówka: przy 4× „Zbierz” trwa 2,5 s razem z dojściem, więc ruch do około 1,8 s pokaże się tam choć raz w całości.

## Human actions

none

## Decisions in play

Obecne brzmienia są z `foundations/decisions.md` na `main` 6f6a61a5, a brzmienia z definicji z *Projected foundation changes*, odcisk 6bef9e63.

### Co to zadanie wpisuje

#### D-364 — How does the mage show a gathering?

Dziś: „While the mage gathers, with „Zbierz” or „Obchód”, it bends in a loop through the whole action, from the moment it stands at the place of the action to its end, at the fixed beat of the scene's frames. […]” Zadanie zastępuje całość brzmieniem z definicji i kończy ten wpis:

> While the character gathers, with „Zbierz” or „Obchód”, it repeats the movement of the resource the target names, from the moment it stands at the prop to the end of the action, at a beat that does not follow the pace, facing the prop, and with „Obchód” it walks between the repeats to another spot around the prop. The movement is a continuing occupation of the character and no effect of an ordinary event, so the limit of D-317 does not bind it.

#### D-720 — How does the scene show what the character does?

Na `main` stoi tylko zdanie o rekwizycie zasobu. Zadanie dopisuje z definicji („(new) — How does the scene show what the character does?”) część o zasobach; resztę wpisują zadania 6, 8, 9 i 16:

> „Zbierz” and „Obchód” by the movement and the prop of the resource they gather, where „Obchód” also walks between spots around the prop and „Zbierz” stays at it, so that a player who reads no word tells one action from another at 1×. The game's data name […] the movement and the prop of each resource […]

Zdanie definicji o rytmie zastępuje brzmienie z Q4:

> Outside a fight a movement that repeats keeps its own beat at every pace, so at a faster pace it may be cut short, show as a glimpse or not show at all.

To zdanie wpisuje to z zadań 7 i 8, które scala się pierwsze.

#### scene-picture-coverage

Na `main`: „Every resource that the game's data hold names in those data a picture for the scene that no other of them names.” Obrazem był dotąd sam rekwizyt; zadanie dokłada własny ruch zasobu i test z *To do* 4.

#### D-317 — How long do the scene's effects last?

Zadanie zmienia przykład „such as bending through a gathering” na brzmienie z definicji „such as the movement of a gathering”. Z ostatniego akapitu definicji wpisuje, jeśli nie zrobiło tego wcześniej zadanie 6 albo 8, że przy ograniczonym ruchu „the movements of the actions […] stand still as pictures”. Zdania o pogodzie wpisuje zadanie 3, o walce zadanie 6.

#### D-710 — How is a character's movement described?

Dziś: „The movements that the sheets of an archetype hold — standing, running, bending and dying — stay on those sheets.” Zbieranie przestaje korzystać z arkusza schylania, więc zadanie dopisuje tu, że zbieranie każdego zasobu jest opisane w danych. Arkusze schylania zostają (Q3).

#### D-540 — Which figure does the scene show?

Reguła zostaje. Przykład „bends there in the frames of its own sheet” i słowo „working” w opisie testów, „the frames of standing, running, working and dying that the data of its archetype name”, mają mówić to, co jest prawdą po tym zadaniu: rzemieślnik zbiera ruchem z opisu, złożonym z jego własnych części, a jego arkusz schylania stoi w danych nieużywany (Q3).

### Wpisy, które plan daje temu zadaniu do domknięcia, a w których nic nie zostało

- **D-318**, **D-365** i **D-366**: zdania z definicji stoją już na `main` od zadania 14; D-318 ma ponadto „Skrzesaj — ognisko” i tak zostaje. Cykl sprawdza tylko, czy przykłady i opisy testów zgadzają się z chodzeniem przy „Obchodzie”.
- **D-316**: zdanie o rekwizytach stoi na `main`. Zostały zdania o walce, które wpisuje zadanie 6, i o odcieniu światła, które usuwa zadanie 3. To zadanie ich nie rusza, także gdy scala się przed nimi.
- **D-271**: nic do wpisania. Zdanie o ruchu dorysowanym do postaci z paczki straciło przedmiot, bo wszystkie postacie i zwierzęta w grze są już własne.

### Czego to zadanie się trzyma

- D-18: „A new movement of a character is added by a change of data alone, with no exception for one action in the code of the scene.”
- D-319: „The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms, at every pace, as a movement of the character and no effect of an ordinary event.”
- D-349: „[…] the characters, the creatures, the campfire and the props keep equal pixels.”
- D-415: „A movement drawn for a character or a creature whose drawing the human chose enters the game without asking the human again; the request of the change shows it in motion, and the human may have it changed.”
- D-532: „The scene also draws from where a thing it draws stands and how far its movement has gone […]”
- D-600: „The page shows everything the game's data give the scene to draw […]”; nowe ruchy strona pokazuje sama.
- D-710: „Given less time than its length, the whole movement goes faster, and given more it goes no slower; one that does not repeat stands on its last image for as long as what the character does goes on. A described movement keeps the rhythm of its description, on the way too, in place of the beat of 160 ms (D-319), and that rhythm follows no pace, except that a described movement that does not repeat fits into a shorter time of what the character does; there this decision prevails over D-316 and D-319.” Ruchy zbierania się powtarzają, więc wyjątek ich nie dotyczy.
- D-711: „The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone, and the figure is one for its shadow, for the glow of Otulina and for the badge over its head.”

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-24

Oba wiersze to propozycje agenta, które przyjął doradca dnia za Mariusza, 2026-12-24: „5 a, przyjmuję wszystkie siedem zdań”. Mariusz ich jeszcze nie potwierdził.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Przy „Obchodzie” postać po każdym powtórzeniu ruchu przechodzi na drugą stronę rekwizytu i może wtedy zasłonić sąsiedni rekwizyt albo ognisko. | sentence of D-364 | Q1, droga przyjęta tymczasowo | Definicja mówi tylko „another spot around the prop”; cykl wybrałby kilka kroków obok albo przesuwał rekwizyty, żeby nic się nie zasłaniało. |
| 2 | Zbieranie jest opisane w danych jak każdy inny ruch i nie korzysta z arkusza schylania. | sentence of D-710 | *To do* 1; Q3 | Zostawiłby zdanie, że schylanie zostaje na arkuszach, i opis ruchu mchu albo patyka by mu przeczył. |

## Out of scope

- Ruchy walki i zwierząt: zadanie 6. Ruchy pozostałych czynności: zadanie 8. Ubrania, tarcza i nosidło: zadanie 9, które scala się po tym i sprawdza ubrania na tych ruchach. Broń w ręce: zadanie 16.
- Nowe rysunki rekwizytów i ich następcy: zadanie 15. Ruch albo drżenie rekwizytu przy zbieraniu.
- Usunięcie arkuszy schylania: małe osobne zadanie po scaleniu 3, 8 i 9 (Q3).
- Zmiana czasu, szans i wyniku zbierania.
