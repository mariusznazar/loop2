---
title: "Nowe mapy maga — pięć map, które pytają o czary, zaklęte przedmioty i rzeczy od rzemieślnika"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: ["the project's note", "the plan of project 3", "the definition of project 3", "a private note of the author", "a private note of the author", "a private note of the author"]
---

# Nowe mapy maga — pięć map, które pytają o czary, zaklęte przedmioty i rzeczy od rzemieślnika

Status: ready for cycle
Project relation: plan item: plan_projektu_3_loop2.md — nowe-mapy-maga
Defect introduced by: none

> Przed wdrożeniem (2026-12-30): po nowej walce (a private note of the author) lis jest najłatwiejszym zwierzęciem i się nie broni, więc „Pustkowie — głusza” dostaje wilka zamiast lisów, a wszystkie liczby walki na pięciu mapach trzeba sprawdzić od nowa.

## Description

### Need

- Cel zadania w planie (wiersz 10): „W katalogu map stoi pięć nowych map dla maga, które pytają o nowe czary i skutki w walce, o zaklęte przedmioty i o rzeczy od rzemieślnika, a każda przed wejściem do gry przechodzi sprawdzenie przyrządem balansu.”
- Definicja projektu, „Success”, podaje, po czym poznać, że mapy się nie udały: „nową mapę Mariusz przechodzi programem z wcześniejszej mapy, zmieniając w nim najwyżej liczby” oraz „w graniu Mariusz przechodzi mapy maga bez żadnej rzeczy od rzemieślnika, bo nie opłaca się po nią sięgać”.

### To do

Liczby są wartościami początkowymi w danych gry z próby opisanej w *Context*; ostateczne ustawia krótkie sprawdzenie w cyklu.

1. W danych gry stoi pięć nowych map dla maga. Wszystkie mają losowane wejście. Rzeczy od rzemieślnika wolno wnieść na każdą.

   | Mapa | O co pyta | Pola i krok | Napaści: szansa na minutę, przerwa | Co ją rozwiązuje | Ograniczenie |
   |---|---|---|---|---|---|
   | Las — naganka | wilki przychodzą co około 30 minut, więc energii nie starcza na same czary; pomaga zaklęta broń | 5 × 5, 5 min | wilk: 0,1, 20 min | 480 minut passy i 14 pokonanych wilków | — |
   | Las — trzy niedźwiedzie | pokonanie trzech niedźwiedzi czymkolwiek, więc odpędzanie Podmuchem nie wystarcza; pomagają miecz, tarcza, napierśnik i opatrunki | 6 × 6, 5 min | niedźwiedź: 0,02, 100 min | 540 minut passy i 3 pokonane niedźwiedzie | — |
   | Pustkowie — głusza | walka bez czarów; pomagają miecz, napierśnik i tarcza, a ogień i „Otul” działają | 5 × 5, 5 min | lis: 0,03, 45 min | 300 minut passy i 4 pokonane lisy | wyłączone Iskra, Żar, Szron i Podmuch (`sparkSpell`, `emberSpell`, `frostSpell`, `gustSpell`); ze skrzynki najwyżej 10 sztuk |
   | Las — łowisko | wybór między łupem, jedzeniem i opałem w plecaku; pomaga nosidło ze skóry | 5 × 5, 5 min | wilk: 0,05, 40 min | 600 minut passy i 12 skór wilka w plecaku w chwili rozwiązania | skóra wilka nie wchodzi ze skrzynki |
   | Zbocze — zamieć | mróz bez „Otul” i z rzadkimi patykami; pomagają ubrania od rzemieślnika, kaftan zaklęty ciepłem i ognisko | 5 × 5, 8 min | wilk: 0,006, 200 min | 480 minut passy | wyłączony „Otul” (`wrapSpell`) |

   Zasoby: gęstość, sztuk na polu, minuty odnowienia.

   | Mapa | Patyki | Jagody | Mech | Włókno |
   |---|---|---|---|---|
   | Las — naganka | 0,7, 12, 30 | 0,5, 8, 40 | 0,4, 6, 60 | 0,4, 6, 60 |
   | Las — trzy niedźwiedzie | 0,5, 12, 30 | 0,4, 8, 40 | 0,3, 6, 60 | 0,3, 6, 60 |
   | Pustkowie — głusza | — | 0,3, 6, 60 | — | — |
   | Las — łowisko | 0,7, 12, 30 | 0,5, 8, 40 | 0,4, 6, 60 | 0,4, 6, 60 |
   | Zbocze — zamieć | 0,3, 6, 40 | 0,4, 6, 50 | — | — |

