---
title: "Wybór rzeczy w regule — rzeczy w nazwanych rodzajach i szukanie po nazwie"
status: draft
created: 2026-12-27
updated: 2026-12-28
tags: [zadanie]
related: the project, its plan, its definition and a later task in the author's private backlog
---

# Wybór rzeczy w regule — rzeczy w nazwanych rodzajach i szukanie po nazwie

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — wybor-rzeczy-w-regule
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 2): „Gracz, który wybiera w panelu reguły rzecz do czynności albo do warunku spośród więcej niż 8 rzeczy, widzi je w nazwanych rodzajach (jedzenie, broń, narzędzia, ubrania i inne) i znajduje po wpisaniu fragmentu nazwy, także na telefonie; krótszy wybór zostaje jedną listą, a każda wytwarzana rzecz dalej ma własną regułę „Wytwórz”.”
- Dziś wybór rzeczy to jedna lista w kolejności danych gry: „Wytwórz” ma do 21 rzeczy, a „Wyrzuć” i warunek „Zapas” do 32.

### To do

1. Każda rzecz w danych gry ma dokładnie jeden rodzaj. Rodzaje stoją w tej kolejności, a rzeczy w rodzaju w kolejności danych.

   | Rodzaj | Rzeczy |
   |---|---|
   | Jedzenie | jagoda, suszona jagoda, grzyb |
   | Leczenie | opatrunek, okład z ziół |
   | Broń | tłuk, kamienny nóż, włócznia, nóż z kła, miecz |
   | Narzędzia | pochodnia, toporek, krzesiwo, kilof, osełka, a gdy wejdzie, żelazny kilof |
   | Ubrania i osłony | czapka z włókna, kaftan z włókna, nogawice z włókna, kaftan ze skóry, kaftan z futra, tarcza ze skóry, nosidło ze skóry, a gdy wejdzie, napierśnik |
   | Materiały i opał | patyk, mech, włókno, kamień, sznur, szczapa, zioło, skóra wilka, kieł wilka, futro niedźwiedzia, ruda |

2. Wybór rzeczy w panelu reguły pokazuje pole „szukaj rzeczy”, pod nim nazwy rodzajów w rzędzie, a pod nimi rzeczy jednego rodzaju.
   - Po otwarciu widać rodzaj rzeczy, którą reguła ma. Po zmianie czynności albo rodzaju warunku znów widać rodzaj rzeczy, którą reguła wtedy ma, a pole jest puste.
   - Kliknięcie nazwy rodzaju pokazuje jego rzeczy i nie zmienia reguły.
   - Rodzaj, z którego wybór nie ma żadnej rzeczy, nie ma nazwy w rzędzie.
   - Działa tak przy każdej czynności i każdym warunku, które biorą rzecz, w programie na mapę i obozowym, na komputerze i na telefonie.
3. Pole i rodzaje stoją tylko wtedy, gdy wybór ma więcej niż 8 rzeczy, licząc też szare; wpisany tekst tej liczby nie zmienia. Krótszy wybór zostaje jak dziś.
4. Wpisany tekst zostawia rzeczy ze wszystkich rodzajów tego wyboru, których nazwa go zawiera.
   - Szukanie patrzy tylko na nazwę rzeczy, nie na składniki ani objaśnienie, i pomija wielkość liter oraz spacje na brzegach.
   - Gdy pole ma tekst, żaden rodzaj nie jest zaznaczony, a kliknięcie rodzaju czyści pole i pokazuje jego rzeczy. Gdy gracz sam skasuje tekst, widać rodzaj rzeczy, którą reguła ma teraz.
   - Bez wyniku stoi „Nic nie pasuje do „{zapytanie}”.”.
   - Pole nie dostaje samo kursora po otwarciu wyboru, więc na telefonie klawiatura nie wyskakuje.
5. Szukanie rzeczy w regule i szukanie na ekranie Mapy nie odróżniają polskich liter od zwykłych, także „ł” od „l”: „wlocz” znajduje „Włócznia”.
6. Rzeczy, których teraz nie można wybrać, stoją szare z powodem jak dziś, także w wynikach szukania.

### Acceptance criteria

- Test sprawdza, że „wlocz” znajduje „Włócznia”, bo zwykłe usuwanie znaków diakrytycznych nie zamienia „ł” na „l”.
- Rzecz dodana do danych gry bez rodzaju nie przechodzi sprawdzeń repozytorium.

### Questions to settle

