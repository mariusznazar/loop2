---
title: "loop2: druga mapa, na której opłaca się potrawa — inny kłopot niż w „Las — młodnik”"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: ["the note of the project", "its plan of project 6", "the task of the first dish map"]
---

# Druga mapa, na której opłaca się potrawa: „Zbocze — hala”

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — druga-mapa-z-potrawa
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „W katalogu map stoi druga mapa dla maga albo rzemieślnika, na której brakuje czasu na ciągłe zbieranie jagód: także na niej program z potrawą wygrywa wyraźnie częściej niż ten sam pomysł bez potrawy, a bez potrawy też da się ją przejść.”
- Potrawa opłaca się dziś na jednej mapie, „Las — młodnik”, i to rzemieślnikowi. Bez drugiej mapy potrawy zostają sztuczką na jedną mapę.

### To do

Liczby mapy są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

1. **Mapa „Zbocze — hala”.** Identyfikator w danych: `slopeAlp`. Region „Zbocze”, rodzaj miejsca „Zbocze” (`slope`), 5 na 5 pól, −12 °C, 8 minut na przejście na sąsiednie pole, wejście losowane, bez napaści. Otwiera ją „Zbocze”, a ona sama niczego nie otwiera i nie ma trudniejszych wersji (II, III). Mierzy się ją magiem, więc wiersz nie podaje postaci do pomiaru.
   - Patyki: na 50% pól, po 8, odrastają co 40 minut. Włókno: na 40% pól, po 6, odrasta co 60 minut. Jagody: na 20% pól, po 4, **nie odrastają**.
   - W danych stoi zaraz po „Zbocze — żleb II”, a przed „Zbocze — stary piec”, więc wiersz trafia za wiersze map rudy, a nie obok wiersza młodnika.
2. **Cel mapy.** Passa 240 minut i 5 latarenek zrobionych na miejscu, tym samym rodzajem celu co na „Las — młodnik”.
   - Zdanie celu na stronie mapy: „Cztery godziny bez jednej zmiany programu i pięć latarenek, zanim skończą się jagody, które tu nie odrastają.”
   - Zdanie warunku: „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 5 latarenek zrobionych na tej mapie, które postać ma w chwili rozwiązania”. Napis po rozwiązaniu: „Zbocze — hala rozwiązana”.
   - Żaden tekst tej mapy nie mówi, że przyda się potrawa.
3. **Co nie wchodzi ze skrzynki:** patyk, włókno, jagoda, suszona jagoda i grzyb. Potrawy wchodzą. Gotowe latarenki też wchodzą, ale do celu się nie liczą.
   - Test pilnuje, że na liście tej mapy stoi każde jedzenie z danych gry, które nie jest potrawą, i żadna potrawa, tak jak na „Las — młodnik”.
4. **Wygląd.** Noc, bezchmurnie. Własny układ krajobrazu z istniejących rysunków Zbocza: wysoka, otwarta łąka pod śniegiem, niska kosodrzewina po bokach, jedna sosna przy prawej krawędzi, płaski głaz na śniegu i pusty środek. Wzorem jest wariant a) na `.runs\refine\druga-mapa\makiety\miejsce.png` i wariant a) na `.runs\refine\druga-mapa\makiety\pora_i_pogoda.png`; gwiazdy są tylko na makiecie. Dokładne miejsca rysunków ustala wykonawca według zasad układu (D-622).
   - Test szronu (`tests/view/scene-frost-contrast.test.mjs`) chce dla nowej mapy czterech kolorów zmierzonych na zrzutach zbudowanej gry.
5. **Dwa programy wzorcowe maga na tę mapę**, z tego samego pomysłu. Oba bez ubrania i nosidła, z gałęziami, które podaje „Context”.
   - Bez potrawy: nic nie zabiera ze skrzynki.
   - Z potrawą: 4 zupy jagodowe. Zupę zjada, gdy sytość spadnie poniżej 50, a dopóki ma zupę, nie szuka jagód.
   - Wzorem są `lanternsBare` i `lanternsSoup` w `.runs\refine\druga-mapa\install.py`. Programy dopracowuje się przed pierwszym porównaniem. Potem przy poprawkach zmienia się tylko mapę.
