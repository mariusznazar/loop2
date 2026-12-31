---
title: "loop2: temperatura i wyciszone umiejętności z miejsca, w którym stoi postać"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["the project's note", "the plan of project 7", "the definition of project 7", "the note of the carcass task"]
---

# loop2: temperatura i wyciszone umiejętności z miejsca, w którym stoi postać

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — zasady-z-kafelka
Defect introduced by: none

## Description

### Need

- W podróży postać przechodzi z krainy do krainy, a każda kraina ma swoją temperaturę i swoje wyciszone umiejętności. Dziś gra czyta jedno i drugie z całej mapy, po jej nazwie, w wielu plikach.
- Gdy zasady pytają o miejsce, w którym stoi postać, następne zadanie planu (przebieg-podrozy) dokłada podróż w jednym punkcie, zamiast poprawiać każdą zasadę osobno.
- Gracz tej zmiany nie widzi.

### To do

1. O temperaturę otoczenia i o wyciszone umiejętności trwającego przejścia gra pyta w jednym punkcie, który odpowiada dla miejsca, w którym postać stoi w tej chwili:
   - na mapie gry każde pole ma temperaturę i wyciszone umiejętności z danych mapy, także te, które mapa wycisza ponad swoją krainę;
   - na kafelku świata podróży temperatura jest temperaturą tego kafelka, a wyciszone są dokładnie umiejętności jego krainy, nigdy te, które wycisza ponad nią jakaś mapa.
2. Z tego punktu korzysta każda zasada trwającego przejścia, która dziś czyta temperaturę albo wyciszone umiejętności z mapy:
   - stygnięcie ciała i minuty do wychłodzenia;
   - czas, cena i skutek czynności, z kupionymi gałęziami;
   - wysokość plecaka;
   - walka, także czary i kupione gałęzie w turach;
   - moc zaklętych rzeczy, w broni i w ubraniu;
   - wybór reguły, repertuar postaci, powód pominięcia reguły i znak reguły, która nie ruszy;
   - to, co z tych wartości pokazuje ekran przejścia: wartości ciała z objaśnieniami, wyposażenie, edytor programu i wybór w regule.
3. Odpowiedź nie jest zapamiętywana na całe przejście: po przejściu postaci na inny kafelek zasady pytają o nowy. Dotyczy to też dwóch rzeczy, które ręczne przejście liczy dziś raz na wiele minut:
   - listy reguł, które postać może wykonać; po zmianie miejsca jest liczona od nowa jeszcze przed wyborem reguły w tej samej minucie;
   - zapamiętanego wyniku szukania znaków reguł, który dziś rozpoznaje się po mapie i postaci.
4. Tam, gdzie postać jeszcze nie jest w przejściu, gra dalej pyta o mapę: strona mapy, karta wysyłania, rzeczy na drogę, czekanie na komplet i start przejścia, także w pętli, w ocenie programu i w przyrządzie do pomiaru. Tak samo ostrzeżenia i braki przy „Restart”, bo mówią o następnym wejściu.

### Acceptance criteria

- Te same przejścia map dają przed zmianą i po niej ten sam wynik. Przed scaleniem dowodzi tego porównanie całego stanu na końcu każdego przejścia, co do wartości, na kodzie, od którego zaczyna się gałąź, i na kodzie po zmianie:
  - każdy program wzorcowy gra swoją mapę na ziarnach 1–500, z tymi samymi ustawieniami po obu stronach;
  - programy z zaklętą rzeczą (`slopeRidgeWarmTunic`, `forestLairFlameClub`) grają z zaklęciem;
  - programy z czarami i z zaklętą bronią grają też na mapach „Martwa strefa” i „Pustkowie — głusza”, na tych samych ziarnach;
  - najpierw mała próba pokazuje, że porównanie wykrywa celowo zepsutą temperaturę i, osobno, celowo zepsute wyciszanie; praca jest podzielona na równoległe części.
