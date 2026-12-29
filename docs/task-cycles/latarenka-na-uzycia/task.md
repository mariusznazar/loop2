---
title: "loop2: latarenka ma liczbę użyć jak krzesiwo, a spotkana postać zostawia w skrzynce pierwsze narzędzie"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "the project's note in the author's backlog"
---

# loop2: latarenka ma liczbę użyć jak krzesiwo, a spotkana postać zostawia w skrzynce pierwsze narzędzie

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Latarenka ma dziś 360 minut i na wyprawie traci je cały czas, także nieużywana w plecaku maga, który ją zrobił. W obozie jedno rozpalenie zabiera jej 60 minut (D-1016).
- Gracz, który robi latarenkę magiem na wyprawie, żeby dać ją kucharzowi, dostaje ją nadpaloną albo nie dostaje jej wcale, więc latarenki opłaca się robić tylko w obozie.
- Nowy rzemieślnik i nowy kucharz nie mają czym rozpalić ognia, więc nie przejdą żadnej zimnej mapy, dopóki gracz nie zdobędzie krzesiwa albo latarenki.
- Gracz dopiero uczy się wtedy współpracy między postaciami i łatwo się gubi.

### To do

1. Nowa latarenka ma 20 użyć zamiast 360 minut.
2. Każde skończone „Rozpal latarenką — ognisko”, na mapie i w obozie, zabiera jedno użycie. Upływ czasu nie zabiera nic: ani w plecaku na mapie, ani w walce, ani w skrzynce.
   - Użycie schodzi razem z patykami, gdy rozpalanie się kończy. Rozpalanie przerwane przez napaść nie zabiera nic.
   - Gdy latarenek jest kilka, zużywa się ta, która przyszła pierwsza do plecaka albo do skrzynki.
   - Latarenka po ostatnim użyciu znika z plecaka albo ze skrzynki.
3. Gracz czyta użycia zamiast minut: „Latarenka — {n}/20 użyć” w skrzynce i „wytrzymuje 20 użyć” na stronie latarenki w Wiedzy.
4. Latarenka z zapisu sprzed tej zmiany, czyli taka, która ma jeszcze minuty, wchodzi do gry jako nowa, z 20 użyciami, także nadpalona. Dotyczy to latarenek ze skrzynki, z plecaka wyprawy i z pętli.
   - Latarenka, która ma już użycia, przechodzi przez późniejsze zmiany zapisu z tyloma użyciami, ile jej zostało.
   - Latarenka z nieczytelną liczbą minut przepada, a gra ją wymienia, jak każdą uszkodzoną rzecz (D-206).
5. Gdy na mapie rozpalanie zabierze latarence ostatnie użycie, w kronice stoi „Latarenka pękła”, w tej samej postaci co „Krzesiwo pękło”. Wpis „Latarenka zgasła” znika.
6. Z gry znika wszystko, co służyło tylko minutom latarenki: wypalanie się co minutę, 60 minut za rozpalenie w obozie i własny rodzaj liczb latarenki w danych. Nie zostaje po nich nieużywany kod ani test.
7. **Pierwsze narzędzie.** Gdy gracz poznaje postać na mapie, ta zostawia w skrzynce jedną sztukę swojego narzędzia: rzemieślnik krzesiwo, kucharz latarenkę. Dzieje się to raz, w chwili poznania.
   - Narzędzie jest zwykłe: latarenka ma 20 użyć, a krzesiwo losowo od 17 do 23, jak rzecz znaleziona, bez wytwórcy.
   - Limit skrzynki obowiązuje bez wyjątku. Gdy w chwili spotkania nie ma w niej miejsca, narzędzie nie dochodzi i nie czeka na później.
   - W grze, w której gracz już zna postać, nic nie dochodzi.
   - Po resecie „Odkryć” postać spotyka się od nowa, więc znów zostawia narzędzie.