2. „Las — wataha III” otwiera „Las — naganka” i „Las — łowisko”. „Las — naganka” otwiera „Las — trzy niedźwiedzie” i „Pustkowie — głusza”, a „Las — łowisko” otwiera „Zbocze — zamieć”. W danych stoją na końcu listy w kolejności: naganka, trzy niedźwiedzie, głusza, łowisko, zamieć (D-466).
3. Każda mapa dostaje miejsce, temperaturę i światło z tabeli oraz własny układ krajobrazu z istniejących obrazków swojego rodzaju miejsca (D-622).

   | Mapa | Rodzaj miejsca | Temperatura °C | Pora dnia i pogoda |
   |---|---|---|---|
   | Las — naganka | teren watahy (`packGround`) | −7 | świt, prószy śnieg |
   | Las — trzy niedźwiedzie | matecznik (`lair`) | −7 | zmierzch, pochmurno |
   | Pustkowie — głusza | Pustkowie (`wasteland`) | −14 | noc, czyste niebo |
   | Las — łowisko | głębszy las (`deepForest`) | −6 | świt, czyste niebo |
   | Zbocze — zamieć | Zbocze (`slope`) | −14 | zmierzch, zawieja |

   Gdy `a private note of the author` wejdzie z innymi temperaturami niż w dzisiejszej tabeli, cykl dobiera te pięć od nowa według miejsca: jak podobne mapy tej samej krainy na nowej liście, z różnicą, którą da się wytłumaczyć graczowi (wyżej, noc, wiatr, zamieć). Mapa, która otwiera, ani trudność nie mają tu znaczenia.
4. Każda mapa dostaje nowy program wzorcowy maga, napisany na nią, na końcu listy programów wzorcowych, z podaną mapą, archetypem, gałęziami, wyposażeniem i zaklęciem, których potrzebuje (D-427, D-477). Miecz w programach naganki, trzech niedźwiedzi, głuszy i łowiska ma płomyk, a kaftan w programie zamieci ma ciepło.
5. Każda mapa przechodzi przed scaleniem krótkie sprawdzenie przyrządem balansu. Broń zaklęta mierzona jest ze słabym płomykiem, tak jak przyrząd umie dziś.
6. Dla każdej mapy, której program nosi zaklętą broń, powstaje osobna próba z żarem w broni, która pokazuje, czy mapa nie robi się wtedy za łatwa. Niczego nie blokuje, a jej wynik stoi w opisie prośby o scalenie, nazwany próbą, obok wyniku z płomykiem na tych samych losowaniach. Przyrząd żaru w broni nie wkłada (D-794), więc próba idzie na kopii gry, która nie wchodzi do repozytorium.
7. Zdania każdej mapy (warunek rozwiązania, cel, tekst po rozwiązaniu) mówią, czego mapa wymaga i jakie są na niej warunki, w stylu zdań istniejących map w `src/browser/sim/data/maps.ts`. Nie podpowiadają, czym ją przejść, a zdania trzech niedźwiedzi nie obiecują łączenia czarów.
8. Skill `loop2-balance` wymienia nowe mapy i przestaje mówić, że żaden program wzorcowy maga nie używa rzeczy z rudy.

### Acceptance criteria

- Krótkie sprawdzenie mówi o każdej z pięciu map, że da się ją rozwiązać.
- Gdy sprawdzenie pokaże, że mapa nie jest trudniejsza od tej, która ją otwiera (także przy równym udziale wygranych), wykonawca próbuje najwyżej dwa razy, za każdym razem zmieniając jedną liczbę tej mapy, ale nie temperaturę.
  - Druga próba dokłada się do pierwszej, a po udanej próbie dalszych nie ma.
  - Gdy obie się nie udadzą, wchodzi ta z trzech wersji, która ma najmniejszy udział wygranych, a nadal da się ją rozwiązać.
  - Taka mapa nie wstrzymuje scalenia: skill `loop2-balance` mówi o tym wyniku „go into the description of the request for the merge and hold up nothing”, a poprawia ją zadanie kończące projekt (D-449).
- Opis prośby o scalenie podaje dla każdej mapy udział wygranych jej programu z rzeczą, o którą mapa pyta, i bez tej rzeczy, na tych samych losowaniach. „Bez rzeczy” znaczy ten sam program bez wszystkich rzeczy od rzemieślnika naraz, a na łowisku bez samego nosidła; ognisko zostaje. To informacja, nie próg.

### Questions to settle

