---
title: "loop2: utrudnić Martwą strefę i jej dwa trudniejsze stopnie"
status: draft
created: 2026-12-26
updated: 2026-12-27
tags: [zadanie]
related: "the project's note in the author's backlog"
---

## Po co to

- **Jak jest dziś:** Martwa strefa gasi czary maga i miała pytać, jak wygrać bez nich. Mag z tłukiem w ręce i sześcioma opatrunkami przechodzi ją i oba trudniejsze stopnie w każdej próbie, bez żadnego wyboru po drodze.
- **Kto to odczuwa:** gracz, który dochodzi tu po Lesie — jar i trafia na mapę łatwiejszą od poprzedniej.
- **Co jeśli nic:** ostatnia ściana maga nie pyta o nic, gdy gracz spakuje się rozsądnie.

# loop2: utrudnić Martwą strefę i jej dwa trudniejsze stopnie

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Mariusz zdecydował 2026-12-26, że Martwa strefa ma być trudniejsza („5. b”: utrudnić teraz, na podstawie samych liczb).
- Mapa miała pytać „o program bez czarów”, a wynik miały poprawiać „tłuk i opatrunki, umiejętności wspólne” (`szkielet_progresji_loop2.md`, wiersz 9).
- Dziś opatrunki przyniesione ze skrzyni wystarczają na całą wyprawę, więc gracz nie decyduje, kiedy leczyć ani z czego.

### To do

1. Martwa strefa prosi, oprócz passy i trzech pokonanych napaści, o 6 opatrunków w plecaku w chwili rozwiązania.
2. Na Martwą strefę i oba jej stopnie nie wchodzą ze skrzyni: opatrunek, mech, okład z ziół i zioła. Opatrunki i okłady w kieszeniach pasa wchodzą jak dotąd, a do celu się nie liczą.
3. Martwa strefa II prosi o 7 opatrunków, a Martwa strefa III o 8. Passa, liczba napaści, wilki i zasoby trzech map zostają bez zmian.
4. Zdania warunku rozwiązania (`solvingText`) i krótkie zdania celu (`goalText`) trzech map mówią o opatrunkach:
   - Martwa strefa: „540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz trzy pokonane napaści wilka i 6 opatrunków w plecaku w chwili rozwiązania”; „Dziewięć godzin bez zmiany programu, trzy pokonane wilki i sześć opatrunków w plecaku.”
   - Martwa strefa II: „570 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz cztery pokonane napaści wilka i 7 opatrunków w plecaku w chwili rozwiązania”; „Dziewięć i pół godziny bez zmiany programu, cztery pokonane wilki i siedem opatrunków w plecaku.”
   - Martwa strefa III: „600 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz pięć pokonanych napaści wilka i 8 opatrunków w plecaku w chwili rozwiązania”; „Dziesięć godzin bez zmiany programu, pięć pokonanych wilków i osiem opatrunków w plecaku.”
5. Na końcu listy programów wzorcowych stają dwa nowe programy maga, oba napisane dla Martwej strefy, o tych samych regułach poza jedną liczbą: jeden trzyma w plecaku do 7 opatrunków, drugi do 10.
   - Walczą tłukiem i noszą tarczę ze skóry, robią opatrunki z mchu na miejscu i opatrują się przed zbieraniem zapasów.
   - Poza walką opatrują się poniżej 70 zdrowia, gdy mają pełną liczbę (7 albo 10), więc zostaje im 6 albo 9; poniżej 35 zdrowia opatrują się zawsze.
   - W walce poniżej 50 zdrowia używają „Ucisku” bez względu na zapas: najpierw opatrunkiem z kieszeni, a przy pustych kieszeniach opatrunkiem z plecaka, także odłożonym na cel.
   - W kieszeniach pasa mają trzy opatrunki. Pozostałe reguły, lista „Zabierz”, gałęzie i progi są takie jak w programach próbnych `dzGoal6` i `dzGoal9` (*Context*).