6. **Testy.** Test zamówień zawęża się do map rzemieślnika: „no thing a map orders is one a skill of the mage makes” (`tests/sim/order-data.test.mjs`) nie przepuszcza dziś mapy, na której mag robi latarenki. Po zmianie sprawdza mapy, które dane każą mierzyć rzemieślnikiem. Test, że mapa nie wpuszcza materiału na zamówioną rzecz, obejmuje też nową mapę.
   - Rozszerzyć o nową mapę trzeba też testy, które mówią dziś o samym młodniku: jedyny program spoza kucharza z potrawą (`tests/balance/dishes.test.mjs`), teksty bez podpowiedzi (`tests/sim/kept-out-items.test.mjs`) i kucharz spotkany przed mapą (`tests/sim/archetype-meeting.test.mjs`).
   - Test miejsca „Zbocze — stary piec” (`tests/sim/furnace-map.test.mjs`) zmienia się razem z D-466.
7. **Skill `loop2-balance`** mówi o nowej mapie i o dwóch nowych programach tam, gdzie mówi o „Las — młodnik”, w obu kopiach skilla (`.claude/skills/` i `.agents/skills/`), które muszą być identyczne.

### Acceptance criteria

- Krótki pomiar nowej mapy (skill `loop2-balance`, „The short check of a new or changed map”) mówi, że da się ją rozwiązać.
- Porównanie mapy z potrawą i bez niej (ten sam skill, „Comparing a wall with and without its thing”, z programem z zupą jako `--thing-program`), na ziarnach 1–500, czyli bez `--tuning-seeds`, daje razem:
  - program z zupą wygrywa co najmniej 2 razy częściej niż najlepszy program bez potrawy;
  - najlepszy program bez potrawy wygrywa co najmniej 10% przejść.
- Tabela tego samego przebiegu, która zestawia mapę z mapą otwierającą, pokazuje, że „Zbocze — hala” jest trudniejsza niż „Zbocze” (D-448). Liczy się tu najlepszy program nowej mapy, także ten z zupą.
- Gdy któryś z tych warunków nie wychodzi: najwyżej dwie próby, każda od liczb z opisu ze zmianą jednej liczby zasobów mapy. Nie zmienia się celu mapy, temperatury (D-1029), czasu przejścia ani tego, że jagody nie odrastają. Gdy i to nie wystarcza, zablokowana prośba o scalenie z pytaniem i wynikami prób; w kodzie zostają wtedy liczby z opisu.
- Prośba o scalenie zawiera tabelę porównania z nazwą potrawy przy wierszu, mówi o zawężeniu testu z punktu 6, a gdy liczby mapy różnią się od opisu, wymienia, czym.
- Gdy przyrząd nie zbierze jagód na 4 zupy, a warunki i tak wychodzą, prośba o scalenie mówi, z iloma zupami mierzono.
- Gdzie liczy się pomiar, mówi skill (sekcja „Where a measurement is counted”); to, co liczy się na tym komputerze, idzie przez kolejkę `.runs/heavy/heavy.py`.

### Questions to settle

Odpowiedzi Mariusza:

- 1. Jakie to miejsce i jak się nazywa?
  - Answer: a — „Zbocze — hala”: wysoka, otwarta łąka pod śniegiem, niska kosodrzewina i pusto. Słaby punkt: najspokojniejszy obraz z trzech.
  - Not chosen:
    - b — „Zbocze — wiatrołom” — wymaga kilku nowych rysunków połamanych drzew.
    - c — „Zbocze — gołoborze” — przypomina „Zbocze — rumowisko”.
  - Source: Mariusz przez doradcę dnia, 2026-12-30, „a”
