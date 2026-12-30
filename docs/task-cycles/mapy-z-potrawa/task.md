---
title: "loop2: mapa, na której opłaca się potrawa — za mało czasu na ciągłe zbieranie jagód"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: ["the project's note", "the plan of project 6", "the definition of project 6"]
---

# Mapa, na której opłaca się potrawa: „Las — młodnik”

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — mapy-z-potrawa
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „W katalogu map stoi nowa mapa dla maga albo rzemieślnika, na której brakuje czasu na ciągłe zbieranie jagód: program z potrawą przechodzi ją wyraźnie częściej niż ten sam pomysł bez potrawy, a bez potrawy też da się ją przejść.”
- Kucharz gotuje dziś potrawy, ale żadna mapa dla maga ani rzemieślnika nie sprawia, że warto je zabrać.

### To do

Liczby mapy są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

1. **Mapa „Las — młodnik”.** Identyfikator w danych: `forestSaplings`. Region „Las”, rodzaj miejsca „las” (`forest`), 5 na 5 pól, −8 °C, 5 minut na przejście na sąsiednie pole, wejście losowane, bez napaści. Otwiera ją „Las — polana”, a ona sama niczego nie otwiera i nie ma trudniejszych wersji (II, III). Mierzy się ją rzemieślnikiem.
   - Patyki: na 50% pól, po 11, **nie odrastają**. Jagody: na 40% pól, po 6, odrastają co 50 minut. Włókno: na 30% pól, po 6, odrasta co 60 minut.
   - W danych stoi zaraz po „Las — polana II”, a przed „Zbocze — rumowisko”.
2. **Cel mapy.** Passa 240 minut i 6 sznurów zrobionych na miejscu, tym samym rodzajem celu co na „Las — polana”.
   - Zdanie celu na stronie mapy: „Cztery godziny bez jednej zmiany programu i sześć sznurów, zanim skończy się opał, który tu nie odrasta.”
   - Zdanie warunku: „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 6 sznurów zrobionych na tej mapie, które postać ma w chwili rozwiązania”. Napis po rozwiązaniu: „Las — młodnik rozwiązany”.
   - Żaden tekst tej mapy nie mówi, że przyda się potrawa.
3. **Z jedzenia wchodzą tylko potrawy.** Na mapę nie wchodzą ze skrzynki: włókno, jagoda, suszona jagoda i grzyb. Zupa jagodowa, gorący wywar z mchu i grzyby z jagodami wchodzą.
   - Służy do tego istniejąca lista rzeczy, które nie wchodzą na mapę, a strona mapy wymienia je istniejącym zdaniem „Na tę mapę nie wniesiesz: …”.
   - Test pilnuje, że na liście tej mapy stoi każde jedzenie z danych gry, które nie jest potrawą, i żadna potrawa.
4. **Wygląd.** Zmierzch i lekki śnieg. Własny układ krajobrazu z istniejących rysunków drzew: gęsty młodnik, czyli rząd niskich, młodych drzewek w tle, kilka bliżej po bokach i pusta polana pośrodku. Wzorem nastroju jest wariant a) na `the main checkout's .runs/refine/mapa-z-potrawa/makiety/pora_i_pogoda.png`; dokładne miejsca drzewek ustala wykonawca według zasad układu (D-622).
5. **Przyrząd do pomiaru balansu umie ugotować potrawę do zapasu.** Gdy program wzorcowy ma potrawę na liście „Zabierz”, przyrząd wynosi z wcześniejszych map jej składniki i gotuje ją z nich, tak jak robi dziś rzeczy rzemieślnika.
   - Jedna potrawa powstaje z jednej porcji składników według danych gry (zupa z 3 jagód), bez gałęzi kucharza, bez losu i bez ogniska. Gdy brakuje składnika, tej porcji nie ma.
   - Dzieje się tak tylko na mapach stojących w danych po mapie, na której spotyka się kucharza („Las — głębiej”); na niej i na wcześniejszych potrawa znika z listy programu maga i rzemieślnika. U kucharza zostaje tam na liście, ale przyrząd jej nie gotuje.
   - Lista rzeczy, które nie wchodzą na mapę, dotyczy samego wejścia: składniki potrawy wolno wynieść i zużyć, choć jagoda na „Las — młodnik” nie wchodzi.
   - Sama ta zmiana, bez wiersza nowej mapy, nie zmienia żadnego dotychczasowego wyniku, bo żaden dzisiejszy program wzorcowy nie ma potrawy na liście „Zabierz”.