8. **Odkrycie.** Spotkanie rzemieślnika odkrywa krzesiwo, „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}”, a z nimi drzewo „Krzesanie ognia”, także gdy krzesiwo nie zmieściło się w skrzynce. Pierwsze zrobione krzesiwo przestaje być tym, co je odkrywa. Pierwszy zebrany kamień dalej odkrywa krzesiwo temu, kto nie zna rzemieślnika.
   - Gracz ze starego zapisu, który zna rzemieślnika, dostaje te odkrycia przy przeniesieniu zapisu (D-548).
9. **Okna powitalne.** Zmienia się punkt „Nie rzuca czarów”. Zdanie w nawiasach kwadratowych stoi, bez nawiasów, tylko wtedy, gdy narzędzie doszło do skrzynki; reszta stoi zawsze.
   > Rzemieślnik: **Nie rzuca czarów.** Zamiast otuliny grzeje go ognisko i ubranie, które sam robi. Ogień krzesze krzesiwem. [Pierwsze zostawia w skrzynce.] Krzesiwo robi z kamienia i patyka; kamienie leżą na mapach Zbocza. Ognisko rozpali też latarenką od maga.
   >
   > Kucharz: **Nie rzuca czarów** i nie robi broni, narzędzi ani ubrań. Zamiast otuliny grzeje go ognisko i założone ubranie. Ognisko rozpala latarenką. [Pierwszą zostawia w skrzynce.] Latarenki robi mag, z patyków i włókna.
   - Okno może stanąć dopiero w Siedzibie albo wrócić po przywróceniu podpowiedzi, więc zapis gry pamięta, które postacie zostawiły narzędzie. Zapis sprzed tej zmiany tego nie ma, więc zdania w nawiasach tam nie ma. Późniejsze zmiany zapisu tę pamięć przenoszą, a reset „Odkryć” ją kasuje.

### Acceptance criteria

- Nowy rzemieślnik po spotkaniu, z krzesiwem wziętym ze skrzynki przez „Zabierz” i z patykami, rozpala ognisko na mapie programem z „Skrzesaj — ognisko”, zanim gracz zrobi jakiekolwiek krzesiwo.
- Test `craftsman-first-maps` przechodzi z niezmienionymi założeniami: jeden kamień i krzesiwo zrobione w tym przejściu.

### Questions to settle

- 1. Co dostaje gracz za latarenkę, którą ma w starym zapisie?
  - Answer: a — pełną, 20 użyć, także za nadpaloną. Słaby punkt: prawie wypalona latarenka staje się nowa.
  - Not chosen:
    - b — tyle użyć, ile zostało z minut, 18 minut za jedno użycie — dochodzi przelicznik, który zostaje w czytniku starych zapisów.
    - c — przepada, a gra o tym mówi — gracz traci rzecz, za którą mag zapłacił 40 energii.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „1 a”
- 2. Czy każda latarenka ma równo 20 użyć, czy liczbę losuje się jak przy krzesiwie?
  - Answer: a — zawsze równo 20, tak jak dziś każda ma równo 360 minut. Słaby punkt: Mariusz powiedział „tak jak krzesiwo”, a użycia krzesiwa się losuje.
  - Not chosen:
    - b — losowo jak krzesiwo, 17–23, a z poziomem „Płomyka” u maga do 29 — latarenka robi się jeszcze mocniejsza, a Mariusz już się liczy z tym, że może być za dobra.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „2 a”
- 3. Co mówi kronika, gdy latarenka zużyje się na mapie?
  - Answer: a — „Latarenka pękła”, tak jak każde inne narzędzie; osobny komunikat „Latarenka zgasła” i jego kod znikają. Słaby punkt: „pękła” brzmi jak uszkodzenie, a nie jak wypalony płomyk.
  - Not chosen:
    - b — „Latarenka zgasła” po ostatnim rozpaleniu — osobny wyjątek w kodzie.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „3 a”
- 4. Co z definicją projektu 6, która mówi o 360 i 60 minutach?
  - Answer: a — zdanie w definicji poprawia doradca dnia, razem z odciskiem i wpisem w planie projektu; to zadanie na to nie czeka i tych plików nie rusza. Słaby punkt: definicja jest zatwierdzona, a zmianę wywiedziono z wyboru Mariusza bez osobnego pytania.
  - Not chosen:
    - b — definicja zostaje, a rozjazd wyjaśnia tylko opis zadania — następne zadania projektu mogą wziąć stare minuty za obowiązujące.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „4 a”; „definicję, odcisk i wpis w planie poprawiam sam teraz, bo zmiana wynika wprost z wyboru Mariusza”
