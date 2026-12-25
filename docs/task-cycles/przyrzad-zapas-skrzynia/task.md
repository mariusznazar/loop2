---
title: "loop2: pomiar map wynosi do skrzyni tylko to, czego brakuje w zapasie"
status: draft
created: 2026-12-25
updated: 2026-12-25
tags: [zadanie]
related: "the project note in the author's private notes"
---

## Po co to

- **Jak jest dziś:** narzędzie, które sprawdza, czy mapy są dobrze wyważone, rozgrywa je gotowymi programami postaci. Część tych programów potrzebuje tłuka, broni robionej z rzeczy z kilku map. Narzędzie zbiera te rzeczy do skrzyni, ale skrzynia zapycha się skórami i kłami, zanim trafią do niej patyki. Program gra wtedy bez broni i mapa wygląda na trudniejszą, niż jest: Martwa strefa ma 25,8 % zamiast ok. 80 %.
- **Kto to odczuwa:** ten, kto na podstawie pomiaru zmienia liczby gry, a przez to gracz.
- **Co jeśli nic:** gra działa bez zmian, ale następna zmiana trudności może oprzeć się na zaniżonym wyniku.

# loop2: pomiar map wynosi do skrzyni tylko to, czego brakuje w zapasie

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/245 · https://github.com/mariusznazar/loop2/pull/259

## Description

### Need

- Pomiar `progression` ma mierzyć mapę z tym, co gracz może przynieść z wcześniejszych map (D-438). Dziś cztery programy z tłukiem grają bez niego: `ravineClub` i `deadZoneClubAndBandages` od Martwej strefy, `forestLairClub` i `forestLairFlameClub` od Las — matecznik.
- Przyczyna: wyprawa po zapas wynosi wszystko, co nazywa lista „Wynieś” jej programu. Skrzynia mieści 60 sztuk, zapełnia się rzeczami, których nikt nie potrzebuje, i kolejne wyprawy nie dokładają już nic.

### To do

1. Wyprawa po zapas w próbie zasilanej (`fedAttempts` w `balance/stock.mjs`, czyli wyprawy na mapę zasilaną na przemian z wyprawami na mapę dostawcy) wynosi z mapy tylko to, czego skrzyni brakuje: do mierzonej listy, do celu zasilania i do listy „Zabierz” programu dostawcy. Reszta zostaje na mapie, tak jak u gracza, który skrócił listę „Wynieś”.
2. Próba z jednej mapy (`stockAttempts`) zostaje jak dziś. Gdy żadna taka próba nie daje pełnej listy, mapy, na których skrzynia się zapełniła, dostają jeszcze jedną próbę od pustej skrzyni, z regułą z punktu 1: do listy i do listy „Zabierz” własnego programu. Próby zasilane idą dopiero po niej.
3. Czego brakuje, liczy się tak samo w punktach 1 i 2:
   - w sztukach, przy każdej wyprawie od nowa, po tym, jak program zabrał ze skrzyni swoje rzeczy;
   - potrzeby się sumują: lista, cel zasilania i „Zabierz”, żeby wyprawa nie zjadła zapasu z listy;
   - lista i cel są rozłożone na składniki, jak dziś; „Zabierz” programu, który robi wyprawę, liczy się dosłownie, bo on rzeczy rzemieślnika nie robi;
   - „skrzynia się zapełniła” znaczy: na końcu próby, która nie dała pełnej listy, ma tyle sztuk, ile wynosi jej pojemność w grze.
4. Końcowe uzupełnienie próby zasilanej (`closing.fill`) trwa, aż skrzynia ma też te rzeczy z listy, które kładzie mapa dostawcy, także gdy należą do rzeczy własnych mapy zasilanej. Dziś ostatnie wyprawy dostawcy zjadają jagody i nikt tego nie sprawdza. Granica 100 wypraw zostaje.
5. Zapas wszystkich czterech programów z tłukiem jest pełny przy ziarnach 1–500 na mapach Las — matecznik i Martwa strefa.
6. D-477 mówi, co wynosi wyprawa po zapas i dlaczego; `.claude/skills/loop2-balance/SKILL.md`, sekcja „What a reference program names” (akapity o wyprawach po zapas), i komentarze `balance/stock.mjs` mówią to samo.
7. Test w `tests/balance/progression-feed.test.mjs` pokazuje przypadek, w którym rzeczy spoza listy zapełniłyby skrzynię, a zapas mimo to jest pełny, oraz przypadek z punktu 4.
8. Opis prośby o scalenie zawiera tabelę najlepszego wyniku każdej mapy przed zmianą i po niej oraz czas pomiaru przed i po, z tą samą liczbą wątków.