6. **Dwa programy wzorcowe rzemieślnika na tę mapę**, z tego samego pomysłu, na podstawie programu „Las — polana” (`forestGladeRopes`), ale na 6 sznurów. Oba bez ubrania i nosidła.
   - Bez potrawy: krzesiwo i 14 patyków.
   - Z potrawą: krzesiwo, 10 patyków i 4 zupy jagodowe. Zupę zjada, gdy sytość spadnie poniżej 45, a dopóki ma zupę, nie szuka jagód; miejsca na ognisko nie uzależnia od jagód na polu. Program bez potrawy zachowuje ten warunek, bo z nim wygrywa częściej (14,2% wobec 10%).
   - Programy dopracowuje się przed pierwszym porównaniem. Potem przy poprawkach zmienia się tylko mapę.
7. **Skill `loop2-balance`** mówi o potrawie w zapasie, o nowej mapie tam, gdzie wylicza mapy rzemieślnika, i o dwóch nowych programach, w obu kopiach skilla (`.claude/skills/` i `.agents/skills/`), które muszą być identyczne.

### Acceptance criteria

- Krótki pomiar nowej mapy (skill `loop2-balance`, „The short check of a new or changed map”) mówi, że da się ją rozwiązać.
- Porównanie mapy z potrawą i bez niej (ten sam skill, „Comparing a wall with and without its thing”, z programem z zupą jako `--thing-program`), na ziarnach 1–500, czyli bez `--tuning-seeds`, daje razem:
  - program z zupą wygrywa co najmniej 2 razy częściej niż najlepszy program bez potrawy;
  - najlepszy program bez potrawy wygrywa co najmniej 10% przejść.
- Tabela tego samego przebiegu, która zestawia mapę z mapą otwierającą, pokazuje, że „Las — młodnik” jest trudniejszy niż „Las — polana” (D-448). Liczy się tu najlepszy program nowej mapy, także ten z zupą.
- Gdy któryś z tych warunków nie wychodzi: najwyżej dwie próby, każda od liczb z opisu ze zmianą jednej liczby zasobów mapy, w granicach krainy „Las” (D-1161). Nie zmienia się celu mapy, temperatury (D-1029), czasu przejścia ani tego, że patyki nie odrastają. Gdy i to nie wystarcza, zablokowana prośba o scalenie z pytaniem i wynikami prób.
- Prośba o scalenie zawiera tabelę porównania z nazwą potrawy przy wierszu, a gdy liczby mapy różnią się od opisu, wymienia, czym.
- Gdy przyrząd nie zbierze jagód na 4 zupy, a warunki i tak wychodzą, prośba o scalenie mówi, z iloma zupami mierzono.
- Gdzie liczy się pomiar, mówi skill (sekcja „Where a measurement is counted”); to, co liczy się na tym komputerze, idzie przez kolejkę `.runs/heavy/heavy.py`.

### Questions to settle

Odpowiedzi Mariusza:

- 1. Jakie to miejsce i jak się nazywa?
  - Answer: a — „Las — młodnik”: gęste, młode drzewka; suchych gałęzi mało i nowe nie spadają. Słaby punkt: z daleka przypomina inne mapy lasu.
  - Not chosen:
    - b — „Las — pogorzelisko” — „wygląda bardzo sztucznie i nigdy bym go nie wybrał na mapę”.
    - c — „Las — zrąb” — wygląda prawie jak „Las — wyręb”, który już jest w grze.
  - Source: Mariusz przez doradcę dnia, 2026-12-30, „a - przy okazji pogorzelisko wygląda bardzo sztucznie i nigdy bym go nie wybrał na mapę”
- 2. Jaka pora dnia i pogoda?
  - Answer: a — zmierzch, lekki śnieg. Słaby punkt: ciemniejszy obraz.
  - Not chosen:
    - b — świt, bez opadów — mniej czuć pośpiech.
    - c — południe, gęsty śnieg — najjaśniej, a mróz tłumaczy dopiero śnieżyca.
  - Source: Mariusz przez doradcę dnia, 2026-12-30, „a”