- 5. Jak pomóc nowemu rzemieślnikowi i kucharzowi, którzy nie mają czym rozpalić ognia?
  - Answer: a — „Spotkana postać zostawia raz w skrzynce pierwsze narzędzie: krzesiwo albo latarenkę”, raz na grę, a jej okno powitalne mówi, skąd wziąć następne. Słaby punkt: gdy postać zginie z tym narzędziem, zator wraca.
  - Not chosen:
    - b — sama podpowiedź, co zabrać.
    - c — zostawić, jak jest.
  - Source: Mariusz, 2026-12-29, wybór „a”, przez doradcę dnia; „zrobiłem świeżego rzemieślnika - żeby przejść jakąkolwiek mapę potrzebuje krzesiwa (…) podobnie kucharz - potrzebuje latarenki”, „żeby gracz nie czuł się za bardzo zagubiony w momencie w którym dopiero uczy się współpracy między postaciami”
- 6. Co się dzieje, gdy przy spotkaniu skrzynka jest pełna?
  - Answer: Nic: narzędzie nie dochodzi i nie czeka na później.
  - Not chosen:
    - narzędzie ponad limit skrzynki — wcześniejsza decyzja doradcy dnia, zastąpiona słowami Mariusza.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia; „gorzej jak nie ma miejsca w skrzynce, nie jestem pewny co wtedy zrobić, ale chyba na ten moment po prostu nic się nie wydarzy”
- 7. Co odkrywa spotkanie rzemieślnika?
  - Answer: a — krzesiwo i oba „Skrzesaj”, z ich drzewem, także przy pełnej skrzynce. Słaby punkt: pasek „Poznano: rzemieślnik” wymienia od razu więcej rzeczy, a odkrycie nie wynika z tego, co gracz sam zrobił.
  - Not chosen:
    - b — „Skrzesaj” dopiero, gdy krzesiwo trafi do skrzynki — dwie drogi do jednego odkrycia i dodatkowy rodzaj zdarzenia w kodzie.
    - c — bez zmian — krzesiwo leży w skrzynce, a rzemieślnik i tak nie może wpisać „Skrzesaj” do programu.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „1 a”
- 8. Gdzie w oknie powitalnym stoi zdanie o narzędziu?
  - Answer: a — w punkcie „Nie rzuca czarów”, tekstami z punktu 9 *To do*. Słaby punkt: zdanie o skrzynce ginie w środku akapitu.
  - Not chosen:
    - b — osobny, czwarty punkt — okno jest wyższe i na niskim telefonie szybciej się przewija.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „2 a”

## Context