- Dwa pełne pomiary (`progression --full`) liczy GitHub, a scalenie na ich wynik nie czeka. Pomiar „przed” wykonawca zamawia na starcie, na `main` po scaleniu tuszy, a „po” w chwili otwarcia prośby o scalenie. W jej opisie stoją adresy obu przebiegów.
- Test pyta wspólny punkt o kafelki świata podróży i pokazuje, że kafelek Pustkowia w świecie podróży nie wycisza żadnej umiejętności, chociaż mapa „Pustkowie — głusza” wycisza cztery czary walki, a kafelek Martwej strefy wycisza wszystko, co jej kraina, i że każdy z nich podaje własną temperaturę.
- Test pokazuje, że pałka z „szronem” w rękach rzemieślnika nie zabiera wilkowi tury na mapie „Martwa strefa”, a na mapie „Las” zabiera.
- W zasadach trwającego przejścia i na jego ekranie nie zostaje odczyt temperatury ani wyciszonych umiejętności po nazwie mapy, poza tym jednym punktem i miejscami z punktu 4. W opisie prośby o scalenie stoi lista miejsc sprawdzonych po scaleniu tuszy.
- Kształt zapisu gry i numer jego wersji się nie zmieniają.
- Żaden napis na ekranie się nie zmienia.

### Questions to settle

- 1. Czy w podróży ciało chłodzi temperatura kafelka, na którym stoi postać?
  - Answer: Tak. Przyjęty koszt: zdanie stoi w dzienniku decyzji, zanim ktokolwiek wyruszy w podróż.
  - Not chosen:
    - nie zapisywać teraz — wykonawca może przyjąć jedną temperaturę na całą krainę, a zdanie musi dopisać zadanie 2
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „1 a”
- 2. Czy w podróży wyciszone są umiejętności krainy, w której stoi postać, razem z mocą zaklętych rzeczy, gdy kraina wycisza zaklinanie?
  - Answer: Tak. Przyjęty koszt: jak w pytaniu 1.
  - Not chosen:
    - nie zapisywać teraz — wykonawca sam zgaduje, czy zaklęte rzeczy milkną w podróży, a zdanie dopisuje zadanie 2
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „2 a”
- 3. Kiedy test sprawdza, że postać po przejściu do innej krainy od razu gra według nowej?
  - Answer: W zadaniu 2 planu, gdy po świecie podróży da się chodzić. Przyjęty koszt: błąd przy samym przejściu przez granicę wyjdzie dopiero tam.
  - Not chosen:
    - już teraz — trzeba zbudować przejście na niby, tylko dla testu, które zadanie 2 zastąpi prawdziwym
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „3 a”
- 4. Czym zadanie dowodzi, że przejścia map dają ten sam wynik?
  - Answer: Przed scaleniem porównaniem całych wyników przejść, z zaklęciami i z mapami, które wyciszają umiejętności, a dwa pełne pomiary odbywają się obok i scalenia nie wstrzymują. Porównuje je po scaleniu doradca dnia; różnica to nowe zadanie naprawcze przed zadaniem 4 planu. To wyjątek od `guidelines/coding-simulation-module.md` co do kolejności, tylko dla tego zadania. Przyjęty koszt: wykonawca dopisuje skrypt porównania, a błąd widoczny tylko w całej drodze gracza z wprawą wyjdzie po scaleniu.
  - Not chosen:
    - dwa pełne pomiary przed scaleniem, jak każe reguła — ponad 3 godziny każdy według doradcy dnia, a porównują głównie udziały wygranych
    - ten sam dowód i stała zmiana reguły w wytycznych i w skillu — małe zadanie rośnie o zmianę zasad pracy, której sposób nie jest wypróbowany
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „1 a, z Twoim uzupełnieniem o zaklęte rzeczy i wyciszanie” oraz „dwa pełne pomiary z wytycznych też się odbywają, ale na GitHubie, równolegle i bez wstrzymywania scalenia”

## Context