- 1. Jak pokazać rodzaje: jeden naraz czy wszystkie pod nagłówkami?
  - Answer: a) nazwy rodzajów w rzędzie i pod nimi rzeczy jednego rodzaju. Słaby punkt: rzecz z innego rodzaju wymaga najpierw kliknięcia jego nazwy albo szukania.
  - Not chosen:
    - b) wszystkie rodzaje naraz pod nagłówkami — panel „Wytwórz” na telefonie ma ok. 2850 px wobec ok. 1470 px w a) i 2550 px dziś
  - Source: Mariusz, 2026-12-28: „1. a”
- 2. Czy rodzaje i szukanie stoją także przy krótkim wyborze, np. „Zjedz” z 3 rzeczami?
  - Answer: a) tylko powyżej 8 rzeczy; krótszy wybór zostaje jedną listą. Zmieniło to cel w planie i przyjętą definicję, którą Mariusz przyjął ponownie.
  - Not chosen:
    - b) wszędzie — szukanie i jeden rodzaj stoją nad 3 rzeczami
  - Source: Mariusz, 2026-12-28: „2. a”
- 3. Jakie są rodzaje i gdzie leży każda rzecz?
  - Answer: a) sześć rodzajów z tabeli w punkcie 1 *To do*. Słaby punkt: patyk jest też bronią, a stoi w materiałach; tarczę ktoś może szukać w „Broni”.
  - Not chosen:
    - b) cztery rodzaje z celu i „Inne” na resztę — w „Inne” ląduje 13 rzeczy, od sznura po opatrunek
  - Source: doradca dnia za Mariusza, 2026-12-27: „3 a”; niepotwierdzone przez Mariusza
- 4. Czy szukanie bez polskich liter też znajduje rzecz („wlocz” → „Włócznia”)?
  - Answer: a) tak, i tak samo na ekranie Mapy; obejmuje też „ł” i „Ł”. Słaby punkt: zadanie rusza ekran Mapy, którego jego cel nie obejmuje.
  - Not chosen:
    - b) tylko w regule — dwa pola szukania działają różnie
    - c) nie, jak dziś na Mapach — kto pisze bez polskich liter, dostaje „Nic nie pasuje”
  - Source: doradca dnia za Mariusza, 2026-12-27: „4 a”; „porównywanie bez polskich liter obejmuje też „ł” i „Ł” […] Test ma to sprawdzać na „wlocz” → „Włócznia”.”; niepotwierdzone przez Mariusza
- 5. Co poza lepszym wyborem rzeczy pomaga czytać długi program?
  - Answer: a) nic więcej teraz: grupy reguł mają nazwy, dają się zwijać i kopiować. Słaby punkt: zadanie skraca wybór, a nie listę reguł.
  - Not chosen:
    - b) „Zwiń wszystkie” i „Rozwiń wszystkie” nad listą — stała kontrolka, która w programie z jedną grupą nic nie daje
    - c) szukanie rzeczy na liście reguł — osobny kawałek pracy: numeracja, przeciąganie i grupy przy ukrytych regułach
  - Source: doradca dnia za Mariusza, 2026-12-27: „5 a”; niepotwierdzone przez Mariusza
- 6. Jak zachowuje się szukanie i czego zadanie nie rusza?
  - Answer: punkty 4 i 6 *To do*, zakres z ostatniego podpunktu punktu 2 oraz pierwszy wpis *Out of scope*.
  - Source: doradca dnia za Mariusza, 2026-12-27: „cała lista „przyjmuję bez pytania””; niepotwierdzone przez Mariusza
- 7. Który rodzaj widać, gdy gracz skasuje wpisany tekst sam, bez kliknięcia rodzaju?
  - Answer: a) rodzaj rzeczy, którą reguła ma teraz. Słaby punkt: kto tylko szukał i nic nie wybrał, traci rodzaj, który oglądał, i musi go kliknąć jeszcze raz.
  - Not chosen:
    - b) rodzaj oglądany przed szukaniem — rzecz wybrana z wyników może zniknąć z widoku
  - Source: doradca dnia za Mariusza, 2026-12-28: „1 a”; niepotwierdzone przez Mariusza

## Context

- Cykl rusza po scaleniu pieca (`task/piec-rzemieslnika`, dodaje miecz do danych rzeczy) i programów obozowych (`task/programy-obozowe`, zmienia te same pliki wyboru).
- Makiety, poza gitem: `.runs/project-refinement/wybor-rzeczy/ of the main checkout, outside git`, pliki `telefon-wybor.png`, `telefon-zapas-i-krotki.png`, `komputer-wybor.png`, `komputer-zapas-i-krotki.png`.
- Stan kodu czytany na `main` przy db66b5da: wybór rysuje `src/browser/view/rule-pick.tsx`, a jego dane dają `src/browser/view/rule-picks.ts` i `src/browser/view/item-target-pick.ts`; rzeczy stoją w `src/browser/sim/data/items.ts`.
- Że szukanie na Mapach nie zrównuje polskich liter, mówi dziś przewodnik wyglądu, `guidelines/styleguide-browser-view.md`, sekcja „The screen Mapy”, zdanie „nie zrównuje polskich liter („ł” nie znajduje „l”)”; to zdanie się zmienia.
- Zadanie nie zmienia mapy ani liczb gry, więc według `AGENTS.md` nie wymaga pomiaru balansu przed scaleniem.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja of project 6, odcisk 4e34c308. Zadanie realizuje i zapisuje w całości dwa pierwsze wpisy; ich odrzucone drogi bierze też z *Not chosen* pytań 1 i 2.