- Słowa Mariusza, 2026-12-29: „latarenka jest źle zaprojektowana no bo ona znika zanim mag ją wyniesie z wyprawy; chyba jednak lepiej gdyby ona miała ilość użyć po prostu tak jak krzesiwo, czyli byłaby takim magicznym odpowiednikiem krzesiwa”.
- Liczba 20 to tyle, ile ma w danych krzesiwo. Mariusz, 2026-12-29: „a - jak będzie za dobra to pomyślimy nad zmianą po prostu”.
- Jedno użycie za każde ognisko i brak zużycia z czasem to propozycja doradcy dnia, pokazana Mariuszowi razem z pytaniem o liczbę.
- Bez zmian zostają: kto z latarenki korzysta (tylko postacie bez energii natury), cena zrobienia i to, że rozpala tylko ognisko.
- Najbliższym wzorem w danych jest osełka: narzędzie trzymane w plecaku, które niczego nie skraca i ma ustaloną liczbę użyć (D-955).
- Latarenki mogą stać w zapisach wersji od 38 do 41, a dzisiejsza wersja to 41.
- Założenia z punktów 2 i 3 *To do* oraz brak oszczędzania użyć przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29: „Założenia bez pytania są w porządku, też jako moja decyzja”.
- Żadna gałąź umiejętności nie oszczędza użyć latarenki: „Oszczędne krzesanie” rzemieślnika działa tylko przy „Skrzesaj” (D-562).
- Zmienia się kształt zapisu gry, więc rośnie jego wersja, a jej testy robi się według `guidelines/coding-saved-game.md`.
- Bez reguły dla starych zapisów latarenka gracza przepada: czytnik starych zapisów (`carriedPiece` w `src/browser/sim/carried-team.ts`) gubi rzecz, której liczby nie zgadzają się z dzisiejszymi danymi, i wymienia ją graczowi jako straconą.
- Kod latarenki: `src/browser/sim/burning-pieces.ts`, wiersz `lantern` w `src/browser/sim/data/items.ts`, `lanternMinutes` w `src/browser/sim/data/camp.ts`, zdarzenie `lanternWentOut` w `src/browser/sim/run.ts`. Wzorem jest krzesiwo: `flintUsed` w `src/browser/sim/landing.ts` i pole `serves` jego wiersza danych.
- Kolejność: po zadaniu o krótszych testach zapisu, bo zmienia zapis gry, a przed ustaleniem trudności w zadanie o pierwszej mapie kucharza, bo kucharz bierze latarenkę na tę mapę.
- zadanie o czynności, której nie da się dodać do połowy przebudowuje to samo miejsce (zużycie latarenki w obozie w `src/browser/sim/camp-landing.ts`), więc cykl zaczyna od `main`, na którym ono już jest, albo dołącza je przed prośbą o scalenie.
- Cały dokument, z pięcioma ustaleniami, przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29: „przyjmuję, razem z trzema doprecyzowaniami i pięcioma ustaleniami”.
- Zdanie okna przy pełnej skrzynce i pozostałe założenia z punktów 7–9 *To do* (zwykłe narzędzie, nic dla gry po spotkaniu, pamięć w zapisie, narzędzie po resecie „Odkryć”): doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „Założenia bez pytania pasują, także ponowne narzędzie po resecie „Odkryć”, bo reset cofa też poznanie postaci”.
- Część o pierwszym narzędziu przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29: „Całość przyjmuję w tych granicach”.
- O zostawionym narzędziu mówi tylko okno powitalne. Kronika nie dostaje o nim wpisu, a pasek i wpis odkrycia działają jak dziś.
- Po resecie „Odkryć” narzędzie przychodzi bez okna, dopóki gracz nie przywróci podpowiedzi, bo reset zostawia listę pokazanych okien (D-402).
- Kod spotkania: `meetings` w `src/browser/sim/revealing-events.ts`, `discoveryHeld` w `src/browser/sim/game.ts`, `figureToMeet` w tym samym pliku; postać spotyka się tylko w ręcznym przejściu. Miejsce w skrzynce liczy `chestRoom` w `src/browser/sim/trip.ts`.
- Kod odkryć i okien: `revealedBy` wierszy `flint`, `flintCampfire` i `flintItem` w danych gry; `cookWindow` i `craftsmanWindow` w `src/browser/sim/data/hints.ts`.
- Zmiana nie dodaje mapy, więc nie czeka przed scaleniem na pomiar trudności (`AGENTS.md`).

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Cytaty z `foundations/decisions.md` na `origin/main`, 76717179d.

- D-1016 — What does the mage's lantern give, and what uses it up?
  > The lantern is a thing the mage makes for 6 sticks, 2 fibres and nature energy, and with which a character that has no nature energy lights campfires while it has minutes left. It starts with 360 minutes, of which each game minute of a map run that carries it takes one.
  >
  > Lying in the chest it loses none, and each lighting of the common campfire of the camp with it takes 60, or all it has left where that is less. These numbers are a start and no requirement of the game.
  - Zmiana: latarenka zaczyna z 20 użyciami, liczbą ustaloną w danych, i każde skończone rozpalenie ogniska nią, na mapie i w obozie, zabiera jedno. Upływ czasu nie zabiera nic. Cena, 40 energii natury i to, że liczby są na początek, zostają. Dotychczasowe zużycie czasem i 60 minut w obozie przechodzą do *Rejected*, z powodem Mariusza: „ona znika zanim mag ją wyniesie z wyprawy”.