- 1. O co pyta każda z pięciu map? (Mariusz)
  - Answer: a — pięć różnych pomysłów, wszystkie z reguł, które gra już ma:
    - Wilki bez przerwy (Las). Napadają co około 30 minut. W takiej przerwie mag odzyskuje energię na jedną Iskrę, a na wilka potrzeba czterech Iskier bez ulepszeń, więc same czary nie wystarczą. Pomaga zaklęta broń: jej moc działa w każdej walce i nie kosztuje wtedy energii.
    - Trzy niedźwiedzie (Las). Trzeba pokonać trzy, więc odpędzanie Podmuchem nic nie daje. Pomaga łączenie Szronu, Żaru i Iskry oraz oszczędzanie energii między walkami (zob. pytanie 7).
    - Mróz bez Otula (Zbocze). Mapa wyłącza czar Otul i ma mało patyków. Pomaga komplet ubrań od rzemieślnika, kaftan zaklęty ciepłem i ognisko.
    - Cisza czarów walki (Pustkowie). Mapa wyłącza Iskrę, Żar, Szron i Podmuch; ogień i Otul działają. Pomagają miecz, napierśnik i tarcza.
    - Łowy (Las). Trzeba mieć na koniec 8 skór wilka zdobytych na miejscu (liczbę zmienia pytanie 8). Zajmują ponad połowę plecaka (15 miejsc), więc trzeba wybierać między łupem, jedzeniem i opałem. Pomaga nosidło ze skóry, które daje 5 miejsc więcej.
  - Not chosen:
    - b) jak a, ale zamiast łowów mapa „zaklnij trzy rzeczy na miejscu” — gra musi się nauczyć liczyć zaklęcia: nowy licznik w przejściu, na stronie mapy i w zapisie gry
  - Source: Mariusz, 2026-12-29: „a”. Słaby punkt nazwany w pytaniu: cztery z pięciu map to w dużej części walka, a zaklinanie na miejscu zostaje na później.
- 2. Jak mocno mapa ma wymagać nowego programu i swojej rzeczy? (Mariusz)
  - Answer: b — mapa ma się dać rozwiązać i być trudniejsza od tej, która ją otwiera, a różnicę, jaką daje jej rzecz, tylko podaje opis prośby o scalenie. Zdania o porażce z definicji projektu zostają: mówią, co Mariusz oceni sam w graniu.
  - Not chosen:
    - a) najlepszy dotychczasowy program i nowy program bez swojej rzeczy wygrywają najwyżej połowę tego, co nowy program z tą rzeczą, po najwyżej trzech próbach strojenia agent wraca z pytaniem — to strojenie, o którym Mariusz pisał 2026-11-25: „tylko mnie wkurza; mają się układać w kolejność z rosnącą trudnością i tyle”
    - c) bez swojej rzeczy mapy nie da się przejść — łamie zasadę, że mapa nie odmawia rozwiązania z braku rzeczy (zmienia D-448)
    - d) jak a, ale po trzech próbach mapa wchodzi z najlepszym wynikiem — do gry może wejść mapa, która miary nie spełnia
  - Source: Mariusz, 2026-12-29: „b”. Koszt nazwany w pytaniu: mapa może wejść do gry, choć jej rzecz prawie nic nie daje.
- 3. Po której mapie gracz dostaje nowe mapy? (Mariusz)
  - Answer: a — po „Las — wataha III”: otwiera dwie z nich, a tamte kolejne, więc kto utknie na jednej, próbuje drugiej. Stoją na samym końcu listy map.
  - Not chosen:
    - b) każda na końcu swojej krainy, np. mroźna po „Zbocze — grań III” — część stałaby na liście przed piecem, więc byłaby sprawdzana bez miecza i napierśnika, a starsze mapy za nimi trzeba by sprawdzić od nowa
  - Source: Mariusz, 2026-12-29: „niech będzie a”. Słaby punkt nazwany w pytaniu: żeby zobaczyć pierwszą nową mapę, trzeba przejść całą watahę, a mapa Zbocza otworzy się po mapie Lasu.
- 4. Czy nowe mapy dostają nowy rodzaj krajobrazu? (Mariusz)
  - Answer: a — nie. Każda dostaje własny układ z istniejących obrazków swojego rodzaju miejsca oraz własną porę dnia i pogodę, jak ostatnie mapy.
  - Not chosen:
    - b) mroźna mapa dostaje nowy krajobraz, lodowiec, z nowymi obrazkami — przygotowanie obrazków i wybór wariantów przez Mariusza
  - Source: Mariusz, 2026-12-29: „a”. Słaby punkt nazwany w pytaniu: nowe mapy będą wyglądać znajomo, a chodzi też o „więcej do odkrywania”.
- 5. Z jakim zaklęciem w broni mierzy się mapy?
  - Answer: a — z płomykiem, a obok osobna próba z żarem w broni, która niczego nie blokuje i której wynik stoi w opisie zmiany. Słaby punkt nazwany w pytaniu: płomyk osłabia tylko jeden cios w walce, więc może niewiele dawać.
  - Not chosen:
    - b) przyrząd uczy się dawać magowi także żar i szron — pomiar bliższy graczowi, który rozwinął zaklinanie, ale zmienia D-794 i zakłada wprawę w zaklinaniu, której mierzony mag nie zbiera
  - Source: doradca dnia za Mariusza, 2026-12-29, „5 a”, niepotwierdzone przez Mariusza