- 4. Czy gra podpowiada, że przyda się potrawa?
  - Answer: a — podpowiada kłopot, nie rozwiązanie. Słaby punkt: ktoś może się nie domyślić zupy.
  - Not chosen:
    - b — mówi wprost „zabierz coś ugotowanego” — znika odkrycie.
  - Source: Mariusz przez doradcę dnia, 2026-12-30, „a”

Odpowiedzi doradcy dnia:

- 3. Jak surowa ma być mapa?
  - Answer: a — patyki nie odrastają, 6 sznurów: bez potrawy 14,2% wygranych, z 4 zupami 40,4%. To jedyny z trzech wariantów, który spełnia zasady gry i progi z pytania 8. Słaby punkt: bez zupy przegrywa się 6 razy na 7.
  - Not chosen:
    - b — patyki odrastają co 40 minut — 38,5% i 71%, więc mapa jest łatwiejsza od „Las — polana” (52,4%), czego zabrania D-448.
    - c — 7 sznurów — 2,5% i 23%, więc bez zupy jest prawie nie do przejścia, poniżej progu 10%.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „Jeśli jeden wariant spełnia wszystkie zasady gry, a pozostałe je łamią, nie wracaj z pytaniem 3: weź ten jeden, trudny, ale z czasem, który ucieka”; „Liczby do 3 dobierz sam”
- 5. Czy na mapę wolno wnieść zwykłe jedzenie?
  - Answer: a — z jedzenia wchodzą tylko potrawy. Słaby punkt: zakaz z góry, a każde przyszłe jedzenie trzeba dopisać do listy, więc pilnuje tego test.
  - Not chosen:
    - b — wolno wnieść wszystko — suszona jagoda syci prawie tak jak zupa: postać w ubraniu i z nosidłem wygrywa na niej 59,5% przejść wobec 77% z zupą, a bez potrawy przy zakazie 39,5%.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „5 a”
- 6. Która mapa ją otwiera i co się na niej robi?
  - Answer: a — otwiera „Las — polana”, robi się sznury. Słaby punkt: druga mapa ze sznurami.
  - Not chosen:
    - b — otwiera „Zbocze — żleb”, wydobywa się rudę — zupa pomaga słabiej: w najlepszej próbie 28% bez potrawy i 52% z zupą.
    - c — otwiera „Las — rozstaje”, robi się sznury — tamtą mapę mierzy się kucharzem, więc trzeba by dla niej programu rzemieślnika i nowego pomiaru.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „6 a”
- 7. Skąd narzędzie do pomiaru map bierze zupę?
  - Answer: a — gotuje ją z jagód wyniesionych z wcześniejszych map, tylko na mapach stojących po tej, na której spotyka się kucharza. Słaby punkt: trochę kodu w narzędziu.
  - Not chosen:
    - b — dostaje 4 zupy za darmo — pomiar nie sprawdza, czy gracza na nie stać.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „7 a”
- 8. Kiedy uznajemy, że mapa się udała?
  - Answer: a — z zupą co najmniej 2 razy częściej niż najlepszy program bez potrawy, a ten co najmniej 10%; najwyżej dwie próby poprawy, potem zablokowana prośba z pytaniem. Słaby punkt: progi są wybrane, nie wyliczone.
  - Not chosen:
    - b — sama tabela w prośbie o scalenie, bez progu — może wejść mapa, na której potrawa pomaga tylko trochę.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „8 a”; „Próg 10 % bez potrawy przyjęty”, zamiast 5% z pierwszej wersji pytania
- Przyjęte bez wariantów: mapę mierzy się rzemieślnikiem, bo tylko on skręca sznury; nie ma trudniejszych wersji mapy; nie ma nowych potraw, ikon ani czynności.
  - Answer: Zgoda.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „lista »bez wariantów« przyjęte”

## Context