- D-560 — How does a character with no nature energy light a fire?
  > „Rozpal latarenką — ognisko”, an action of the group „Ogień” too, is open to every archetype with no nature energy that has the skill it grows, while the craftsman alone strikes the flint. It is carried out outside combat on a campfire on the tile of the character, lasts 5 game minutes, uses up 2 sticks, which leave when the lighting finishes, and grows „Wytwarzanie ogniska”, no branch of which changes its time or its sticks. It needs a lantern (D-1016) in the backpack only as it starts, so a lantern that goes out meanwhile does not break it off, and a lighting an attack interrupts takes no sticks.
  - Zmiana: ostatnie zdanie. Rozpalanie zabiera jedno użycie latarenki, które schodzi razem z patykami na jego końcu, a przerwane przez napaść nie zabiera ani patyków, ani użycia. Zdanie o latarence, która gaśnie w trakcie, znika.
- D-71 — In what order does a game minute of a map run take effect?
  > A lantern in the backpack of a map run (D-1016) loses its minute in every game minute, those of combat and that of death included, before the ending action takes effect.
  - Zmiana: to zdanie znika, razem z powiązaniem z D-1016.
- D-340 — Which actions of the character give an entry of the chronicle, and how does it read?
  > The break of a pickaxe (D-953) and that of a whetstone (D-955) give each one entry of its own, „Kilof pękł” and „Osełka pękła”, with no name of an actor, at the game minute in which the action that took its last use ends. That of an iron pickaxe reads „Żelazny kilof pękł” in the same way.
  - Zmiana: dochodzi latarenka, „Latarenka pękła”, w minucie, w której kończy się rozpalanie, które zabrało jej ostatnie użycie.
- D-344 — What does the kind „Świat” of the chronicle hold, and how do its entries read?
  > „Latarenka zgasła” stands there too, in `text`, when a lantern in the backpack of a map run has no minutes left (D-1016).
  - Zmiana: to zdanie znika.
- D-451 — Where does an action take the piece it uses from?
  > „Skrzesaj” takes the piece it uses, the flint, from the backpack, where the flint lies, and none from the gear (D-560). „Naostrz” sharpens the tool the gear holds, a hatchet in a pocket or a pickaxe in the main hand, and where it uses up no stone it takes the use of a whetstone from the backpack (D-955). Besides these, only „Rozpal latarenką — ognisko”, which needs a lantern there as it starts (D-560), and the two actions at a furnace below use such a piece of the backpack.
  - Zmiana: „Rozpal latarenką — ognisko” zabiera użycie latarence z plecaka, tak jak „Skrzesaj” krzesiwu, a nie tylko wymaga jej na początku.
- D-467 — Where does the player read the wear of a piece of the gear, of a flint and of a lantern?
  > A lantern gives „Latarenka — {n}/360 min” where a flint gives its uses, and the backpack counts lanterns alone.
  - Zmiana: „Latarenka — {n}/20 użyć”. Plecak dalej pokazuje samą liczbę latarenek. Pole *Verification* mówi o „the minutes of a lantern” i idzie za zmianą.
- D-469 — Which items are single pieces with numbers of their own?
  > The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool, those of a tool being the minutes by which it shortens the action it serves and the uses it withstands before it breaks, and the lantern has one number, the minutes it starts with (D-1016). The pickaxe and the whetstone shorten no action, so their data give the uses alone (D-953, D-955).
  >
  > The lantern is kept piece by piece too and is no tool, and the data mark it neither for repair nor for binding, sharpening or patching.
  - Zmiana: latarenka jest narzędziem, które niczego nie skraca, więc dane dają jej same użycia, jak osełce. Dalej nie da się jej naprawić, związać, naostrzyć ani załatać. Przykłady w *Verification* (360 i 120 minut, „a lantern that the data give uses, as a tool”) idą za zmianą.