- 6. Jak nazywają się mapy?
  - Answer: „Las — naganka” (wilki bez przerwy), „Las — trzy niedźwiedzie”, „Zbocze — zamieć” (mróz bez Otula), „Pustkowie — głusza” (cisza czarów walki), „Las — łowisko” (skóry). Nazwa mapy, której pomysł odpadnie w pytaniu 1, odpada razem z nim, a mapa z wariantu 1 b potrzebuje własnej.
  - Not chosen:
    - „Zbocze — zimna przełęcz” — myli się z istniejącą „Zbocze — przełęcz”
  - Source: doradca dnia za Mariusza, 2026-12-29, „6 a, ale mroźna mapa nazywa się „Zbocze — zamieć””, niepotwierdzone przez Mariusza; żadna z pięciu nazw nie występuje w `src/` ani `foundations/` na `main` przy a763c3742
- 7. Czy na „Las — trzy niedźwiedzie” działa broń? (Mariusz)
  - Answer: b — broń działa, a mapa jest o pokonaniu trzech niedźwiedzi czymkolwiek. Żadna z pięciu map nie wymaga więc dziś czarów walki; Mariusz przyjął to świadomie, a sprawa wróci przy jego osobnym pomyśle na walkę. Tej mapy nie dostraja się pod czary. W próbie sam miecz z tarczą, napierśnikiem i opatrunkami wygrywa 98%.
  - Not chosen:
    - a) mapa wyłącza walkę bronią (`oneHandedCombat`), a niedźwiedzie przychodzą rzadziej (przerwa 150 minut, 600 minut passy) — w próbie sama Iskra 88%, Żar z Iskrą 86%, Szron z Żarem i Iskrą 25%, więc samo łączenie czarów nie wygrywa z Iskrą, a miecz i jego zaklęcie nic by nie dawały
    - c) mapa wyłącza broń i Iskrę — niezmierzone i może być za trudne
  - Source: Mariusz, 2026-12-29, przez doradcę dnia: „na razie zróbmy b, mam na walkę osobny pomysł, więc na razie niech zostanie tak”
- 8. Ile skór wilka trzeba mieć na „Las — łowisko”?
  - Answer: a — 12, a wilki przychodzą częściej. Zmienia liczbę 8 z odpowiedzi na pytanie 1.
  - Not chosen:
    - b) 10 — w próbie 651 minut z nosidłem i 739 bez niego
    - c) 8 — w próbie nosidło nic nie zmienia, więc mapa o nie nie pyta
  - Source: doradca dnia za Mariusza, 2026-12-29, „2 a”, niepotwierdzone przez Mariusza; doradca powie mu o zmianie. Słaby punkt nazwany w pytaniu: różnica jest w czasie, prawie nie w wygranych.
- 9. Która mapa otwiera którą?
  - Answer: a — jak w *To do* 2.
  - Not chosen:
    - b) dwa ciągi: naganka, trzy niedźwiedzie, głusza oraz łowisko, zamieć — do głuszy dochodzi się przez niedźwiedzie
  - Source: doradca dnia za Mariusza, 2026-12-29, „3 a”, niepotwierdzone przez Mariusza. Słaby punkt nazwany w pytaniu: kto utknie na nagance, nie zobaczy trzech map.
- 10. Jakie miejsce, temperaturę, światło i stworzenie dostaje każda mapa?
  - Answer: a — jak w *To do* 1 i 3; to punkt startu, a gdy lista temperatur się zmieni, te pięć przesuwa się razem z nią.
  - Not chosen:
    - b) czekać na decyzję Mariusza o liście temperatur — opis stoi
  - Source: doradca dnia za Mariusza, 2026-12-29, „4 a”, niepotwierdzone przez Mariusza
- 11. Co robi cykl, gdy nowa mapa wyjdzie łatwiejsza od tej, która ją otwiera?
  - Answer: a — najwyżej dwie próby po jednej liczbie, bez temperatury, potem mapa wchodzi, a wynik stoi w opisie prośby o scalenie.
  - Not chosen:
    - b) bez prób, poprawia zadanie kończące projekt — łatwiejsza mapa zostaje w grze do tego czasu
  - Source: doradca dnia za Mariusza, 2026-12-29, „5 a”, niepotwierdzone przez Mariusza. Słaby punkt nazwany w pytaniu: do gry może wejść mapa łatwiejsza od poprzedniej.

## Context