6. Komentarze przy trzech mapach w danych mówią, o co mapy proszą i dlaczego rzeczy leczące i ich materiał nie wchodzą ze skrzyni: inaczej zapas ze skrzyni wystarcza i na leczenie, i na cel, więc gracz nie ma czego wybierać.
7. W instrukcji pomiaru, `.claude/skills/loop2-balance/SKILL.md`, sekcja „Comparing a wall with and without its thing”, akapit „A reference program that holds a thing or a spell, written for Martwa strefa”: reguła kolejności grup obowiązuje tylko programy pisane do porównania mapy z jej rzeczą i bez niej, z powodem: uczciwe porównanie dwóch wierszy.
8. Szybki pomiar `progression` wszystkich map, raz na `main` z początku cyklu i raz ze zmianą, przechodzi po zmianie każdy warunek; gdy któryś nie przechodzi, obowiązuje kolejność z instrukcji pomiaru, sekcja „Changes that need a measurement before the merge”. Tabele obu pomiarów stoją w opisie prośby o scalenie, a przy nich każda różnica ponad 5 punktów wobec 84,6 / 70,2 / 52,8 %, w górę i w dół.
9. Gdy najlepszy wynik którejś z trzech map w pomiarze jest wyższy od wybranego o ponad 10 punktów, cykl podnosi jej liczbę opatrunków o 1, razem ze zdaniami z punktu 4, i mierzy raz ponownie.
   - Liczba każdej mapy rośnie najwyżej raz, o 1. Próba z punktu 10 liczby nie podnosi.
   - Zostaje ta z dwóch liczb, której wynik leży bliżej wybranego w pomiarze.
   - Warunki D-438, D-448 i D-488 sprawdza zawsze pomiar, nie próba; gdy po podniesieniu któryś nie przechodzi, wraca liczba wyjściowa.
   - Mapa trudniejsza od wyboru zostaje bez zmian.
   - Programy przy podniesionej liczbie zostają bez zmian; próba z liczbami 7 / 8 / 9 dała im 76,6 / 50,4 / 35,8 %.
10. Cykl robi też próbę z trzema okładami z ziół w kieszeniach pasa, z zapasem danym z góry, tymi samymi programami, w których nad „Ucisk — Opatrunek” staje „Ucisk — Okład z ziół”. Jej wynik stoi w opisie prośby o scalenie, nazwany próbą, i niczego sam nie zmienia: o podniesieniu liczb decyduje po niej Mariusz.

### Questions to settle

- 1. Czym utrudnić mapę?
  - Answer: a) opatrunek leczy albo liczy się do celu; opatrunki i mech nie wchodzą ze skrzyni. Słaby punkt nazwany w pytaniu: cel się wydłuża, a bez tłuka przechodzi 0–4 % prób.
  - Not chosen:
    - b) tylko częstsze wilki — ten sam program gracza, bez nowego wyboru; cofnięcie tanie
    - c) pułap wnoszenia 5 i jagody 0,2 — wybór pozorny, 76–86 % przy każdym pakowaniu; cofnięcie tanie
  - Source: Mariusz, 2026-12-26: „3. a” (w numeracji wiadomości doradcy dnia)
- 2. Jak trudne mają być trzy mapy?
  - Answer: a) 6 / 7 / 8 opatrunków, najlepszy program przechodzi 84,6 / 70,2 / 52,8 % prób.
  - Not chosen:
    - b) 7 / 8 / 9 opatrunków, 76,6 / 50,4 / 35,8 % — bez tarczy trzecia mapa wychodzi w ok. 9 % prób, więc prawie jej wymaga (D-448)
  - Source: Mariusz, 2026-12-26: „4a” (w numeracji wiadomości doradcy dnia)
- 3. Kiedy uruchomić cykl względem zadania 12 projektu 3 (wydobycie rzemieślnika)?
  - Answer: cykl rusza po scaleniu wydobycia, ręcznego usuwania rzeczy ze skrzynki i wzorca testów Strykera.
  - Source: polecenie, które wznowiło to doprecyzowanie, 2026-12-26: „cykl tego zadania ruszy dopiero po scaleniu wydobycia, usuwania ze skrzynki i Strykera”; zastępuje wcześniejszą odpowiedź doradcy dnia: „cykl może iść przed zadaniem 12, byle nie równolegle z nim”