### Acceptance criteria

- Zapas nigdy nie zawiera rzeczy, której nie wyniosła żadna wyprawa, a skrzynia nie przekracza pojemności z gry.
- W szybkim pomiarze każda mapa spełnia każdy warunek.
- Pomiar trwa najwyżej o 10 % dłużej niż przed zmianą, liczone czasem procesora, w dwóch pomiarach puszczonych obok siebie. Przekroczenie nie kończy cyklu samo z siebie: cykl podaje w prośbie, skąd wzrost, i pyta doradcę dnia.
- Czas i wyniki wersji końcowej, z punktem 4, cykl mierzy w tych samych warunkach co `main`; prototypu z punktem 4 tak nie mierzono.
- Liczby gry i programy w `tests/sim/reference-programs.mjs` się nie zmieniają.

### Questions to settle

Odpowiedział doradca dnia, 2026-12-25, w trybie samodzielnym; Mariusz tych odpowiedzi nie potwierdził.

- Q1. Czym naprawić zapas?
  - Answer: Wyprawa po zapas wynosi tylko to, czego w skrzyni brakuje. Zasilanie zostaje jednostopniowe. Wcześniejsza odpowiedź „2 a” (zapas z kilku map) jest cofnięta: „przyczyną jest pełna skrzynia, nie głębokość zasilania”. Słaby punkt: programowi, który potrzebuje rzeczy z trzech map, to nie wystarczy.
  - Not chosen:
    - zapas z kilku map — nie usuwa zapchania; osobnych skrzyń gracz nie ma; więcej kodu i wypraw
    - zostawić — Martwa strefa dalej pokazuje 25,8 % zamiast 80,4 %
  - Source: doradca dnia, 2026-12-25, „1 a”
- Q2. Czy przycinać też wyprawy z jednej mapy?
  - Answer: Tak, w drugiej próbie mapy, której zwykła próba zapełniła skrzynię i nie dała pełnej listy. Słaby punkt: więcej kodu i testów, a sam tłuk naprawia się i bez tego.
  - Not chosen:
    - tylko wyprawy z dwóch map na przemian — cztery mapy zostają z niepełnym zapasem: Zbocze II i III, Las — jar II, Las — wataha III
  - Source: doradca dnia, 2026-12-25, „2 a”
- Q3. Ile dłużej może trwać pomiar?
  - Answer: Najwyżej 10 % czasu procesora, w dwóch pomiarach puszczonych obok siebie. Przekroczenie nie kończy cyklu: cykl podaje przyczynę w prośbie i pyta doradcę dnia. Słaby punkt: czas zależy od obciążenia komputera.
  - Not chosen:
    - bez granicy, czas tylko podany — nic nie zatrzyma wydłużenia
  - Source: doradca dnia, 2026-12-25, „3 a” i dopisek do niej

## Context

- Stan `main` 56dd272b. Ustalenia, próby i skrypty: `.runs/project-refinement/przyrzad-zapas-z-kilku-map.md (of the main checkout)`; prototypy: `.runs/przyrzad-proby/ (of the main checkout)`.
- Przebieg na `main`, zapas na Martwą strefę, próba Zbocze II zasilane z Las — wyręb II: po 19 wyprawach w skrzyni leży 27 skór, 7 kłów, 14 włókien i 10 kamieni, razem z drobiazgami 60 sztuk, a patyków 0. Następne ok. 200 wypraw nie zmienia w niej nic.
- Dlaczego dopiero od prośby 259: bez kła, który `forestClearcutMaker` i `forestClearcut2Bandages` wynoszą od tej prośby, ta sama próba kończy się pełnym zapasem po 10 wyprawach, przy skrzyni bliskiej pełnej.
- Sprostowania wcześniejszych ustaleń. „Kieł obalony” oparto na zapasie na Zbocze II, a tłuk Martwej strefy pochodził ze Zbocza II i III, których tam wśród dostawców nie ma. `slopeRidgeWarmTunic` nie wyprzedził nikogo: 90,2 % na Las — wyręb ma `forestClearcut2Bandages` (P43), który na tej mapie się nie liczy, a najlepszy jest przed i po `forestClearcutMaker`.
- Prototyp (`przyrzad-proby/v3`, punkty 1–4) daje pełny zapas wszystkim czterem programom z tłukiem, bez zmiany głębokości zasilania. Na Martwej strefie: `forestLairClub` 4,6 → 50,4 %, `deadZoneClubAndBandages` 2,2 → 45,4 %, `ravineClub` 1 → 43,8 %.
- Szybki pomiar wszystkich 37 map, ziarna 1–500. „Wąska” to sam punkt 1, „szeroka” to punkty 1 i 2. Punkt 4 nie zmienia w tej tabeli żadnego wyniku. Każda mapa spełnia każdy warunek w obu. Map spoza tabeli zmiana nie rusza.