- Zadanie czeka na `a private note of the author` (decyzja doradcy dnia, 2026-12-29), które zmienia skalę temperatur map. Temperatura mapy bierze się tam z samego miejsca: Las od 0 do −9 °C, otwarte Zbocze od −10 do −14 °C, przełęcz −16 i −19 °C, grań od −22 do −31 °C, Pustkowie od −18 do −22 °C, legowisko na Pustkowiu −13 i −15 °C; na mapie ze śniegiem jest najwyżej 0 °C. Listę przyjął Mariusz (2026-12-29), a pomiar w tamtym zadaniu może ją jeszcze poprawić w granicach tych przedziałów. Temperatury pięciu map stoją w *To do* 3 w tej skali.
- Decyzje cytowane są z `main` przy a763c3742, a dane map i próba z aa9dd939f, gdzie rzeczy z pieca (zadanie 16) już są.
- Napaść losuje tylko pierwszego napastnika z listy mapy (`src/browser/sim/run.ts`, „const attacker = map.attackers?.[0]”), więc mapa z dwoma gatunkami stworzeń wymagałaby zmiany kodu.
- Mag zaczyna przejście ze 100 energii natury i odzyskuje 0,5 na minutę poza walką, gdy jest syty (`src/browser/sim/data/balance.ts`, `natureEnergy`).
- Warunek „przedmioty w plecaku w chwili rozwiązania” (`backpackItem`) przyjmuje jeden rodzaj przedmiotu (`src/browser/sim/data/map-defs.ts`).
- Mapa rzemieślnika nie nadaje się na mapę otwierającą mapę maga: D-448 mierzy obie mapy jedną postacią, a mag nie zrobi rzeczy, o które prosi zamówienie, więc nowa mapa nie wyszłaby od niej trudniejsza.
- Nowa mapa dostaje w pomiarze rzeczy z pieca tylko wtedy, gdy w danych stoi za mapami z piecem, a jej miejsce wynika z mapy, która ją otwiera (D-438, D-466; plan, wpis z 2026-12-26 ze wskazówkami dla tego zadania).
- Mapy Las — wataha, Las — matecznik, Las — jar, Martwa strefa i ich szczeble mierzy się bez rzeczy z rudy, więc nowa mapa otwierana przez jedną z nich jest z nią porównywana bez tych rzeczy, a sama sprawdzana z nimi.
- Wilk ma 24 zdrowia i cios 7, niedźwiedź 70 i 12, lis 36 i 8. Iskra bez gałęzi zadaje 6 za 10 energii, Żar 3 przez 4 tury za 15, Szron zabiera co drugą turę przez 2 tury za 25 (`src/browser/sim/data/creatures.ts`, `actions.ts`).
- Zaklęta broń działa raz na walkę: płomyk osłabia jeden cios o 4, żar parzy 5 przez 4 tury, szron zabiera turę (`src/browser/sim/data/enchanting.ts`). Ciepło w ubraniu grzeje tylko przez pierwsze 60 minut przejścia i nie da się go odnowić (D-58, D-791), więc samo nie wystarczy na mroźnej mapie.
- Mapa wyłącza umiejętności polem `suppresses`; Otul to `wrapSpell`, a czary walki to `sparkSpell`, `emberSpell`, `frostSpell` i `gustSpell`. Ta ostatnia wyłącza też Zawieruchę. Wyłączone `enchanting` uciszyłoby także moc w rzeczach, więc mapy, które pytają o zaklęte rzeczy, go nie wyłączają (D-120).
- Rzeczy, których się nie wnosi ze skrzynki, wymienia pole `keepsOut`; rzeczy założone na postać wchodzą mimo to (D-187). Na łowisku stoi w nim skóra wilka.
- Nowa mapa stawiana przed istniejącymi zmienia wprawę, z jaką mierzy się mapy za nią; komentarze przy „Las — wyręb II” i „Pustkowie — legowisko II” w `src/browser/sim/data/maps.ts` podają, że w próbnym pomiarze jeszcze jednego szczebla przewaga trudności „Zbocze — grań” nad Zboczem spadła do 1 przejścia na 500.
- Najlepszy udział wygranych w pełnym pomiarze przy 03cca193 (39 map, przed piecem): Las — wataha III 93 %, Las — jar III 83,6 %, Martwa strefa III 52,8 %, Las — matecznik 79 % (`.runs/pomiary/full/progression-03cca193.txt`).
- Próba z 2026-12-29: kopia gry z aa9dd939f z regułą marznięcia i temperaturami z `a private note of the author`, 100–300 losowań na wynik, umiejętności i rzeczy wpisane postaci ręcznie, bez zaklęć. To nie jest krótkie sprawdzenie: nie mówi, czy przyrząd da magowi te rzeczy z wcześniejszych map ani czy mapa jest trudniejsza od otwierającej. Miecz był niezaklęty, więc próba nie mówi też, ile daje samo zaklęcie.

  | Mapa | Z rzeczami od rzemieślnika | Bez nich |
  |---|---|---|
  | Las — naganka | 94% | 0% |
  | Las — trzy niedźwiedzie | 98% (miecz) | 0% (Szron, Żar i Iskra; sama Iskra niemierzona) |
  | Pustkowie — głusza | 100% | 0% |
  | Las — łowisko, 12 skór | 100%, 774 minuty | 98%, 1041 minut (bez samego nosidła) |
  | Zbocze — zamieć | 54% | 47% |