- Mapa ma stać w grze przed walką z zapowiedzią, więc walka na niej nie rozstrzyga (Mariusz, 2026-12-30, „a”).
- Mariusz o takich mapach, 2026-12-26: „potrawy przydadzą się najbardziej tam, gdzie na mapie nie ma specjalnie czasu na zbieranie jagód w kółko - dzięki temu odzyskujemy czas na robienie innych rzeczy”.
- Próba liczb: kopia gry z `main`, 3d32afc5d, rzemieślnik o przybliżonej wprawie sprzed „Las — polana”, zapas gotowy w skrzynce, bez ubrania. Nie jest to pomiar przyrządu, więc jego odsetki mogą się różnić. Skrypty i wyniki: `the main checkout's .runs/refine/mapa-z-potrawa/` (`cases-t.mjs`, `wynik-t.txt`, `wynik-u.txt`, `wynik-v.txt`).

  | Program | Wygrane | Mediana zwycięskiego przejścia | W tym zbieranie jagód | Przejść |
  |---|---|---|---|---|
  | bez potrawy, 14 patyków | 14,2% | 877 minut | 290 minut | 500 |
  | 4 zupy, 10 patyków | 40,4% | 707 minut | 65 minut | 500 |
  | 3 zupy, 11 patyków | 39% | 770 minut | 101 minut | 200 |
  | 2 zupy, 12 patyków | 30,5% | 817 minut | 177 minut | 200 |
  | bez potrawy, 10 albo 12 patyków | 1,5% i 2% | — | — | 200 |
  | 4 wywary z mchu, 10 patyków | 1% | — | — | 200 |
  | 4 porcje grzybów z jagodami, 10 patyków | 5,5% | — | — | 200 |
  | „Las — polana”, jej dzisiejszy program | 52,4% | — | — | 500 |

- Sąsiednie liczby mapy z tej samej próby, bez potrawy i z zupą: patyki po 10 zamiast 11 dają 17,3% i 40% (300 przejść), a patyki po 12 i włókno na 40% pól 32% i 62% (150 przejść).
- Większość liczb stoi już na trudniejszym końcu granic krainy, więc trudniej da się ustawić tylko zapas patyków (do 8).
- W pełnym stroju z włókna i z nosidłem różnica maleje: 39,5% bez potrawy i 77% z zupą, dlatego oba nowe programy są bez stroju. Wcześniejsze programy rzemieślnika, które przyrząd bierze do porównania, też stroju nie mają.
- Nie sprawdzono, z której mapy przyrząd wyniesie 12 jagód na 4 zupy ani ile przejść to zajmie.
- Nowy wiersz mapy mierzonej rzemieślnikiem może zmienić zapas i wprawę na późniejszych mapach rzemieślnika. Przed scaleniem się tego nie mierzy; robi to zadanie 15.
- Warunki liczbowe z kryteriów są wymaganiem tego zadania, a nie gry: D-449 zostaje, a zdanie skilla „nothing is tuned to it” ma tu wyjątek na jedno scalenie.
- Wzorem wiersza mapy jest `forestGlade` w `src/browser/sim/data/map-rows-orders.ts`; układy krajobrazu lasu stoją w `src/browser/sim/data/scene-landscape.ts`, ich nazwy w `src/browser/sim/data/landscape-words.ts` (dziś `forest1`–`forest4`).
- Rzeczy rzemieślnika robi w przyrządzie `balance/craftwork.mjs` (`rawListOf`, `makeFromStock`, `existsOnMap`); potrawa ma w danych składniki w `dish`, a nie `recipe`, więc dziś zostaje na liście jako rzecz, której nikt nie wynosi.
- Test „each map of a land keeps within the bounds of its land” (`tests/sim/land-bounds.test.mjs`) pilnuje granic krainy „Las”: patyki na co najmniej 50% pól po 8–12, jagody na co najmniej 40% po 6–8, włókno na 30–40% po 6, temperatura od 0 do −9 °C. Brak odrastania jest dozwolony (D-1164).
- Zadanie 6 planu (tusze i mięso) dopisuje mięso, które nie jest potrawą, do listy tej mapy; pilnuje tego test z punktu 3.
- Zasady poprawek po nieudanym pomiarze (każda próba od liczb z opisu, bez strojenia programów, bez zmiany celu i temperatury) są propozycją autora opisu, przyjętą razem z całością.
- Całość przyjął z góry doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30: „Całość przyjmuję z góry w granicach odpowiedzi: po przeglądzie »ready for cycle«”.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 32dc28f6; plan nie przypisuje temu zadaniu żadnego projektowanego wpisu.

Zmieniają się:

- D-466 — Where does a new map stand in the order of the game maps' data? — zdanie wyliczające mapy lasu dostaje „Las — młodnik” po „Las — polana II”:
  > the maps of Las stand as Skraj lasu, Las, […] Las — rozstaje, Las — polana, Las — polana II, Las — wilczy trop, […]
