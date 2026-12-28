---
title: "Kucharz — spotkanie w „Las — głębiej”, własna postać na scenie i ogień z latarenki od maga"
status: draft
created: 2026-12-28
updated: 2026-12-28
tags: [zadanie]
related: "notes of the project in the author's private backlog"
---

# Kucharz — spotkanie w „Las — głębiej”, własna postać na scenie i ogień z latarenki od maga

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — kucharz
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „Gracz spotyka kucharza na mapie w okolicy „Las — głębiej”, a gdy ma ją już rozwiązaną, widzi w grze, że jest tam kogo spotkać; zakłada postać tego archetypu z własną postacią na scenie i daje jej latarenkę zrobioną przez maga, którą kucharz rozpala ogień na mapie i w obozie, a gra mówi wprost, że kucharz jeszcze nie gotuje.”
- Dziś gra ma dwa archetypy, maga i rzemieślnika, a postać bez energii natury rozpala ogień tylko krzesiwem.

### To do

Liczby są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

1. **Archetyp.** Dochodzi archetyp „Kucharz”, w zdaniach „kucharz”. W danych gry stoi przed rzemieślnikiem, bo gracz spotyka go wcześniej. Nowa postać zaczyna bez rzeczy, jak każda inna. Nie ma energii natury ani czarów. Ma osiem umiejętności przetrwania wspólnych z magiem i rzemieślnikiem: eksplorację, zbieranie małych przedmiotów, wytwarzanie ogniska, jedzenie, opatrywanie małych ran, walkę bronią jednoręczną, kopanie i unik przed ciosem. Nie ma „Krzesania ognia”, więc krzesiwa nie używa.
2. **Spotkanie.** Kucharz stoi na mapie „Las — głębiej”, na kafelku wejścia, tak jak rzemieślnik na Zboczu. Szczeble tej mapy („Las — głębiej II” i dalsze) go nie stawiają. Odsłonięcie kafelka w ręcznym przejściu zatrzymuje grę i daje pasek „Poznano: kucharz”. Graczowi, który ma tę mapę rozwiązaną, a kucharza nie zna, pokazuje to istniejący znak „Ktoś tu jest”; to zadanie własnego znaku nie robi.
3. **Rysunki postaci** (krępy, w żółtej chuście i fartuchu, szkic A). Kucharz ma własny rysunek w każdej warstwie i każdej części ciała, którą mają mag i rzemieślnik, także w każdym ubraniu, tarczy i nosidle, które gra ma w chwili startu cyklu. Mieści się w tej samej klatce i stoi na tej samej linii stóp. Założona czapka zastępuje chustę.
4. **Ikony i nazwa latarenki.** Kucharz: czapka kucharska, `delapouite/chef-toque`. Latarenka: `lorc/lantern-flame`. Obie z game-icons.net, z autorem w „Autorzy grafiki”. Nazwa w grze: „Latarenka”.
5. **Latarenka.** Mag robi ją czynnością „Wytwórz”, na mapie i w obozie, w 10 minut, z 6 patyków, 2 włókien i 40 energii natury. Potrzebuje 40 energii już na początku, a składniki i energia schodzą razem na końcu; gdy w tej chwili czegoś brakuje, latarenka nie powstaje i nic nie schodzi. Żadna dzisiejsza gałąź nie zmienia czasu ani ceny. W obozie brak energii karta i raport podają jako „brak energii natury”. W przejściu mapy rzemieślnik i kucharz widzą ją wśród celów „Wytwórz” wyszarzoną z powodem „robi to mag”. Rośnie od tego „Rzucanie czaru Płomyk”, więc nikt poza magiem jej nie zrobi.
   - Każda latarenka jest osobną sztuką z własnymi minutami, na początku zawsze 360, bez losowania i bez premii za poziom. W skrzynce ma własny kafel, a w jego nazwie i szczegółach stoi „Latarenka — {n}/360 min”; w plecaku widać tylko liczbę sztuk.
   - W przejściu mapy każda latarenka w plecaku traci minutę na każdą minutę gry, czyjkolwiek to plecak, także w walce. Zrobiona w trakcie przejścia traci od następnej minuty. Przy zerze znika, a kronika mówi „Latarenka zgasła”.
   - Latarenka sama nie grzeje. Na listach „Zabierz” i „Wynieś” i przy „Wyrzuć” działa jak krzesiwo: gra bierze tę, która przyszła pierwsza, bez względu na jej minuty (D-474).