- Pliki próby leżą w `.runs/project-refinement/nowe-mapy-maga/`: `proba-mapy.ts.txt` (mapy przed zmianą liczb), `ov-*.json` (zmienione liczby), `proba-programy.mjs.txt` (programy, dobre za wzór do programów wzorcowych), `proba.py` (wpisuje je do czystej kopii).
- W próbie na zamieci dużo lepszy był program, który zakłada obóz na polu z patykami i jagodami, niż ten, który krąży (54% wobec 13%).
- Większe paczki testów i pomiarów idą przez wspólną kolejkę `.runs/heavy/heavy.py`, w 2 procesach.
- Lista decyzji, które opis zostawiał wykonawcy, i jej krytyka: `.runs/decisions-list/nowe_mapy_maga_loop2.md`.
- Pytania 1–6 w brzmieniu wysłanym doradcy: `.runs\project-refinement\nowe-mapy-maga\pytania.md`.

## Questions carried to cycle

- Ostateczne liczby map ustawia krótkie sprawdzenie (`.claude/skills/loop2-balance/SKILL.md`, „The short check of a new or changed map”).

## Human actions

none

## Decisions in play

Pierwszy akapit każdego wpisu z `foundations/decisions.md` przy a763c3742, sprawdzony na aa9dd939f; D-956 i D-1001 przy aa9dd939f; pełny tekst cykl czyta w pliku.

- D-24 — What is a game map made of? — nowe mapy z danych, jeden napastnik na mapę
  > A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —, cost of a move, attacking creatures with how often they attack, and resources stand in the map's data, each resource with its density, stock per tile and time to renew one piece, no time meaning a resource that does not renew. What is not on the map's list of resources cannot be gathered or revealed there. Which tile gets what is drawn by the map run from its seed, within the bounds the map sets. […]
- D-58 — What cools a character's body? — stygnięcie, ubrania i ciepło na mroźnej mapie; granicę i regułę zmienia wcześniej `a private note of the author`, więc cykl czyta wpis po tej zmianie
  > A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below the body's starting temperature, and the ambient temperature stands in the game map's data. […]
- D-120 — What does an archetype open to a character? — mapy wyłączają umiejętności
  > An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch. An action that no character skill grows, such as a move onto a neighbouring tile, is open to every character, and an archetype never filters items. […]
- D-136 — How is a map solved, and what opens the next one? — warunki rozwiązania
  > The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together — and a map opens when the map its data names as its opener is solved. A streak counts the successive game minutes in which the character loses no health to cold or hunger: a game minute with such a loss sets it to zero, wounds taken in combat do not, and every change, in a map run that has not ended, of the program rules or rule groups the map run carries out, and every switch of the character to another program during that map run, sets it to zero, on every map, while a change of the trip plan alone leaves it. […]
- D-142 — When can a creature attack a map run? — częstość napaści
  > An attack uses the per-game-minute chance and cooldown in its map's data, with the cooldown counted from the start of the map run and from the end of each encounter; for Las — głębiej the chance is 0.01 and the cooldown protects the full 180 minutes after either point, so the first eligible minute is 181 or E+181 after an encounter ending in E. Each eligible ordinary game minute tries its attack after the ending action's effect and the completion check, including a minute inside a longer action; an action still running is lost on an attack, while a finished action keeps its effect. The attack generator is a separate stream seeded by the map run, advanced by the eligible trials, with cooldown, active combat, death and completion leaving it as it stands, so two continuing runs on one seed meet their first attack in the same minute. […]
- D-144 — What actions does a character use in combat? — czynności walki, tarcza i napierśnik
  > The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage of the piece in the main hand where its weapon is kept piece by piece (D-471) and the damage the weapon's data give, 6 for the stick, where it is counted in pieces, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, which sets one pending reduction of a base 5 damage increased by its bought branch ranks for the next damaging enemy strike. Another dodge refreshes that reduction, the strike consumes it with damage floored at zero, a creature’s dodge leaves it pending, and the encounter’s end clears it. The wolf has 24 health and a strike of 7 damage, follows „Zdrowie poniżej 8 → Odskocz; Zawsze → Uderz”, and its dodge gives up its action with no protection. […]
- D-146 — What ends an encounter? — Podmuch nie daje pokonanej napaści
  > The encounter ends immediately when either side reaches zero health: a creature at zero makes a beaten attack, and a character at zero dies of combat in the minute of the turns, before it can answer a lethal strike. The current data limits an encounter to 40 combat turns, each an exchange with at most one action of each side; if both survive that limit the creature leaves and the attack remains unbeaten. A character that finds no feasible rule whose action it can carry out in combat gives up its action of that turn; every resolved encounter starts the cooldown again, and combat wounds leave the streak as it stands. […]
- D-187 — How does a map cap equipment and loot? — czego nie wnosi się ze skrzynki
  > A map's data can set two independent whole-piece caps from zero up, one for entry and one for exit, each optionally unset. The entry cap clips the trip plan when the character enters and the exit cap at completion; gathering during the run is bounded by the backpack's height (D-64), which the map's caps leave unchanged. The caps clip no gear: the gear of the character goes into a map run and out of it whole and counts toward neither cap. […]