- Cel w planie: „Temperaturę i wyciszone umiejętności gra bierze z miejsca, w którym stoi postać, a nie z mapy, a te same przejścia map dają przed zmianą i po niej ten sam wynik.”
- Definicja projektu, „In scope”, punkty 4 i 16: temperatura zostaje rzeczą do pilnowania, a podróż bierze krainy takie, jakie są na mapach.
- Kod odczytany na `main`, `41339c38b`, przed scaleniem tuszy.
- Temperaturę czytają: `mapCooling` w `src/browser/sim/body.ts`, wołane w minucie gry (`minuteBeforePick` w `run.ts`), przy liczeniu notatek (`needNotes`) i w `src/browser/view/body-row.ts` (ramka temperatury), a wprost `bodyExplanation` w tym samym pliku; dla mapy przed wejściem `map-card.ts` i `view/map-lines.ts`.
- Wyciszone umiejętności daje `suppressedOn` w `src/browser/sim/skills.ts`, a z niego `skillsOn`. Biorą je w `src/browser/sim/`:
  - `run.ts`, `activity-start.ts`, `program.ts`, `combat.ts`, `cooking.ts`, `furnace.ts`, `enchanting.ts` (`powerOf`);
  - `character.ts` (`backpackCap`, `backpackRoom`), a przez nie `gathering.ts`, `extraction.ts`, `landing.ts`, `loot.ts`, `branch-actions.ts`, `trip.ts`, `revealing-events.ts`;
  - `understanding.ts` (`suppressedPair`, `characterReach`, `reachOf`, `editorRepertoire`), `rule-conditions.ts`, `rule-faults.ts`, `fault-marks.ts`, `run-readouts.ts`, `game.ts` (`programOf`).
- Na ekranie biorą je: `body-row-cells.tsx`, `gear-lines.ts`, `item-target-pick.ts`, `program-editor.ts`, `rule-picks.ts`, a wysokość plecaka `backpack-badges.ts` i `run-screen.tsx`.
- Te same funkcje służą też przed wejściem na mapę: `unusable-rules.ts`, `waiting-loop.ts`, `waited-things.ts`, `send-card.tsx`, `waiting-lines.ts`, start w `game.ts` (`startRun`), `loop.ts` (`beginRun`), `judging.ts` i `balance/engine.mjs` (`startOf`), a przy „Restart” `run-header.tsx` i `end-window.tsx` (`tripWarnings`). W obozie nie ma mapy i nic nie jest wyciszone.
- Listę reguł, które postać może wykonać, daje `programOf`. W `passMinutes` (`game.ts`) powstaje przed pętlą minut (`programNow`) i ponownie tylko po odkryciu. `loop.ts` (`advanceLoopRun`), `judging.ts` i `balance/engine.mjs` też liczą ją raz, ale grają tylko mapy, a podróż nie ma pętli ani oceny programu, więc tam zostaje jak jest.
- `faultSearch` w `fault-marks.ts` pamięta wynik pod kluczem z nazwy mapy i numeru postaci.
- Testy podają zasadom mapę zmienioną w miejscu, na przykład z inną temperaturą, a przyrząd do pomiaru zmienia mapy w pamięci. Odczyt wprost z danych mapy po jej nazwie mógłby pominąć mapę podaną przez test.
- O umiejętności gra pyta prawie w każdej minucie, więc wolny wspólny punkt wydłuża pomiar. Kafelka podróży (`journeyTile`), który powstaje z ziarna przy każdym pytaniu, żadna mapa nie używa.
- Kolejność w minucie daje D-71: ciało stygnie przed skutkiem kończącej się czynności. W minucie wejścia na kafelek ciało stygnie więc jeszcze według poprzedniego, a następną czynność postać wybiera już na nowym. Na mapie tego nie widać, bo każde pole ma te same liczby.
- Świat podróży jest w kodzie, ale nikt po nim jeszcze nie chodzi: `journey-tiles.ts`, `journey-world.ts`, `data/lands.ts` (`LANDS`, `suppresses`).
- Dowód „ten sam wynik” opisuje sekcja „A rebuild of the simulation” w `.claude/skills/loop2-balance/SKILL.md`. Zmiana rusza kod zaklętych rzeczy, a `sweep` gra je bez zaklęcia, więc reguła każe tu dwa pełne pomiary przed scaleniem. To zadanie odstępuje od niej co do kolejności (*Questions to settle*, pytanie 4), a samej reguły w wytycznych i w skillu nie zmienia.
- Podobne porównanie, 69 programów na ziarnach 1–500, zrobiono w https://github.com/mariusznazar/loop2/pull/321.
- Do sprawdzenia po scaleniu tuszy, przed początkiem pracy (z opisu `the note of the carcass task`; planu wdrożenia ani zmian na gałęzi `task/tusze-i-mieso` 2026-12-31 jeszcze nie było):
  - czy nowa czynność „Opraw”, jej gałęzie „Szybkie oprawianie” i „Dokładne cięcie” i znak reguły „Opraw” bez tuszy na liście „Wynieś” czytają umiejętności po nazwie mapy — jeśli tak, przechodzą na wspólny punkt;
  - jak wygląda wysokość plecaka i wolne miejsce po przejściu na liczenie miejsc: `backpackCap`, `backpackRoom` i miejsca, które je wołają, także łup z listy „Wynieś”;
  - czy doszły nowe pliki albo nowe odczyty: szukać `suppressedOn`, `skillsOn`, `suppresses`, `ambientTemperature`, `mapCooling`, `powerOf`, `backpackCap` i `backpackRoom` w `src/browser/` i w `balance/`;
  - czy lista plików wyżej dalej się zgadza;
  - numer wersji zapisu: tusze biorą 48, a to zadanie go nie zmienia.