- 2. Jaka pora dnia i pogoda?
  - Answer: a — noc, bezchmurnie. Słaby punkt: najciemniejszy obraz.
  - Not chosen:
    - b — zmierzch, bezchmurnie — „Las — młodnik” też jest o zmierzchu.
    - c — świt, mgła — mniej czuć zagrożenie.
  - Source: Mariusz przez doradcę dnia, 2026-12-30, „a”
- 3. Co mag tam robi?
  - Answer: a — 5 latarenek i 4 godziny bez zmiany programu. Słaby punkt: znów „zrób kilka sztuk”, jak na mapach rzemieślnika.
  - Not chosen:
    - b — samo przetrwanie, 18 godzin bez zmiany programu — z zupą mag długo stoi i czeka; bez potrawy 33%, z zupą 77% (150 przejść).
  - Source: Mariusz przez doradcę dnia, 2026-12-30, „a”
- 4. Jak surowa ma być mapa?
  - Answer: a — 5 latarenek, bardzo mało jagód: bez potrawy 16%, z 4 zupami 99%. Słaby punkt: z zupą wygrywa się prawie zawsze.
  - Not chosen:
    - b — 6 latarenek, trochę więcej jagód — 38% i 99%, łagodniej bez kucharza.
    - c — 7 latarenek, jagody jak w b — 26% i 97%, dłuższe przejście.
  - Source: Mariusz przez doradcę dnia, 2026-12-30, „a”

Odpowiedzi doradcy dnia:

- 5. Która mapa ją otwiera?
  - Answer: a — „Zbocze”: mag już tam był, a kucharza gracz spotkał wcześniej. Słaby punkt: „Zbocze” otwiera już wiele map.
  - Not chosen:
    - b — „Las — rozstaje” — tę mapę mierzy się kucharzem, więc trzeba by napisać dla niej program maga.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „5 a, 6 a (moje decyzje za Mariusza, niepotwierdzone)”
- 6. Kiedy uznajemy, że mapa się udała?
  - Answer: a — jak na „Las — młodnik”: z zupą co najmniej 2 razy częściej niż najlepszy program bez potrawy, a ten co najmniej 10%; najwyżej dwie próby poprawy po jednej liczbie zasobów, potem zablokowana prośba z pytaniem. Słaby punkt: mierzy się samą zupę.
  - Not chosen:
    - b — to samo i pomiar grzybów z jagodami — trzeba by zmienić program maga na wcześniejszej mapie, co może zmienić wyniki innych map.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „5 a, 6 a (moje decyzje za Mariusza, niepotwierdzone)”
- Przyjęte bez wariantów: z jedzenia wchodzą tylko potrawy, a teksty nie podpowiadają potrawy; patyki i włókno zostają w domu, a gotowe latarenki się nie liczą; zdanie celu na stronie mapy; liczby mapy na start; bez trudniejszych wersji, nowych potraw, ikon i czynności.
  - Answer: Zgoda.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „Rzeczy bez wariantów przyjmuję.”
- Zawężenie testu zamówień do map rzemieślnika (punkt 6), bo mag robi latarenki.
  - Answer: Zgoda; opis mówi o tym wprost.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „Zawężenie testu o rzeczach maga przy 3a przyjmuję, niech opis powie o nim wprost.”

## Context