- D-427 — Where do the reference programs stand? — miejsce nowych programów wzorcowych i mapa, na którą są pisane
  > The reference programs, the programs that the tests of the simulation and the balance instrument run to see how a map is solved, stand in one file of the tests of the simulation, `tests/sim/reference-programs.mjs`, and both read them from it. The balance instrument is the tool of the part `balance-tools` that runs the game's built simulation outside the browser; no test of the simulation and no file of the instrument holds a copy of a reference program of its own. Beside each program the file names the map it is written for, a map of the game maps' data, which the balance instrument reads where it chooses the best reference program of a map (D-438). […]
- D-438 — May the progression require the player's absence? — mapa rozwiązywalna tym, co dały wcześniejsze; rzeczy z rudy liczą się na nowych mapach maga; zadanie ją realizuje, a zapisało ją zadanie 5
  > The progression never requires the player's absence: time away gives progress and additional things, and each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more. […]
- D-448 — How may a map differ from the map that opens it? — nowa mapa trudniejsza od tej, która ją otwiera
  > A map may differ from the map that opens it by its numbers alone, and it gives the next stage of the progression. Only a wall asks for something new that improves the result; a map may also bring a new rule into its solving condition, which every player meets — combat, a number of pieces of an item in the backpack, or work done on the map (D-136) — and such a map is neither a wall nor a map that differs by its numbers alone. […]
- D-449 — Which numbers of a map are requirements of the game? — udział wygranych nowej mapy nie jest wymaganiem gry
  > A number of a map is a requirement of the game only where a decision or an invariant of the foundation names it, for that map or for every map, the order of maps that the decision on how a map may differ from the map that opens it gives and the solving that D-438 gives included. Beyond those, the share of a map's runs that is solved, with the thing a wall asks for or without it, and what its earning loop takes from the chest and puts into it are no requirement of the game. […]
- D-466 — Where does a new map stand in the order of the game maps' data? — miejsce nowych map w kolejności danych
  > A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map, and, where the map opening it opens no map yet, right after the map opening it. The maps that one map opens stand in the order in which they were added, and the line of rungs that grows from a map stands after the maps that map opened before the line began and after their lines of rungs, so a line of rungs may stand apart from the map it grows from: the maps of Las stand as Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Las — wyręb II, Las — polana, Las — polana II, Las — wilczy trop, Las — wilczy trop II, Las — matecznik, Las — jar, Las — jar II, Las — jar III, Las — wataha II and Las — wataha III, the rungs of Las — głębiej standing after Las — wataha, which it opened before them, and those of Las — wataha after Las — jar, the last map that Las — wataha opens, and the maps behind it; and Zbocze, of the region „Zbocze”, which Las — głębiej opens, stands in the data after Pustkowie III and before Las — matecznik. Zbocze — żleb, which Zbocze opens, and its rung Zbocze — żleb II stand after Las — wilczy trop II, the line of rungs of the last map Zbocze opened before it, and before Las — matecznik. […]
- D-468 — How does the balance instrument compare a wall with and without the thing it asks for? — porównanie mapy z jej rzeczą i bez niej
  > In the comparison of a wall by the balance instrument, both rows — the best reference program without the thing the wall asks for and the program with it — are measured with the character that the check built for the wall, on the seeds of the check, and take the stock of their program by the same function as the check, from the same candidates, the maps before the wall in the order of the rows of the game maps' data that can be solved (D-438) and that D-982 takes as candidates for the wall's character, each with its best program. The function that takes the stock brings out a candidate's supply by manual runs of the map that supplied the candidate's own stock where no one map completes the list „Zabierz” (D-477). […]
- D-477 — How does the balance instrument bring out the stock of a program's list „Zabierz”? — skąd przyrząd bierze rzeczy rzemieślnika dla maga
  > In its mode `progression` the balance instrument brings out the stock of a program's list „Zabierz” by manual runs of solved candidate maps through the game's own functions: for each candidate, runs of its map by its best reference program from an empty chest until the chest holds the list or the bound of stock runs is reached, the stock being the attempt that holds the whole list with the fewest runs, the earliest on a tie. Only where no such attempt holds the whole list does a candidate get one fed attempt too, where its map lays, at a density above 0, an item of the list that the attempt holding the most pieces of the list holds fewer of than the list asks, or its best program brings out such an item of the list that no map lays at a density above 0, its own item, and its own best program took its stock from a map, its supplier. The stock is then the best of all the attempts, one that holds the whole list first, then fewer runs, else more pieces of the list, the attempts from an empty chest standing first, so a fed attempt is taken only where it is strictly better. […]
- D-488 — May a map's best reference program hold a rule that the character built for the map cannot use? — najlepszy program bez reguły, której postać nie umie użyć
  > In one measurement of the balance instrument in its mode `progression`, a map fails where its best reference program has in its content a rule whose action a branch opens that the character built for the map did not buy, whether or not that rule fires in a map run. This is a third condition beside the two of D-438 and D-448, which stay as they are, and it is checked, as they are, for each map whose row stands in the table that sets each map beside the map that opens it. […]