6. **Rozpalanie na mapie.** Nowa czynność „Rozpal latarenką — ognisko” w grupie „Ogień”, zaraz po „Skrzesaj”: 5 minut i 2 patyki, które schodzą na końcu, tylko na ognisku na kafelku postaci. Wymaga latarenki w plecaku w chwili startu; zgaśnięcie latarenki w trakcie nie przerywa rozpalania, a napaść przerywa je bez straty patyków. Umie to każda postać bez energii natury, więc też rzemieślnik, a mag nie. Rośnie „Wytwarzanie ogniska”, ale żadna jego gałąź nie zmienia czasu ani liczby patyków. Mag też ma tę umiejętność, więc potrzebny jest osobny warunek: tę czynność umie tylko archetyp bez energii natury. W przejściu mapy mag widzi ją wyszarzoną z powodem „robi to kucharz”; daje to kolejność archetypów z punktu 1, bo powód bierze pierwszy, który czynność umie.
7. **Rozpalanie w obozie.** Ta sama czynność wchodzi do programu obozowego i bierze ze skrzynki latarenkę, która przyszła tam pierwsza (D-474). Na końcu rozpalania, razem z patykami, zabiera jej 60 minut, a gdy zostało mniej, resztę, i latarenka znika bez osobnego komunikatu. Gdy w trakcie zabraknie w skrzynce latarenki, rozpalanie kończy się niczym, jak wytwarzanie bez składników. W skrzynce latarenka nie traci minut od samego leżenia. Ustawienie „zostaw co najmniej N” działa na latarenki jak na krzesiwa, a brak latarenki karta i raport podają jak brak innego narzędzia.
   - Na zamkniętej liście czynności programu obozowego (D-992) stoi zaraz po „Skrzesaj — ognisko”, z opisem „Zapala ognisko w obozie latarenką.”. „Wytwórz — Latarenka” i „Zapas w skrzynce” z latarenką działają tam bez zmiany listy, bo latarenka nie potrzebuje pieca.
   - Program obozowy pisze się bez wskazania postaci, więc wybór nie pokazuje w nim powodu „robi to…”. Regułę, której postać nie umie wykonać, jak rozpalanie latarenką u maga, obóz pomija i sprawdza następną, jak na mapie (D-126).
8. **Odkrycia.** Spotkanie kucharza odsłania latarenkę i „Rozpal latarenką — ognisko”.
   - Rozpalenie ogniska latarenką odsłania „Zasil”, jak „Skrzesaj”, i nie odsłania warunku „Energia natury”.
9. **Zdanie dla gracza.** Dopóki „potrawy kucharza” się nie scalą, pod wyborem archetypu, gdy wybrany jest kucharz, i na jego ekranie Postać nad drzewami umiejętności stoi: „Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.”
10. **Ruch i rekwizyt.** Przy „Rozpal latarenką — ognisko” postać używa istniejącego ruchu krzesania, a w ręce ma własny rysunek latarenki.
11. **Zapis gry i wybór rzeczy.** Gdy w grze jest już zadanie „wybór rzeczy w regule”, latarenka ma rodzaj „Narzędzia”, jak krzesiwo. Latarenki z ich minutami wchodzą do nowej wersji zapisu; starszy zapis przechodzi według D-206.
12. **Przyrząd do pomiaru balansu.** Latarenka i trzeci archetyp nie zmieniają żadnego dotychczasowego wyniku. Pomiaru z kucharzem uczy przyrząd zadanie 5.

### Acceptance criteria

- Przejście na mapie i pomiar programu wzorcowego bez latarenki dają z tego samego ziarna ten sam wynik co przed zmianą.
- W przejściu mapy mag widzi przy „Rozpal latarenką — ognisko” powód „robi to kucharz” i nie może jej wykonać, a rzemieślnik może.
- Wczytany zapis gracza, który rozwiązał „Las — głębiej” przed zmianą, pozwala mu spotkać kucharza w następnym ręcznym przejściu tej mapy.

### Questions to settle

Rozstrzygnięte wcześniej, w planie i definicji:

- Gdzie stoi kucharz?
  - Answer: Na „Las — głębiej”, na kafelku wejścia.
  - Not chosen:
    - „Las — wataha” — da się go minąć.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-26, `plan_projektu_6_loop2.md`
- Która umiejętność rośnie od rozpalania latarenką?
  - Answer: Istniejące „Wytwarzanie ogniska”; latarenki używa tylko postać bez energii natury.
  - Not chosen:
    - Nowe drzewo rozpalania latarenką — trzeba wymyślić gałęzie.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-26, `plan_projektu_6_loop2.md`
- Czy latarenka zużywa się w obozie?
  - Answer: Tak.
  - Not chosen:
    - Nie zużywa się — kucharz ma ogień za darmo i bez końca.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, `praca_w_obozie_loop2.md`, pytanie 2

Odpowiedzi na pytania wysłane do doradcy dnia 2026-12-28. Pełna treść z wariantami: `.runs\project-refinement\kucharz\pytania.md`.

- 1. Jak wygląda kucharz?
  - Answer: a — krępy, w żółtej chuście i fartuchu. Słaby punkt: bez chusty mniej kojarzy się z kuchnią, a ubrania trzeba narysować na szerszą sylwetkę.
  - Not chosen:
    - b — szczupły, w białej czapce kucharskiej — po założeniu czapki z włókna robi się podobny do rzemieślnika.
    - c — z miedzianym garnkiem na plecach i warkoczem — garnek stoi w miejscu nosidła i trzeba go chować.
  - Source: Mariusz, 2026-12-28, przez doradcę dnia, „zgadzam się na rekomendacje”, 1 a
- 2. Które ikony mają kucharz i latarenka i jak latarenka nazywa się w grze?
  - Answer: a — czapka kucharska, latarenka z płomieniem, nazwa „Latarenka”.
  - Not chosen:
    - b — nazwa „Latarenka z płomykiem” — długa, na telefonie może się zawijać.
    - c — inny zestaw ikon z arkusza.
  - Source: Mariusz, 2026-12-28, przez doradcę dnia, „zgadzam się na rekomendacje”, 2 a
- 7. Czy zadanie dzieli się na dwa?
  - Answer: Tak: najpierw „kucharz” (wiersz 4 planu), potem „potrawy kucharza” (wiersz 17). Między scaleniami gra mówi wprost, że kucharz jeszcze nie gotuje.
  - Not chosen:
    - Jedno zadanie — prośba o scalenie łączy rysunki całej postaci, nowy rodzaj przedmiotu, gotowanie, skutki w ciele i obóz, a błąd w potrawach wstrzymuje też postać.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „7 a”
- 8. Ile energii natury kosztuje latarenka?
  - Answer: 40.
  - Not chosen:
    - 20 — prawie bez znaczenia.
    - 80 — na mapie mag zostaje prawie bez czarów, więc latarenki powstaną tylko w obozie.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „8 a”
- 9. Jak latarenka zużywa się w obozie?
  - Answer: Każde rozpalenie zabiera 60 z 360 minut, a gdy zostało mniej, rozpala ostatni raz. Definicja projektu mówi to samo.
  - Not chosen:
    - Traci minuty stale, gdy w obozie jest kucharz — znika po 6 godzinach, także przez noc, w której nic nie robił.
    - Nie traci w obozie nic — kucharz ma ogień za darmo i bez końca.
  - Source: Mariusz, 2026-12-28, przez doradcę dnia, zgoda na zmianę definicji: każde rozpalenie w obozie zabiera latarence 60 z 360 minut
- 10. Kiedy schodzą minuty latarenki na mapie?
  - Answer: W każdej minucie, gdy latarenka jest w plecaku, czyjkolwiek by był.
  - Not chosen:
    - Tylko w plecaku postaci, która umie jej użyć — zasada ma wyjątek.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „10 a”
- 11. Co odsłania latarenkę?
  - Answer: Spotkanie kucharza; w tym zadaniu latarenkę i rozpalanie nią, a gotowanie i potrawy w zadaniu 17.
  - Not chosen:
    - Każda rzecz osobno, po zebraniu składnika — zaraz po spotkaniu nie ma czego gotować.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „11 a”