- **Czym różni się od „Las — młodnik”.** Tam kończy się opał, tu jedzenie: im dłużej mag chodzi za jagodami, tym mniej ich zostaje i tym dalej po nie idzie. Inna jest też kraina, postać i to, co się robi.
- **Na mapie nic nie napada**, więc nowa walka z zapowiedzią nie zmienia jej wyniku i nie wymaga powtórzenia pomiaru.
- Mróz magowi nie grozi, bo gałąź „Druga skóra” utrzymuje „Otulinę” cały czas. W próbie jedyną przyczyną śmierci był głód.
- **Próba liczb:** kopia gry z `origin/main`, e35c7bcb0, mag o przybliżonej wprawie, potrawy gotowe w skrzynce, 500 przejść. Skrypty i wyniki: `.runs\refine\druga-mapa\` (`t5.mjs`, `t6.mjs`, `t5a.txt`, `t5b.txt`, `t6a.txt`, `t6b.txt`).

  | Mapa | Bez potrawy | 4 zupy | 4 porcje grzybów z jagodami |
  |---|---|---|---|
  | 5 latarenek, jagody na 20% pól po 4 (opis) | 16,2% | 98,8% | 56,8% |
  | 6 latarenek, jagody na 30% pól po 4 | 37,6% | 99% | 75,2% |
  | 7 latarenek, jagody na 30% pól po 4 | 26,4% | 96,8% | 62,4% |
  | 6 latarenek, jagody na 30% pól po 3 | 6,2% | 97,2% | 44,2% |

- Na mapie z opisu: 2 zupy dają 60,6%, 4 wywary z mchu 23,8%, a inne programy bez potrawy 13–16,5%. Mediana zwycięskiego przejścia to 1299 minut bez potrawy i 649 minut z 4 zupami, w tym zbieranie jagód 300 i 13 minut.
- Mniejsze próby: jagody na 20% pól po 3 dają bez potrawy 0% przejść, a jagody odrastające co 120 minut (6 latarenek, 30% pól po 4) 95%, więc oba warianty odpadają.
- **Pomiar prawdziwym przyrządem** na tej samej kopii, ziarna 1–60, tylko z trzema programami tej mapy obok wcześniejszych: bez potrawy 20%, z zupą 98,3%; da się ją rozwiązać. Z postacią, którą przyrząd buduje dla „Zbocza”, nowa mapa daje 50%, a „Zbocze” 80%. Składniki na 4 zupy przyrząd wyniósł w 7 przejściach. Wyniki: `real60.md` w tym samym katalogu.
- **Najlepszą potrawą znów jest zupa.** Grzyby z jagodami przyspieszają powrót energii, a tu brakuje jedzenia, nie energii. Przyrząd nie wyniósł składników na grzyby (`real60-grzyby.md`), więc zmierzył ten program z pustymi rękami.
- Gałęzie obu programów: `secondSkin`, `keenEye`, `fullHand`, `quickMeal`, `nourishingMeal`, `practicedStep`, `longStep`.
- Wzorem wiersza mapy jest `forestSaplings` w `src/browser/sim/data/map-rows-orders.ts`. Układy krajobrazu Zbocza stoją w `src/browser/sim/data/landscape-slope.ts`, ich nazwy w `src/browser/sim/data/landscape-words.ts` (dziś do `slope10`).
- Zbocze nie ma granic krainy, których pilnuje test „Lasu” i „Pustkowia” (D-1161), więc liczb mapy nic poza pomiarem nie ogranicza.
- Nowy wiersz mierzony magiem może zmienić zapas i wprawę na późniejszych mapach maga. Przed scaleniem się tego nie mierzy; robi to zadanie 15.
- Zadanie 6 planu (tusze i mięso) dopisuje mięso, które nie jest potrawą, do listy tej mapy; pilnuje tego test z punktu 3.
- Warunki liczbowe z kryteriów są wymaganiem tego zadania, a nie gry (D-449).
- Całość przyjął z góry doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30: „Całość przyjęta z góry w granicach odpowiedzi”.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 32dc28f6; plan nie przypisuje temu zadaniu żadnego projektowanego wpisu.

Zmieniają się:

- D-466 — Where does a new map stand in the order of the game maps' data? — dochodzi zdanie o „Zbocze — hala”, a zdanie o „Zbocze — stary piec” przestaje mówić, że stoi zaraz po „Zbocze — żleb II”:
  > A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map
  >
  > Zbocze — stary piec, which Zbocze — żleb opens, stands right after Zbocze — żleb II, the rung that Zbocze — żleb opened before it, and before Las — matecznik.
- D-542, D-1290, D-1291 — tylko pole „Verification”: mówi, że żaden test nie sprawdza mapy innej niż „Las — młodnik” (w D-542 także „Zbocze — grań”). Dochodzi „Zbocze — hala”, bo zadanie rozszerza o nią te testy.

Zostają bez zmian i wiążą:

- D-1290 — Which food goes from the chest into a map that asks for a dish?
  > Of all food, only dishes go from the chest into a map run on a map that asks for a dish (D-1023), and the list of items such a map keeps out (D-187) names every other food of the game's data.
- D-1291 — Does a map that asks for a dish say so?
  > The texts of a map that asks for a dish (D-1023) name the trouble the player meets on it and not the dish as its solution.
- D-1292 — How does the balance instrument bring a dish into the stock of a program's list „Zabierz”?
  > It is cooked only for the maps that stand, in the order of the game maps' data, after the map where the player meets the cook
- D-136 — How is a map solved, and what opens the next one? — pozwala zamówić rzecz maga; test z punktu 6 jest węższy niż ta decyzja.
  > The condition names what the work brings about on the map, such as pieces of an item made or of a material extracted, and neither the action, the tool nor the archetype that brings it about.
- D-479, D-1016 — Which character skill do the making and the use of an item grow? What does the mage's lantern give, and what uses it up?
  > The making of the lantern (D-1016) grows „Rzucanie czaru Płomyk”, so the mage alone makes it.
  >
  > The lantern is a thing the mage makes for 6 sticks, 2 fibres and nature energy
- D-448 — How may a map differ from the map that opens it?
  > A map is harder than the map that opens it […] A wall never refuses to be entered or solved for the lack of the thing it asks for.
  - Mapa jest taką ścianą, a rzeczą, o którą prosi, jest potrawa. Wpis odrzuca też ścianę, którą bez tej rzeczy rozwiązuje mniej niż 10% przejść; stąd próg 10%.
- D-438 — May the progression require the player's absence?
  > each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more.
- D-449 — Which numbers of a map are requirements of the game?
  > the share of a map's runs that is solved, with the thing a wall asks for or without it, and what its earning loop takes from the chest and puts into it are no requirement of the game.
- D-468 — How does the balance instrument compare a wall with and without the thing it asks for?
  > both rows — the best reference program without the thing the wall asks for and the program with it — are measured with the character that the check built for the wall, on the seeds of the check
- D-477, D-982 — zapas przyrządu i mapy, z których pochodzi; bez zmian.
- D-427, D-428, D-429 — programy wzorcowe w jednym pliku z mapą i archetypem, etykiety w tabelach, wyniki poza repozytorium.
- D-187 — How does a map cap equipment and loot?
  > A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds.
- D-1023 — How does one dish differ from another?
  > Each dish is better than the others in a context of its own and none is the best for everything.
  - Na obu mapach najlepsza jest zupa. Tej decyzji to nie łamie, ale kontekstu dla grzybów i wywaru to zadanie nie daje.
- D-133, D-327 — paski celu i strona mapy; istniejące rodzaje, bez zmian.
- D-621 — May two maps have the same time of day together with the same weather? — para noc i bezchmurnie jest w rodzaju „Zbocze” wolna.
  > Two maps of one kind of place (D-314) never have the same time of day together with the same weather (D-620)
- D-314, D-622 — How does a landscape stand in the game's data, and what does a layout keep clear? — hala jest nowym układem istniejącego rodzaju „Zbocze”.
  > No standing thing, wall or far strip of a layout covers a character, a creature, the campfire or a prop at any place where the scene puts one […] Beside the campfire each layout leaves room for eight props
- D-1029 — What sets the ambient temperature of a map?
  > the ambient temperature of a map fits the place the map is, its time of day and its weather, and not the difficulty the map needs.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2026-12-30

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | „Zbocze — hala” stoi w danych zaraz po „Zbocze — żleb II”, przed „Zbocze — stary piec”. | sentence of D-466 | pytanie 5 | Dopisałby mapę na końcu danych albo po „Zbocze — stary piec”. |

## Out of scope

- Nowe potrawy, przepisy, ikony, czynności i rysunki krajobrazu.
- Mapa, na której najlepsze są grzyby z jagodami albo wywar z mchu.
- Pełny pomiar wszystkich map i poprawki liczb innych map — zadanie 15 planu.