- D-582 — What do the spells „Żar” and „Szron” do in combat, and when can a spell whose effect lasts be cast again? — Żar i Szron
  > The mage uses the spells „Żar” and „Szron” in combat as well, each with no target: „Żar” sets the creature burning, taking a base 3 of its health a turn for a base 4 of its turns, and „Szron” sets it slowed for a base 2 of its turns, each increased by the bought ranks of its branches (D-140, D-581). Neither is carried out while its effect lasts on the creature, while „Zawierucha” cast again during its stunning sets the lost turns anew to two. These numbers stand in the data of the actions (D-18). […]
- D-621 — May two maps have the same time of day together with the same weather? — pora dnia i pogoda
  > Two maps of one kind of place (D-314) never have the same time of day together with the same weather (D-620), while maps of different kinds may. […]
- D-622 — How does a landscape stand in the game's data, and what does a layout keep clear? — własny układ krajobrazu
  > The game's data give each kind of place (D-314) its pictures, its tile of the ground and the edges of the frame by which a picture of it may leave the frame, and each map a layout of its own: a list of placed elements — far strips at the horizon, marks on the ground, standing things, side walls and the line where the ground ends — whose places are the same in every map run. An element names its picture and its place and holds no size, since the one place in the code that gives the scene its perspective (D-349) gives every size, and a landscape stays whole where that place gives all its things one scale. A layout belongs to one kind and to one map, and no two maps of one kind have the same elements in the same places. […]
- D-791 — What does the enchantment of a piece of an item give? — co daje zaklęcie
  > An enchantment puts the power of a spell into a weapon kept piece by piece, „płomyk”, „żar” or „szron”, or into a piece of clothing, „ciepło”, and the power acts by itself in the hands of any character: in a weapon once an encounter, in clothing in the first minutes of a map run that D-58 gives. A map that suppresses enchanting silences the power (D-120). A shield, a tool and a counted item take no enchantment. […]
- D-792 — How does a mage enchant a piece of an item, and what does it cost? — jak mag zaklina
  > The mage enchants on a map run, by a program rule and outside combat, with one action for each power: „Zaklnij płomykiem — {broń}”, „Zaklnij żarem — {broń}”, „Zaklnij szronem — {broń}” and „Zaklnij ciepłem — {ubranie}”. The targets of the first three are the weapons the game's data mark for it, each weapon kept piece by piece, and those of the last each piece of clothing. The mage enchants the weapon its main hand holds or the clothing it wears, and takes neither from the backpack. […]
- D-794 — How does the balance instrument measure a map with an enchanted thing? — pomiar z płomykiem i ciepłem, bez zmiany
  > Where a reference program names an enchanted thing, the balance instrument enchants the piece it made from the stock (D-477) as a mage at the first level does, with no branch and no chance, so it puts in „płomyk” or „ciepło”, and neither „żar” nor „szron”, which branches open (D-793). Each enchantment uses up 1 wolf's fang of the stock, so the stock brings the fang out beside the ingredients of the thing, and where the stock lacks it the program goes with the same piece unenchanted. Nature energy is no part of the stock. […]
- D-956 — How does the balance instrument bring out the ore that a character brings to a map from other maps? — skąd mag ma w pomiarze rudę na miecz i napierśnik
  > In a measurement with the mage the instrument splits the list that a stock is to bring out (D-477) into its extracted part — the materials taken by extraction alone (D-953) that the list names, or that the things it names are made of — and the rest, and brings out each part apart, in the way D-477 gives. In a measurement with the craftsman the instrument does so only for the list of a program written for a map that lays none of the materials of its extracted part at a density above 0, on whatever map that list is brought out, and every other list is brought out as D-477 alone gives. The other ingredients of a thing made of ore belong to the rest, and a list with no extracted part is brought out as D-477 alone gives. […]
- D-1001 — On which maps does the balance instrument make a thing of the furnace? — na których mapach przyrząd robi magowi rzeczy z pieca
  > The instrument makes a thing whose recipe names the furnace from the stock (D-477), for a program of the mage and of the craftsman alike, only on a measured map that stands in the order of the game maps' data after the first map whose data place a furnace. On that map and on every map before it the thing is not made, and the report says that it cannot be. The instrument reads the place of work from the recipe and the order from the maps' data, and names neither the thing nor the map. […]
- D-982 — From which maps, and by whose runs, does the balance instrument take the stock of a measured map? — z których map mag ma zapas
  > A map measured only with characters of other archetypes than the mage is neither a candidate map nor a supplier for a map measured with the mage (D-438), save that such a map gives the mage the materials taken by extraction alone, as D-956 gives. A candidate or a supplier measured with the archetype of the measured map's character runs with a character of that archetype and the best program for it, and any other with the archetype it is measured with. […]

## Settlements to record

Candidates: 0 shown, 0 accepted — 2026-12-29

none

## Out of scope

- Mapy z rudą i piecem dla rzemieślnika — zadania 15 i 16 planu.
- Pomiar wszystkich map i poprawki liczb na końcu projektu — osobne zadanie.