- 4. Czy ze skrzyni nie wchodzą także okłady z ziół i zioła?
  - Answer: a) nie wchodzą też okłady i zioła; okłady w kieszeniach pasa zostają. Słaby punkt nazwany w pytaniu: przez kieszenie wynik może wyjść wyższy niż w pytaniu 2, więc cykl mierzy najlepszy program także z okładami.
  - Not chosen:
    - b) sam zakaz opatrunków i mchu — gracz leczy się okładami, a opatrunki tylko odkłada, więc wybór z pytania 1 znika
  - Source: doradca dnia za Mariusza, 2026-12-26: „4 a: bez tego znika wybór »opatrunek leczy albo liczy się do celu«, a po niego Mariusz wybrał 1 a”; niepotwierdzone przez Mariusza
- 5. Co robi cykl, gdy najlepszy program wyjdzie inaczej niż w pytaniu 2?
  - Answer: a z progiem: liczby zostają, gdy mapy przechodzą trzy warunki pomiaru i żadna nie jest łatwiejsza od wyboru o ponad 10 punktów; dalej jak w punktach 8 i 9 *To do*.
  - Not chosen:
    - a) bez progu: liczby zostają, dopóki mapy przechodzą warunki — łatwiejsza mapa cofa problem, od którego zadanie się zaczęło
    - b) cykl dobiera liczbę opatrunków, aż wyniki wrócą w okolice 85 / 70 / 53 % — kilka dodatkowych pomiarów i liczby inne niż wybrane przez Mariusza
  - Source: doradca dnia za Mariusza, 2026-12-26: „6 / 7 / 8 zostają, gdy mapy przechodzą trzy warunki i żadna nie wychodzi łatwiejsza od wyboru Mariusza o więcej niż 10 punktów. Gdy któraś jest łatwiejsza o ponad 10, cykl podnosi jej liczbę o 1, mierzy raz ponownie i zostawia lepszą z dwóch, o ile warunki dalej przechodzą.”; niepotwierdzone przez Mariusza; „lepszą” odczytano jako bliższą wybranemu wynikowi
- 6. Czy nowe programy wzorcowe mogą opatrywać rany przed zbieraniem zapasów?
  - Answer: a) mogą, a reguła instrukcji zawęża się do programów pisanych do porównania mapy z jej rzeczą i bez niej. Słaby punkt nazwany w pytaniu: reguła, która miała nie mieć wyjątków, dostaje węższy zakres.
  - Not chosen:
    - b) nie mogą, instrukcja bez zmian — wyniki z pytania 2 trzeba by zmierzyć od nowa, pewnie niższe, bo mag leczy się później
  - Source: doradca dnia za Mariusza, 2026-12-26: „zdanie instrukcji zawężaj do porównania mapy z jej rzeczą i bez niej, z powodem (uczciwe porównanie dwóch wierszy)”; niepotwierdzone przez Mariusza
- 7. Czy próba z okładami w kieszeniach może podnieść liczbę opatrunków, tak jak pomiar?
  - Answer: b) nie, wynik próby stoi tylko w opisie prośby o scalenie, a o podniesieniu decyduje Mariusz. Słaby punkt: mapa może być za łatwa dla gracza z okładami.
  - Not chosen:
    - a) próba lepsza od wyboru o ponad 10 punktów podnosi liczbę o 1 — na II i III daje 8 i 9, czyli liczby, które Mariusz odrzucił w pytaniu 2
  - Source: doradca dnia za Mariusza, 2026-12-27, w trakcie cyklu; zastępuje odpowiedź a z 2026-12-26; niepotwierdzone przez Mariusza

## Context