- 12. Jaką czynnością i co rozpala się latarenką?
  - Answer: Osobną czynnością „Rozpal latarenką — ognisko”, tylko ognisko, 5 minut i 2 patyki.
  - Not chosen:
    - Ta sama czynność także dla patyka i pochodni — definicja mówi tylko o ogniskach.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „12 a”
- 13. Kto używa latarenki, a kto krzesiwa?
  - Answer: Latarenki każda postać bez energii natury, krzesiwa tylko rzemieślnik.
  - Not chosen:
    - Kucharz używa też krzesiwa — po spotkaniu rzemieślnika latarenka przestaje być potrzebna.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „13 a”
- 14. Co rozwija mag, robiąc latarenkę?
  - Answer: „Rzucanie czaru Płomyk”.
  - Not chosen:
    - „Wytwarzanie ogniska” — mają je wszyscy, więc potrzebny byłby osobny zakaz dla rzemieślnika i kucharza.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „14 a”
- 17. Co w tym zadaniu robi się z przyrządem do pomiaru balansu?
  - Answer: Tylko tyle, żeby dotychczasowe wyniki się nie zmieniły.
  - Not chosen:
    - Całość tutaj — nie ma jeszcze mapy kucharza, na której dałoby się to sprawdzić.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „17 a”

## Context