- Zadanie nie idzie naraz z tuszami ani z zadaniami, które ruszają te same pliki.
- Rozstrzygnięcia tego zadania są zdaniami istniejących decyzji, więc numeru od D-1380 nie bierze.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-58: „A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C, and the ambient temperature stands in the game map's data.” Zmiana: dochodzi zdanie z wiersza 1 w *Settlements to record*.
- D-120: „On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126).” oraz „Where the map suppresses „Zaklinanie przedmiotów”, the power in an enchanted piece (D-791) does not act there either, in a weapon or in clothing, whichever character uses the piece, and the piece keeps its enchantment, whose power acts again on another map.” Zmiana: dochodzi zdanie z wiersza 2 w *Settlements to record*.
- D-71: „Outside combat a game minute takes effect in this order: the character's body cools by the map's ambient temperature and warms by what burns on its tile and by Otulina wherever the character stands, […] otherwise burning loses a minute, tiles renew, the ending action takes effect, completion is checked, and a continuing run tries an eligible attack before the ordinary program pick”. Bez zmiany.
- D-1161: „A land is a pattern in the game's data: the bounds of the ambient temperature, of the chance, the stock and the time of renewal of each resource, together with the skills it suppresses.” Bez zmiany.
- D-1162: „while the rules of the land stay the same.” Bez zmiany.
- D-1340: „A game map of a land suppresses every character skill its land suppresses, and it may suppress others of its own, which neither its land nor a journey takes over.” Bez zmiany.
- Plan nie przypisuje temu zadaniu żadnego wpisu z definicji.

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-31

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | W podróży ciało chłodzi temperatura kafelka, na którym stoi postać. | sentence of D-58 | *Questions to settle*, pytanie 1; definicja projektu, „Touched parts and decisions”: „ciało chłodzi temperatura mapy, a w podróży krainy” | czy brać temperaturę kafelka, czy jedną liczbę na całą krainę |
| 2 | W podróży wyciszone są umiejętności krainy, w której stoi postać, razem z mocą zaklętych rzeczy, gdy kraina wycisza zaklinanie. | sentence of D-120 | *Questions to settle*, pytanie 2; definicja projektu, „Touched parts and decisions”: „umiejętności wycisza mapa, a w podróży kraina, w której postać stoi” | czy zaklęte rzeczy milkną w podróży tak jak na mapie |

## Out of scope

- Przeciwnik, szansa i przerwa napaści zostają przy mapie, razem z `attack-cooldown.ts` i napaścią w `run.ts`; z krainy bierze je zadanie 8 planu.
- Pozostałe rzeczy czytane z mapy: zasoby, czas kroku, limity wejścia i wyjścia, warunek rozwiązania, karmieni. Podróż daje im własne źródło w zadaniu 2 planu.
- Chodzenie postaci po świecie podróży i test przejścia przez granicę krain — zadanie 2 planu.
- Słowa „na tej mapie” i „tu” na ekranie podróży — zadanie 4 planu, które ten ekran pokazuje.