- D-477 — How does the balance instrument bring out the stock of a program's list „Zabierz”? — dochodzą potrawy (punkt 5):
  > Where a program names in its gear or its list „Zabierz” a thing that the craftsman alone makes, the stock brings out its ingredients in its place, by the recipes, down to things of another make, and the instrument makes it from them, none where one lacks

Zostają bez zmian i wiążą:

- D-448 — How may a map differ from the map that opens it?
  > Only a wall asks for something new that improves the result […] A map is harder than the map that opens it […] A wall never refuses to be entered or solved for the lack of the thing it asks for.
  - Mapa jest taką ścianą, a rzeczą, o którą prosi, jest potrawa. Wpis odrzuca też „a gate, a wall solved under 10% of its map runs without the thing it asks for”; stąd próg 10%.
- D-438 — May the progression require the player's absence?
  > each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more.
- D-449 — Which numbers of a map are requirements of the game?
  > the share of a map's runs that is solved, with the thing a wall asks for or without it, and what its earning loop takes from the chest and puts into it are no requirement of the game.
- D-468 — How does the balance instrument compare a wall with and without the thing it asks for?
  > both rows — the best reference program without the thing the wall asks for and the program with it — are measured with the character that the check built for the wall, on the seeds of the check
- D-982 — From which maps, and by whose runs, does the balance instrument take the stock of a measured map?
  > A map measured with the cook alone is neither a candidate map nor a supplier for a map measured with another archetype, that of the craftsman included.
- D-427, D-428, D-429 — programy wzorcowe w jednym pliku z mapą i archetypem, etykiety w tabelach, wyniki poza repozytorium. Nazwę potrawy przy wierszu dopuszcza skill, bo prosi o to zadanie.
- D-1161, D-1164 — Whose are the lands of a journey? What of a game map keeps within the bounds of its land?
  > the numbers of each game map of a land keep within them
  >
  > a resource that does not renew on a map is allowed there
- D-187 — How does a map cap equipment and loot?
  > A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds.
- D-1092 — May food from the chest go into a map that asks for feeding? — dotyczy tylko map z karmieniem; „Las — młodnik” nią nie jest.
- D-1023 — How does one dish differ from another?
  > Each dish is better than the others in a context of its own and none is the best for everything.
- D-136, D-133, D-327 — cel z passą i rzeczami zrobionymi na mapie, jego paski i strona mapy; istniejące rodzaje, bez zmian.
- D-314, D-621, D-622 — How does a landscape stand in the game's data, and what does a layout keep clear? — młodnik jest nowym układem istniejącego rodzaju „las”; para zmierzch i lekki śnieg jest w tym rodzaju wolna.
  > No standing thing, wall or far strip of a layout covers a character, a creature, the campfire or a prop at any place where the scene puts one […] Beside the campfire each layout leaves room for eight props
- D-1029 — What sets the ambient temperature of a map?
  > the ambient temperature of a map fits the place the map is, its time of day and its weather, and not the difficulty the map needs.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-30

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Na mapę, która prosi o potrawę, z jedzenia wchodzą ze skrzynki tylko potrawy, a lista rzeczy, które na nią nie wchodzą, wymienia każde inne jedzenie z danych gry. | decision (D-1290) | pytanie 5 | Wpuściłby suszone jagody albo nowe mięso, które zastępują zupę. |
| 2 | Teksty mapy, która prosi o potrawę, nazywają kłopot, a nie rozwiązanie: nie mówią, że przyda się potrawa. | decision (D-1291) | pytanie 4 | Dopisałby na stronie mapy radę, żeby zabrać zupę. |
| 3 | Przyrząd gotuje potrawę z listy „Zabierz” ze składników wyniesionych z wcześniejszych map, bez gałęzi i bez losu, tylko na mapach stojących po mapie, na której spotyka się kucharza. | sentence of D-477 | pytanie 7 | Dałby zupy za darmo albo mierzył program z pustym miejscem po zupie. |
| 4 | „Las — młodnik” stoi w danych zaraz po „Las — polana II”, przed „Zbocze — rumowisko”. | sentence of D-466 | pytanie 6 | Dopisałby mapę na końcu danych. |

## Out of scope

- Druga mapa, na której opłaca się potrawa — zadanie 20 planu.
- Nowe potrawy, przepisy, ikony, czynności i rysunki drzew.
- Pełny pomiar wszystkich map i poprawki liczb innych map — zadanie 15 planu.