- (new) — How does the pick of a thing in the rule panel group the things?
  > Where an action or a condition of a rule takes a thing as its target and the pick shows more than eight things, the greyed ones counted, the pick sets them in named groups by kind, such as food, weapons, tools and clothing; a shorter pick stands as one list. Each thing made keeps a rule „Wytwórz” of its own.
- D-299 — Does the pick of the rule panel hold a search or a row of recent picks? — zmienia się. Dziś: „The pick of the rule panel holds no search field and no row of recent picks.” Tekst z definicji:
  > The pick of a thing in the rule panel holds a search field where it shows more than eight things, the greyed ones counted, and none where it shows eight or fewer; the picks of an action and of a condition hold none, and no pick of the rule panel holds a row of recent picks.
  - „the picks of an action and of a condition hold none” mówi o komórkach samych czynności i warunków; wybór rzeczy, którą bierze warunek, np. „Zapas”, ma pole.
- D-290: „Each pick shows the names of its groups in a row over the cells of one group at a time, the group of the value the rule holds shown when the pick opens”.
- D-306: „in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read”.
- D-118: rzecz nieodkryta nie stoi w wyborze.
- D-289: „what is discovered but may not be picked stands greyed with its reason”. Bez zmiany, także w wynikach szukania.
- D-325: „The search finds the open maps by a fragment of the name of the map or of a resource”. Zmiana: fragment pasuje też bez polskich liter.

## Settlements to record

Candidates: 7 shown, 6 accepted — 2026-12-28

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Nazwy rodzajów stoją w rzędzie, a pod nimi rzeczy jednego rodzaju, po otwarciu tego, z którego jest rzecz reguły. | decision (zdanie projektowanego wpisu „How does the pick of a thing in the rule panel group the things?”) | pytanie 1, Mariusz | czy pokazać wszystkie rodzaje pod nagłówkami |
| 2 | Każda rzecz ma dokładnie jeden z sześciu rodzajów z tabeli w punkcie 1 *To do*. | data or code: `src/browser/sim/data/items.ts` | pytanie 3, doradca dnia, niepotwierdzone przez Mariusza | rodzaj rzeczy dwuznacznych, jak patyk i tarcza, i rzeczy dodanych później |
| 3 | Szukanie na ekranie Mapy i w wyborze rzeczy nie odróżnia polskich liter od zwykłych, także „ł” od „l”. | sentence of D-325 i sentence of D-299 | pytanie 4, doradca dnia, niepotwierdzone przez Mariusza | czy „wlocz” ma znaleźć „Włócznia” i czy oba pola działają tak samo |
| 4 | Szukanie rzeczy patrzy na samą nazwę i obejmuje wszystkie rodzaje tego wyboru, nie tylko pokazany. | sentence of D-299 | punkt 4 *To do*, pytanie 6; przyjął doradca dnia za Mariusza, 2026-12-28, niepotwierdzone przez Mariusza | czy szukać w pokazanym rodzaju i czy „kamień” ma znaleźć tłuk po składniku |
| 5 | Pole szukania rzeczy nie dostaje samo kursora po otwarciu wyboru, żeby na telefonie nie wyskakiwała klawiatura. | guidelines: styleguide | punkt 4 *To do*, pytanie 6; przyjął doradca dnia za Mariusza, 2026-12-28, niepotwierdzone przez Mariusza | czy ustawić kursor w polu od razu |
| 6 | Gdy gracz sam skasuje tekst szukania, widać rodzaj rzeczy, którą reguła ma teraz. | sentence of D-299 | pytanie 7, doradca dnia, niepotwierdzone przez Mariusza | czy wrócić do rodzaju oglądanego przed szukaniem |

## Out of scope

- Listy „Zabierz” i „Wynieś” planu wyprawy oraz wybór wyposażenia na ekranie Postać: cel mówi o panelu reguły.
- Skracanie samej listy reguł (pytanie 5).
- Jedna reguła z listą zapasów do utrzymania: odrzucona w definicji, punkt 17.