| Mapa | `main` | wąska | szeroka |
|---|---|---|---|
| Zbocze | 81 % * | 80,6 % | 80,6 % |
| Zbocze II | 96,6 % * | 97,8 % * | 99,4 % |
| Zbocze III | 84,4 % * | 86,8 % * | 95,8 % |
| Las — matecznik | 77,2 % * | 79 % | 79 % |
| Martwa strefa | 25,8 % | 80,4 % | 80,4 % |
| Martwa strefa II | 16,2 % | 71 % | 71 % |
| Martwa strefa III | 4,4 % | 38 % | 38 % |
| Las — jar II | 89,6 % * | 91 % * | 94 % |
| Las — jar III | 82,2 % | 82,2 % | 83,6 % |
| Las — wataha III | 91 % * | 90,2 % * | 93 % |
| Czas procesora | 9437 s | 9480 s | 8755 s |

  Gwiazdka: zapas najlepszego programu mapy jest niepełny.
- Na Martwej strefie najlepszy jest po zmianie `forestBandages` (4 opatrunki, 8 patyków, 7 jagód), dotąd też bez pełnego zapasu.
- Wytyczne: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.
- Zmiana kodu przyrządu unieważnia zapisane wyniki szybkiego pomiaru (D-981), więc pierwszy pomiar po niej liczy wszystko od nowa.
- Numery nowych decyzji, gdyby były potrzebne: D-952 do D-969.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-477, zmienia się: „by manual runs of solved candidate maps through the game's own functions” dostaje regułę o tym, co wyprawa wynosi. Zostają bez zmian: „so a fed attempt is one level deep”, granica 100 wypraw i kolejność wyboru prób.
- D-438, obowiązuje: „That character wears the gear the program names, put on from the stock brought out of those maps, with no piece added that the stock lacks.”
- D-794, obowiązuje: „Each enchantment uses up 1 wolf's fang of the stock”, więc kieł z listy jest rzeczą potrzebną, a każdy następny nie.
- D-982, obowiązuje: z których map i czyimi wyprawami bierze się zapas.
- D-980, obowiązuje: szybki i pełny pomiar dają ten sam najlepszy program i wynik.
- D-189, obowiązuje: „A manual map run of a map already solved takes its equipment from the chest and brings its loot out to it as every other map run does”.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-25

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Wyprawa po zapas w próbie zasilanej wynosi tylko to, czego skrzyni brakuje | D-477 | Q1 | czy dokładać dostawców, czy zmieniać programy |
| 2 | Mapa, której próba zapełniła skrzynię, dostaje drugą próbę z tą samą regułą, przed próbami zasilanymi | D-477 | Q2 | czy ruszać próby z jednej mapy |
| 3 | Potrzeby się sumują i liczą po tym, jak program zabrał swoje rzeczy | D-477 | To do 3 | czy brać największą z liczb |
| 4 | Końcowe uzupełnienie przywraca też rzeczy, które kładzie mapa dostawcy | D-477 | To do 4 | czy lista bez jednej jagody jest pełna |

## Out of scope

- Liczby gry, także trudność Martwej strefy po podniesieniu jej wyniku: decyzja Mariusza po scaleniu.
- Zapas zbierany z więcej niż dwóch map.
- Listy „Zabierz” i „Wynieś” programów porównawczych.