- D-471 — Which numbers does a piece of a kind kept piece by piece carry?
  > Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands, save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it. The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece.
  - Zmiana: przykład „the minutes of a lantern” brzmi „the uses of a lantern”.
- D-472 — How do the maker's skill and chance set a number of a piece at its making?
  > A number that the data mark as fixed, as the sharpenings of the whetstone are (D-955), is the one exception: no chance draws it, and neither the level of the maker nor a branch moves it. Of a tool to which the data give no shortening, as the pickaxe, none is drawn.
  - Bez zmian; użycia latarenki są taką ustaloną liczbą.
- D-474 — In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks?
  > The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first: at „Zabierz” (D-179), at the refill of an empty slot of the gear (D-457), at „Załóż — {rzecz}” (D-458) and at „Wyrzuć — {rzecz}” (D-484). At „Wynieś” the pieces that came first to the backpack go to the chest and the newer pieces beyond them are lost (D-179, D-183). The pick of a slot on the screen Postać and the chest of Siedziba show the pieces of one kind in that order (D-461, D-475).
  - Bez zmian; dlatego zużywa się latarenka, która przyszła pierwsza.
- D-479 — Which character skill do the making and the use of an item grow?
  > The making of the lantern (D-1016) grows „Rzucanie czaru Płomyk”, so the mage alone makes it.
  - Bez zmian, choć latarenka staje się narzędziem: jej robienie nie rozwija „Wytwarzania narzędzi”.
- D-562 — What do the branches of the craftsman's trees of making and of lighting give, and at what prices?
  > Each rank of a branch of „Krzesanie ognia” gives: „Wprawne krzesanie” −1 minute of „Skrzesaj — ognisko” and of every „Skrzesaj — {rzecz}”, never below one game minute, prices 1, 1, 1; „Oszczędne krzesanie” +25 percentage points of the chance that a finished „Skrzesaj” takes no use of the flint (D-561), prices 1, 1; „Sucha hubka”, with which „Skrzesaj — ognisko” uses up no sticks, price 3.
  - Bez zmian; „Oszczędne krzesanie” działa przy „Skrzesaj”, nie przy latarence.
- D-1004 — What does a character at the camp do, and what stops its work?
  > Lighting the campfire with a lantern is work that brings the fire back too, and it takes the lantern that came to the chest first (D-474). A thing whose recipe takes nature energy, as the lantern does, is begun only by a character that has that energy, and its lack stops the work with a reason of its own, „brak energii natury”, until the energy has come back. Where something that a making or a lighting with a lantern takes is lacking as it ends, nothing comes of it and nothing is taken.
  - Bez zmian; gdy latarenki nie ma już w skrzynce na końcu rozpalania, ognisko się nie zapala i nic nie schodzi, a gdy leży tam inna, zużywa się ta, która przyszła pierwsza.
- D-206 — What happens to a saved game state of another version?
  > Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans, the programs assigned to the characters, the hints shown, the pace, the counters of numbers and, of the camp, the minutes its campfire still burns, how many pieces of each item it leaves in the chest and the satiety and nature energy of each character. A bad or unknown value takes with it only the thing it belongs to — a piece, a skill, a program — and not the character that holds it, and a character is lost only where the data lack its archetype, its gear then going to the chest. In a saved game state from before the kinds of programs (D-991) every program is a map program, and the program picked for a character, or else the one it used last, is the map program assigned to it, and where no map program can be kept the game adds one empty one.
  >
  > The version rises with every change of the shape, and also with a change that leaves the shape as it is but after which an older document describes a game the rules no longer make, in which something new would never come to the player.
  - Bez zmian; wersja zapisu rośnie, a latarenka ze starego zapisu przechodzi według pytania 1. Zmiana: do listy przenoszonych rzeczy dochodzi to, które postacie zostawiły narzędzie.
- D-541 — How does an archetype come into the game?
  > The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there; the map run stops as at every discovery (D-122). From then on the player picks, when creating a character, any archetype the Understanding holds, for the whole account (D-52).
  - Zmiana: poznana postać zostawia w skrzynce jedną sztukę swojego narzędzia, rzemieślnik krzesiwo, a kucharz latarenkę, raz, w chwili poznania i tylko wtedy, gdy jest na nią miejsce.
