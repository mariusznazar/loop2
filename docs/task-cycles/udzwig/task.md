---
title: "Udźwig — miejsca w plecaku kupowane w drzewie zbierania"
status: draft
created: 2026-12-29
updated: 2026-12-30
tags: [zadanie]
related: the project's note, its plan, its definition and the task of the carcasses, private notes
---

# Udźwig — miejsca w plecaku kupowane w drzewie zbierania

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — udzwig
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „Każda postać kupuje w drzewie „Zbieranie małych przedmiotów” miejsca w plecaku, po 1 za stopień, najwyżej 8, a ostatnie z nich kosztują wyraźnie więcej zbierania niż pierwsze.”
- Plecak mieści dziś 15 sztuk u każdej postaci i nic, czego postać się uczy, tego nie zmienia, więc gracz nie czuje po nim, że postać rośnie.

### To do

Liczby są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

1. **Gałąź „Mocne plecy”** w „Zbieraniu małych przedmiotów”, od poziomu 5, z 8 stopniami. Poziom 5 wypada po 280 zebraniach, bo postać zaczyna na poziomie 1. Każdy daje +1 miejsce w plecaku: 15 → 23, z nosidłem 28. Ceny stopni: 1, 1, 1, 1, 1, 2, 2, 3 punkty, razem 12.
2. **Progi drzewa.** Siedem dzisiejszych zostaje: 30, 80, 160, 280, 450, 680, 980. Dochodzi osiem: 1350, 1800, 2350, 3000, 3900, 5000, 6300, 7800. Drzewo daje 15 punktów, a kosztuje 23 punkty, więc punkty kupują 65%.
3. **Kupione i cofnięte miejsce** działa od następnego przejścia, a u postaci, której pętla czeka na komplet, od razu. Na mapie, która wygasza „Zbieranie małych przedmiotów”, gałąź nie działa, jak każda inna; dziś takiej mapy nie ma.
4. **Nową wysokość plecaka** czytają wszystkie miejsca, które czytają ją dziś: zbieranie, wydobycie, łup, rzeczy odzyskane w piecu, lista „Zabierz”, „Czekaj na komplet”, liczniki, warunek „Wolne miejsca w plecaku” i ocena programu. Limity map się nie zmieniają.
5. **Postacie w istniejących zapisach** zachowują wprawę i stopnie. Kto ma wprawę powyżej nowych progów, dostaje za nie punkty przy wczytaniu.
6. **Kafelek gałęzi** na ekranach Postać i Wiedza ma opis „Więcej miejsca w plecaku, a nosidło dodaje swoje osobno” i pokazuje cały plecak bez nosidła: „teraz 17 miejsc → po kupnie 18 miejsc”, od 15 bez gałęzi do 23. Liczba odmienia słowo: „22 miejsca”, „23 miejsca”.

### Acceptance criteria

- Przejście postaci bez „Mocnych pleców” daje z tego samego ziarna ten sam przebieg co przed zmianą.
- Dotychczasowe wyniki przyrządu do pomiaru się nie zmieniają: kupuje „Mocne plecy” tylko wtedy, gdy program wzorcowy je nazywa.

### Questions to settle

- 1. Jak rośnie udźwig?
  - Answer: gałęzią w istniejącym drzewie zbierania, 8 stopni po +1 miejsce, kupowanych za punkty, z ostatnimi wyraźnie dłuższymi. Słaby punkt: każda postać dostaje tyle samo, więc archetypy się tym nie różnią.
  - Not chosen:
    - 5 stopni — Mariusz wolał 8.
    - osobne drzewo „Udźwig” z ulepszeniami każdego archetypu — za dużo nowych mechanik naraz; szkic czeka w a private note with a sketch of backpack upgrades.
    - większe nosidło — miejsc nie kupuje się za punkty.
    - 20 miejsc od razu dla wszystkich — nic nie rośnie.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia: „a, tylko nie 5 a 8 odpowiednio wydłuzone przy ostatnich punktach”; wcześniej „kupuje się za punkty”