- Zależy od `praca_w_obozie_loop2.md`, której w grze jeszcze nie ma, więc wszystko o pracy w obozie opiera się na jej opisie.
- Programy obozowe są w grze (PR 281, e93e1c49, zapis wersji 35) i opis jest z nimi sprawdzony. Czynności programu obozowego stoją w `CAMP_ACTIONS` w `src/browser/sim/data/camp-programs.ts`. Numer wersji zapisu bierze się o jeden wyższy od tego na `main` przy scalaniu.
- Szkice postaci: `.runs\project-refinement\kucharz\postac-do-wyboru.png`, pojedyncze obrazki `kucharz-A.png`, `kucharz-B.png`, `kucharz-C.png` i ich siatki w `cooks.py` obok. To tylko stojąca postać; części ciała i ubrania trzeba dorysować. Ikony: `ikony-do-wyboru.png`, pliki SVG w `ic\`.
- Wzorem rysowania i podłączania postaci jest rzemieślnik: `assets/sprite-sources/craftsman/`, `scripts/craftsman-sprites.mjs`, a wzorem spotkania `spotkanie_rzemieslnika_loop2.md`.
- Wzorem rozpalania i rzeczy brana z plecaka jest krzesiwo: wiersz `flint` w `src/browser/sim/data/items.ts` i `flintCampfire` w `src/browser/sim/data/actions.ts`.
- Praca w obozie niczego nie odkrywa, dlatego rozpalanie odsłania samo spotkanie, a nie pierwsza zrobiona latarenka, jak przy krzesiwie.
- `balance/craftwork.mjs`: `isCraftsmanThing` uznaje za rzecz rzemieślnika każdą, której któryś archetyp nie umie zrobić, więc objęłaby latarenkę. `givenTo` daje kamień na krzesiwo każdej postaci bez energii natury, gdy żadna wcześniejsza mapa nie ma kamienia, więc na takich mapach też kucharzowi. `existsOnMap` dla rzeczy, którą robi tylko mag, szuka mapy spotkania maga, a takiej nie ma, więc rzuci błędem, gdy latarenka trafi na listę programu; to praca dla zadania 5.
- Pomiar 2026-12-28 (stan db66b5da, mapa `forestDeep`, program `forestDeepBest`, 60 losowań): 55 rozwiązanych, mediana 620 minut gry. 360 minut latarenki to ponad połowa takiego przejścia.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 4e34c308.

- D-560 — How does a character with no nature energy light a fire? — zapisuje to zadanie:
  > A character whose archetype has no nature energy lights a campfire and a thing to light with a flint from its backpack, which the craftsman makes, or lights a campfire with the lantern of the mage, in place of the nature energy the mage's lighting takes (D-63), and the mage lights with nature energy as before. Making a campfire, feeding it and the other actions of the campfire stay open to every archetype whose predispositions hold the skill of the campfire.
  >
  > The lighting with a flint is two actions of the group „Ogień” (D-290), „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}”, whose targets are the things to light of the game's data. Both grow „Krzesanie ognia”, the fourth character skill of the craftsman, which has a tree of its own.
  >
  > Both are carried out outside combat, on the tile of the character, and last 5 game minutes, less what the branches of the tree (D-562) and the flint (D-469) take off. Each uses up the pieces that „Zapal” with the same target uses up and one use of the flint; the pieces and the use leave together when the lighting finishes, and a lighting an attack interrupts takes neither. With no flint in the backpack neither is carried out.
  - Zdania o krzesiwie i o dokładaniu, które wcześniej zmienia praca w obozie (krzesiwo także ze skrzynki, dokładać może każda postać), zostają w jej brzmieniu.
- (new) — What does the mage's lantern give, and what uses it up? — zapisuje to zadanie:
  > The lantern is a thing the mage makes for 6 sticks, 2 fibres and nature energy, and with which a character that has no nature energy lights campfires while it has minutes left. It starts with 360 minutes, of which each game minute of a map run that carries it takes one.
  >
  > Lying in the chest it loses none, and each lighting of the common campfire of the camp with it takes 60, or all it has left where that is less. These numbers are a start and no requirement of the game.
- (new) — What does a character at the camp do, and what stops its work? — całość zapisuje zadanie 11; to zadanie dodaje do rozpalania ogniska latarenkę.
- D-992 — Which actions and conditions does a camp program hold? — zmienia się: na listę czynności wchodzi „Rozpal latarenką — ognisko”, po „Skrzesaj — ognisko”. Dziś:
  > A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Zasil” and „Wytwórz”, that one with every thing that needs no furnace, and only the conditions „Zawsze”, „Sytość”, „Energia natury”, the stock and „Czas palenia ogniska”, with their directions and joined as in a map program; the program check refuses every other.
- D-126 — reguła spoza umiejętności postaci jest pomijana — zostaje, także w obozie.
- D-541, D-542, D-543 — spotkanie archetypu, mapa spotkania i ikona na kafelku — zostają.
- D-121 — co odsłania czynności i rzeczy — zmienia się: spotkanie kucharza odsłania latarenkę i rozpalanie nią, a rozpalenie nią odsłania „Zasil”.
- D-290 — grupy w panelu reguły — zmienia się: „Rozpal latarenką — ognisko” w grupie „Ogień”, po „Skrzesaj”.
- D-451 — czynność bierze rzecz z plecaka — zmienia się: dziś „No other action uses such a piece of the backpack”; dochodzi latarenka.
- D-474 — która sztuka idzie pierwsza — zostaje i obejmuje latarenki, także w obozie.
- D-310 — powód „robi to {archetyp}” — zostaje.
- D-467, D-469, D-471 — rzeczy trzymane w sztukach i ich słowa — zmieniają się: dochodzi latarenka z minutami, bez losowania.
- D-479 — Which character skill do the making and the use of an item grow? — zmienia się: zrobienie latarenki rozwija „Rzucanie czaru Płomyk”.
- D-711, D-720 — ruch i rekwizyt czynności — zostają; nowa czynność dostaje istniejący ruch.
- D-27, D-271, D-601 — ikony i własne rysunki wybiera człowiek — zostają.
- D-206 — starsze zapisy — zostaje.
- D-438, D-477, D-982 — przyrząd do pomiaru balansu — zostają.

## Settlements to record

Candidates: 3 shown, 3 accepted — 2026-12-28

Wiersze przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Latarenki używa każda postać bez energii natury, a krzesiwa tylko rzemieślnik. | sentence of D-560 | pytanie 13 | czy kucharz krzesze też krzesiwem |
| 2 | Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. | sentence of D-479 | pytanie 14 | „Wytwarzanie ogniska”, jak przy pochodni, i osobny zakaz dla innych |
| 3 | Spotkanie kucharza odsłania latarenkę i rozpalanie nią. | sentence of D-121 | pytanie 11 | odsłanianie pierwszą zrobioną latarenką, jak przy krzesiwie |

## Out of scope

- Gotowanie, potrawy i własne drzewo kucharza (`potrawy_kucharza_loop2.md`).
- Rozpalanie latarenką patyka i pochodni.
- Mapy kucharza (zadanie 5), oprawianie zwierząt (6), kuchnia (9), pełny pomiar map (15).