- D-121 — What brings each action, item and condition of the first maps into the Understanding?
  > The first flint crafted brings „Skrzesaj — ognisko” and „Skrzesaj”, and with them their tree, „Krzesanie ognia” (D-195). The first finished „Skrzesaj”, of a campfire or of a thing to light, brings „Zasil” and not the condition „Energia natury”.
  >
  > The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox; „Napraw” enters the Understanding together with its tree, „Wytwarzanie broni” (D-195), „Naostrz” with „Wytwarzanie narzędzi” and „Załataj” with „Wytwarzanie ubrań”, as „Ucisk” enters with its own. The first attack of the bear brings the bear and the spells „Żar” and „Szron”, beside what the first attack of any creature brings (D-143).
  - Zmiana: oba „Skrzesaj” z drzewem „Krzesanie ognia” przychodzą ze spotkaniem rzemieślnika, a nie z pierwszym zrobionym krzesiwem; to samo spotkanie przynosi krzesiwo. Z uzasadnienia znika „from the meeting to the first stone in the chest the craftsman lights no fire”, a zdanie „and both „Skrzesaj” with the first flint crafted” mówi o spotkaniu. Przykłady w *Verification* o pierwszym zrobionym krzesiwie idą za zmianą.
- D-1017 — What does the meeting of the cook bring into the Understanding?
  > The meeting of the cook (D-541) brings the lantern (D-1016) and „Rozpal latarenką — ognisko”. The first finished „Rozpal latarenką — ognisko” brings „Zasil” and not the condition „Energia natury”, as the first finished „Skrzesaj” does (D-121).
  - Reguła bez zmian, wzór dla spotkania rzemieślnika. Zmiana w uzasadnieniu: ze zdania „so the meeting itself brings the lighting, and not the first lantern made, as the first flint does” znika porównanie z krzesiwem.
- D-1006 — When does the player learn a recipe of a dish?
  > Work at the camp discovers nothing.
  - Reguła bez zmian. Zmiana w *Verification*: przykład „the first flint of the game made at the camp bringing neither „Skrzesaj” nor its tree into the Understanding” traci sens, bo rzemieślnik zna oba „Skrzesaj” od spotkania; potrzebny jest inny przykład.
- D-1019 — How does the game introduce an archetype the player meets on a map?
  > Every archetype a player meets on a map is introduced to the player by a window of the tutorial of its own (D-482), which stands in the game's data and holds the picture of the archetype (D-272), the small heading „Nowa postać”, the archetype's name, one sentence, three points and „Rozumiem”. The window stands at the meeting: on the screen of the map run as the game stops at the discovery, and after „Rozumiem” the game stays paused with the band „Poznano: …” waiting. Where the player has not closed it there, it stands at the next entry to Siedziba at which the archetype is known, also for a player who met the archetype before the game had its window, for a meeting in the minute the map run ends and once the hints are brought back (D-528).
  - Zmiana: jedno zdanie punktu o ogniu mówi o narzędziu zostawionym w skrzynce i stoi tylko wtedy, gdy ono tam doszło; to, skąd wziąć następne, stoi zawsze.
- D-1020 — What does the player learn before the entry of the rules the character will not carry out?
  > a flint at the start for a new craftsman — no cost to the product known; advice for other actions too, as „Otul → załóż ubranie” — each has to be thought up and corrected at a change of the game; the other lighting given always — on Las — matecznik the advice cannot be followed, since nothing can be brought in (D-560).
  - Zmiana: ta droga znika z *Rejected*, bo Mariusz ją wybrał, w postaci narzędzia zostawionego przy spotkaniu; jego powód stoi w pytaniu 5. Reguły karty zostają bez zmian.
- D-470 — Where do the numbers of an item's piece come from?
  > The numbers of a piece come from its maker — the character skills and the branches the character holds at the moment the piece is made — and from chance at the moment it is made or won.
  - Bez zmian; zostawione krzesiwo to rzecz bez wytwórcy, więc liczby daje jej sam los.