- Cały dokument zaakceptował doradca dnia w imieniu Mariusza, 2026-12-26: „8 tak (dokument przeczytany w całości)”; Mariusz tej akceptacji jeszcze nie potwierdził.
- Dzisiejsze 80,4 / 71 / 38 % to wynik programu `forestBandages`, który bije patykami i ma cztery opatrunki na liście „Zabierz”; żaden program wzorcowy nie jest spakowany pod tę mapę (`.runs/pomiary/full/progression-238c6ce5.txt`).
- Program próbny z tłukiem w ręce, trzema opatrunkami w pasie i trzema w plecaku daje 100 / 100 / 100 %, a gdy taki program stoi wśród wzorcowych, Martwa strefa przestaje być trudniejsza od jaru (99,8 %), czyli łamie D-448.
- Wyniki prób zapisane są w `<main checkout>/.runs/project-refinement/martwa-strefa-trudniejsza.md`. Reguły programów próbnych (`dzGoal6` i `dzGoal9`) stoją w pliku `martwa-strefa-proby/reference-programs.diff` obok. Oba miejsca leżą poza gitem.
- Droga z opatrunkami w celu wymaga samych danych: pola `keepsOut` i `solving.backpackItem` już są, a stopień bierze listę `keepsOut` od mapy, która go otwiera (`src/browser/sim/data/maps.ts`, funkcja `composeRung`).
- Pomiar przyrządem, 500 ziaren, z zapasem zebranym na wcześniejszych mapach, na `main` przy 51590dde: 6/7/8 opatrunków daje 84,6 / 70,2 / 52,8 %. Pierwszą mapę wygrał program trzymający do 7 opatrunków (`dzGoal6`), drugą i trzecią program trzymający do 10 (`dzGoal9`), dlatego programów ma być dwa.
- Mapy stojące dalej (Las — jar II i III, Las — wataha II i III) miały przy tym pomiarze 94 / 83,6 / 100 / 93 %, bez zmian, i spełniały warunki D-438, D-448 i D-488.
- W tych próbach nikt nie używał okładu z ziół: leczy on 40 zdrowia, a opatrunek 25, pasuje do kieszeni pasa, a „Ucisk” i „Opatrz” działają także nim (`src/browser/sim/data/items.ts`, wpis `poultice`).
- Mag robi okład z dwóch ziół, które leżą na mapach Las — wataha, Zbocze i Las — jar; na Martwej strefie ziół nie ma.
- Żaden program wzorcowy, także na gałęzi wydobycia, nie robi okładu ani nie wynosi ziół, więc przyrząd nie ma skąd wziąć okładów do kieszeni; dlatego okłady mierzy osobna próba, a programy wzorcowe zostają z opatrunkami.
- W czasie przejścia ręcznego gracz nie zdejmie opatrunku z kieszeni do plecaku: „Zdejmij” działa tylko na ekranie Postać i oddaje rzecz do skrzyni (D-452, D-461), więc wniesione opatrunki nie zapełnią celu.
- Dzisiejsze programy wzorcowe nie liczą opatrunków i w próbach miały na nowych mapach 0 %. `deadZoneClubAndBandages` zostaje na liście, a jego test (`tests/sim/dead-zone-program.test.mjs`) sprawdza tylko robienie opatrunku i cios tłukiem.
- Strona mapy, katalog map i nagłówek wyprawy same pokażą nowy cel i zakaz z danych: `src/browser/view/map-lines.ts`, funkcje `goalBars`, `holdRow` i `keptOutSentence`; `src/browser/view/catalog-lines.ts`, funkcja `rowFacts`.
- Żadna mapa gry nie łączyła dotąd passy, napaści i sztuk w plecaku, więc układ trzech pasków trzeba obejrzeć w grze, także na telefonie.
- Przeszukanie testów po nazwach trzech map nie znalazło testu, który oczekuje ich dzisiejszego warunku rozwiązania; testów nie uruchamiano ze zmianą. Mapy te wymieniają m.in. `tests/sim/data.test.mjs`, `tests/sim/map-run-tiles.test.mjs`, `tests/sim/saved-game-suppression.test.mjs` i `tests/balance/agreement.test.mjs`.
- Wytyczne kodowania i testowania obejmują dane gry, programy wzorcowe i przyrząd; luk nie znaleziono.

Co zmienia wydobycie rzemieślnika (gałąź `task/wydobycie-rzemieslnika`, odczyt przy e373072b, przed scaleniem — cykl czyta stan `main` od nowa):