- 2. Czy progi i ceny z punktów 1 i 2 są dobre?
  - Answer: tak, jako wartości początkowe, razem z poziomem 5, od którego gałąź jest dostępna. Słaby punkt: cztery miejsca można kupić naraz już po ok. 5 dniach, choć za wszystkie punkty z tego czasu.
  - Not chosen:
    - cena 1 za każdy stopień — ósme miejsce wypadałoby już po ok. 22 dniach, więc sama zmiana progów nie wydłuża ostatnich stopni.
  - Source: propozycja autora opisu; przyjął doradca dnia za Mariusza, niepotwierdzone, 2026-12-29
- 3. Co ze Zboczami, które robią się łatwiejsze?
  - Answer: zostają bez zmian do pomiaru w zadaniu 15.
  - Source: doradca dnia za Mariusza, niepotwierdzone, 2026-12-29
- 4. Co mówi kafelek „Mocnych pleców”?
  - Answer: cały plecak: „teraz 17 miejsc → po kupnie 18 miejsc”, z opisem „Więcej miejsca w plecaku, a nosidło dodaje swoje osobno”. Słaby punkt: z nosidłem licznik na mapie pokazuje o 5 więcej niż kafelek.
  - Not chosen:
    - sam przyrost, „teraz 2 miejsca więcej → po kupnie 3 miejsca więcej” — gracz nie widzi, ile mieści plecak, a tekst na kafelku łamie się na dwie linie.
  - Source: doradca dnia za Mariusza, niepotwierdzone, 2026-12-30, „1 b”

## Context

- Tempo, przy 60 udanych zebraniach na dobę postaci, która chodzi w pętli przez całą dobę:

| Miejsce w plecaku | Kto kupuje same miejsca | Kto najpierw kupi „Wprawne oko” (3 stopnie) i „Pełną garść” |
|---|---|---|
| +1, +2, +3, +4 | po 5 dniach | po 16, 23, 30 i 39 dniach |
| +5 | po 8 dniach | po 50 dniach |
| +6 | po 16 dniach | po 83 dniach |
| +7 | po 30 dniach | po 130 dniach |
| +8 | po 65 dniach | nie starczy punktów |

- Skąd 60: tryb `loop` przyrządu, ziarna 1–10, 72 godziny, trzy programy maga na Skraju lasu i w Lesie, postać nowa i z kupionymi „Wprawnym okiem”, „Pełną garścią” i „Zwinnymi palcami”. Średnie z tych 12 pomiarów: od 43 do 78 zebrań na dobę. Ósme miejsce wypada więc między 50. a 91. dniem. Rzemieślnika i kucharza nie mierzono.
- Zbocze każe trzymać 10 kamieni. Zmierzone na 100 ziarnach, jednym programem: 78% przejść przy 15 miejscach, 100% przy 18, 20 i 25. Przy 23 miejscach i na dwóch dalszych Zboczach nie mierzono. Kto kupuje same miejsca, ma +3 już po 5 dniach.
- Sprawdzone na `origin/main`, commit `3d32afc5d`, 2026-12-30: drzewo ma dziś 7 progów i 4 gałęzie z tego opisu, a plecak liczy sztuki.
- Wysokość plecaka liczy jedno miejsce, `backpackCap` w `src/browser/sim/character.ts`; drzewa stoją w `src/browser/sim/data/skills.ts`.
- Próba na kopii: `backpackCap`, które samo czyta kupione stopnie, nie tworzy kółka zależności, a `tests/sim/import-cycles.test.mjs` przechodzi. Funkcje, które podają jej postać bez umiejętności, trzeba uzupełnić: w `extraction.ts`, `furnace.ts`, `game.ts` i `waiting-loop.ts`.
- „Restart” liczy plecak z umiejętności przejścia, które zastępuje, a po śmierci, która zabrała postęp, z tych, które postaci zostały (D-200); `teamAndHolderAtRestart` w `game.ts` podaje dziś same cechy i wyposażenie.
- Warunek „Wolne miejsca w plecaku” przyjmuje liczby od 0 do 50, więc 28 się mieści.
- Po cofnięciu stopnia u postaci, która czeka na komplet, lista „Zabierz” przycina się do niższego plecaka. Nic przy tym nie ginie, bo postać w obozie nie ma nic w plecaku.
- Ocena programu policzona przed kupnem stopnia zostaje, a cofnięcie ją kasuje, jak przy każdej gałęzi (D-463).
- Punkty liczą się z wprawy przy każdym odczycie, więc punkt 5 nie wymaga przeróbki zapisów.
- Przyrząd do pomiaru kupuje tylko gałęzie, które nazywa program albo gracz wzorcowy, i już dziś mieszczą się one w 7 punktach tego drzewa, więc nowe progi niczego mu nie zmieniają.
- Plecak dalej liczy sztuki, a każda rzecz zajmuje jedno miejsce. Słowo „miejsce” stoi już w grze przy nosidle („+5 miejsc w plecaku”) i w warunku „Wolne miejsca w plecaku”.
- Zadanie idzie przed tuszami i przed walką (Mariusz przez doradcę dnia, 2026-12-30, zapis w dzienniku zmian planu). Tusze zależą od tego zadania i dopiero one wprowadzają rzecz, która zajmuje więcej niż jedno miejsce.
- Trudność map z tą gałęzią mierzy zadanie 15 planu, razem z nową walką.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 32dc28f6. Nowe numery D-1280–D-1289 są zarezerwowane dla tego zadania; opis żadnego nie potrzebuje.