- D-548 — What does the carrying of a saved game state add to what the player and a character know?
  > Carrying adds to the Understanding of the document what a new game holds from its start and what follows from the held itself, again until nothing new comes: a character skill tree, where the Understanding holds a pair of verb and target that the tree grows and the data give the tree no event of its own, and an entry whose event in the data is itself the discovery of an entry held — a tree discovered, a creature that attacks, an archetype met or an item that lies on a tile. It adds as well the archetype of every carried character and the tree of every skill in which such a character has practice or ranks. Any other event is one of play, which carrying never supposes, so it adds nothing, and what carrying adds counts on the screen Wiedza as not yet seen (D-531).
  - Bez zmian; dlatego gracz, który zna rzemieślnika, dostaje oba „Skrzesaj” przy przeniesieniu zapisu.
- D-386 — Which game states does the load of a saved game state admit?
  > The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted.
  - Bez zmian; limit skrzynki pilnuje także tego ruchu.

## Settlements to record

Candidates: 9 shown, 9 accepted — 2026-12-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Latarenka ma 20 użyć, każde skończone rozpalenie ogniska nią zabiera jedno, na mapie i w obozie, a upływ czasu nie zabiera nic. | sentence of D-1016 | słowa Mariusza w *Context*; jedno użycie za ognisko: propozycja doradcy dnia; droga niewybrana: 360 minut upływających na mapie i 60 za rozpalenie w obozie — „ona znika zanim mag ją wyniesie z wyprawy” | Czy w obozie rozpalenie dalej kosztuje więcej niż na mapie. |
| 2 | Użycia latarenki są ustalone: nie zmienia ich ani los, ani poziom maga, ani gałąź. | sentence of D-1016 | pytanie 2 | Czy losować użycia jak przy krzesiwie. |
| 3 | Użycie latarenki schodzi razem z patykami na końcu rozpalania, a przerwane rozpalanie nie zabiera nic. | sentence of D-560 | *To do*, punkt 2; założenie przyjęte przez doradcę dnia, 2026-12-29 | Czy użycie schodzi na początku rozpalania. |
| 4 | Zużyta latarenka daje w kronice „Latarenka pękła”, jak każde inne narzędzie. | sentence of D-340 | pytanie 3 | Czy zostawić „Latarenka zgasła”. |
| 5 | Latarenka z zapisu, w którym ma jeszcze minuty, wchodzi do gry jako nowa, z 20 użyciami; latarenka z użyciami zachowuje swoje zużycie. | data or code: `src/browser/sim/carried-team.ts` | pytanie 1 | Czy przeliczać minuty na użycia albo pozwolić latarence przepaść. |
| 6 | Spotkana postać raz, w chwili poznania, zostawia w skrzynce pierwsze narzędzie: rzemieślnik krzesiwo, kucharz latarenkę; gra, która już zna postać, nic nie dostaje. | sentence of D-541 | pytanie 5 | Czy narzędzie dostaje każda nowa postać tego archetypu. |
| 7 | Gdy przy spotkaniu w skrzynce nie ma miejsca, narzędzie nie dochodzi i nie czeka na później. | sentence of D-541 | pytanie 6 | Czy włożyć narzędzie ponad limit albo oddać je później. |
| 8 | Spotkanie rzemieślnika odkrywa krzesiwo i oba „Skrzesaj”, także gdy krzesiwo nie zmieściło się w skrzynce. | sentence of D-121 | pytanie 7 | Czy zostawić odkrycie przy pierwszym zrobionym krzesiwie. |
| 9 | Okno powitalne mówi o zostawionym narzędziu tylko wtedy, gdy ono doszło, a skąd wziąć następne, mówi zawsze. | sentence of D-1019 | pytania 5 i 8, słowa doradcy dnia z 2026-12-29 | Czy okno zawsze mówi o narzędziu w skrzynce. |

## Out of scope

- Ratunek dla gracza, który stracił pierwsze narzędzie: gdy postać zginie, mając je przy sobie, następne trzeba zrobić. Mariusz przyjął ten koszt.