- `src/browser/sim/data/maps.ts`: wiersz `deadZone` dostaje na końcu `withoutOreThings: true` (rzeczy z rudy nie liczą się w pomiarze tej mapy), a stopnie biorą ten znak od niej. Znak zostaje.
- W tym samym pliku zmieniają się `solvingOf` i komentarz `composeRung`; `backpackItem` działa jak dotąd.
- `tests/sim/reference-programs.mjs`: na końcu wszystkich czterech spisów staje program `slopeGullyOre`, więc nowe programy idą za nim, a ich numery w tabelach pomiaru (w próbach P56 i P59) się przesuną.
- Przed Martwą strefą staje w danych nowa mapa, Zbocze — żleb, mierzona rzemieślnikiem. Według opisu tamtego zadania wyniki map maga mają się nie zmienić; cykl sprawdza to pomiarem.
- `map-lines.ts`, `catalog-lines.ts` i `status-row.ts` w `src/browser/view/` dostają nowy rodzaj celu, rzecz wydobytą na mapie; map z tego zadania to nie dotyczy.
- Tekst D-136 i D-438 zmienia się tam, więc cytaty niżej porównać z `main`.

Co cykl mierzy ponownie, bo liczby wyżej są sprzed scalenia:

- dzisiejsze wyniki trzech map i map stojących za nimi, na `main` z początku cyklu;
- 6 / 7 / 8 opatrunków z oboma nowymi programami, z zapasem zebranym na mapach przed nimi;
- próbę z okładami z ziół w kieszeniach pasa (punkt 10 *To do*);
- warunki D-438, D-448 i D-488 dla wszystkich map, w tym Las — jar II i III oraz Las — wataha II i III.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-136: „The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together”.
- D-187: „A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds.”
- D-427: „Beside each program the file names the map it is written for” oraz „Beside each program the file names also the archetype it is written for”.
- D-438: „each next map can be solved with what the maps before it gave — practice, items, a better program”.
- D-448: „A map is harder than the map that opens it” oraz „A wall never refuses to be entered or solved for the lack of the thing it asks for.” Mapa nie odmawia wejścia ani rozwiązania bez tłuka; niski wynik bez niego był nazwany w pytaniu 1.
- D-449: „the share of a map's runs that is solved, with the thing a wall asks for or without it, and what its earning loop takes from the chest and puts into it are no requirement of the game” — wyniki z pytania 2 nie stają się wymaganiem ani testem.
- D-455: „The gear is no backpack” — opatrunek w kieszeni pasa nie liczy się do celu.
- D-464: „A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it”.
- D-488: „a map fails where its best reference program has in its content a rule whose action a branch opens that the character built for the map did not buy” — nowe programy mają „Ucisk”.

## Settlements to record

Candidates: 4 shown, 3 accepted — 2026-12-26

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Na Martwej strefie i jej stopniach opatrunek leczy albo liczy się do celu, dlatego mapy proszą o opatrunki w plecaku: 6, 7 i 8. | data or code: `src/browser/sim/data/maps.ts`, z komentarzem przy mapach | pytania 1 i 2 | czy cel podnieść opatrunkami, czy samymi wilkami, i ile ich ma być |
| 2 | Opatrunki, mech, okłady z ziół i zioła nie wchodzą na te mapy ze skrzyni, a w kieszeniach pasa rzeczy leczące wchodzą. | data or code: `src/browser/sim/data/maps.ts`, z komentarzem przy mapach | pytania 1 i 4 | listę bez okładów, którą gracz obchodzi |
| 3 | Reguła, że opatrywanie i robienie rzeczy stoją pod grupami zwykłego programu, obowiązuje tylko programy pisane do porównania mapy z jej rzeczą i bez niej, bo tylko tam dwa wiersze mają się różnić samą rzeczą. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` | pytanie 6 | przestawienie opatrywania na koniec nowych programów, co zmienia zmierzone wyniki |

## Out of scope

- Inne mapy i programy wzorcowe napisane dla nich.
- Siła leczenia opatrunku, okładu z ziół i „Ucisku”.