- D-64 — What does the backpack's cap count, and what sets its height? — to zadanie zapisuje z brzmienia definicji samą gałąź, a plecak dalej liczy sztuki. Miejsca zamiast sztuk i tuszę za 5 miejsc dopisuje później zadanie `tusze_i_mieso_loop2.md`, które zapisuje pełne brzmienie z definicji. Dziś:
  > The backpack's cap counts the pieces of all items together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn. Carrying capacity is 15 pieces, and the character skill trees have no branch that raises it.
  - Po tym zadaniu:
  > The backpack's cap counts the pieces of all items together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn.
  >
  > The carrying capacity of a new character is 15 pieces, and each rank the character holds of „Mocne plecy”, a branch of „Zbieranie małych przedmiotów”, raises it by 1, over 8 ranks up to 23. The last ranks take clearly more practice than the first.
  - „Verification”: dziś „Mocne plecy” są tam przykładem złamania decyzji, a stały udźwig 15 przykładem zgodnym; oba przykłady się zmieniają. „Rationale” i „Rejected” idą za definicją, bez zdań o tuszy, a z „Rejected” znika powód odrzucenia „Mocnych pleców”.
- D-379, D-495, D-496 — ceny gałęzi, progi drzew i poziomy gałęzi — zmieniają się według punktów 1 i 2.
- D-199 — co ekran Postać mówi o umiejętnościach — zostaje; sam przyrost pokazują tylko gałęzie, które wymienia, a „Mocne plecy” do nich nie należą.
- D-192 — liczba, która działa zawsze, jest cechą postaci, a liczba jednej czynności należy do drzewa — zostaje; cecha rośnie przez gałąź.
- D-376 — „Wolne miejsca w plecaku” — zostaje.
- D-493 — punkty kupują około dwóch trzecich drzewa — zostaje: 15 z 23.
- D-770 — każde drzewo ma gałąź, która nie jest liczbą — zostaje; w tym drzewie jest nią „Obchód”.
- D-191, D-193 — jeden licznik wprawy, jedna czynność daje jeden punkt — zostają.
- D-200 — kiedy działa kupiony stopień — zostaje; jego przykładem jest właśnie stopień, który podnosi udźwig u czekającej postaci.
- D-492 — cofnięcie stopnia — zostaje.
- D-463 — co kasuje zapamiętane oceny programu — zostaje.
- D-120 — wygaszona umiejętność nie daje gałęzi — zostaje.

## Settlements to record

Candidates: 3 shown, 3 accepted — 2026-12-30

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | „Mocne plecy” dają +1 miejsce w plecaku za stopień, a ich 8 stopni kosztuje 1, 1, 1, 1, 1, 2, 2 i 3 punkty | sentence of D-379 | pytania 1 i 2 | czy każdy stopień kosztuje 1 punkt |
| 2 | „Zbieranie małych przedmiotów” daje poziom i punkt także przy wprawie 1350, 1800, 2350, 3000, 3900, 5000, 6300 i 7800 | sentence of D-495 | pytanie 2 | ile progów dołożyć i jak daleko |
| 3 | „Mocne plecy” są dostępne od poziomu 5 | sentence of D-496 | pytanie 2 | poziom, od którego gałąź da się kupić |

## Out of scope

- Ulepszenia plecaka osobne dla każdej postaci (a private note with a sketch of backpack upgrades).
- Zmiana limitów map, Zboczy i pojemności skrzynki.
