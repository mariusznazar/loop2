# Handoff — executor of Slice 1

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 1 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-1-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-1/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 1 — the tests quote the changed decisions, and what an action takes stands once

- **Goal:** Two goals, and the game plays as before. First, every line `decision:` of the tests that quotes a sentence which the writing of the entries of the table *Foundation entries* changed quotes the sentence as it stands now: the agent finds them with the foundation check, writes a replacement script in its own working directory that changes these comment lines alone, runs it once and does not edit them by hand. A test whose assertion, and not only its quote, contradicts the new sentence keeps its assertion here and is named in the report with the slice that changes it (Slice 4 for places in the simulation, Slice 5 for places on the screens). Second, two of the four doubled rules of To do, 6 go. The things that an action takes from the chest are read from the price of the action, so the switch `takenBy` over the kinds of action is gone and its line leaves the list of places in `guidelines/coding-simulation-module.md`; the note there on `takenBy` goes with it. The question whether the product of a making fits in the chest has one function that both the start and the end of a making and of a cooking at the camp call, on one reckoning of the room of the chest: `chestRefusal` is already shared by the two starts, so what goes is its own formula of the room beside `chestRoom` and the one at the end of an action. The counter of the backpack in `backpack-badges.ts` and `run-screen.tsx` names what it shows places and not pieces, since D-311 and D-515 now speak of places; every thing takes one place, so the screen does not change.
- **Change:** `tests/sim/*.test.mjs` · `tests/view/*.test.mjs` · `tests/browser/*.test.mjs` · `src/browser/sim/waited-things.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-landing.ts` · `guidelines/coding-simulation-module.md` · `tests/balance/*.test.mjs` · `src/browser/view/backpack-badges.ts` · `src/browser/view/run-screen.tsx`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `tests/sim/waited-things.test.mjs` · `src/browser/sim/action-price.ts` · `src/browser/sim/trip.ts` · `tests/invariants/test_new_mechanic_entries.py` · `docs/task-cycles/tusze-i-mieso/task.md:51-53` To do, 6 · `docs/task-cycles/tusze-i-mieso/task.md:217-261` Decisions in play · `docs/task-cycles/tusze-i-mieso/task.md:263-286` Settlements to record · `foundations/decisions.md:1027-1038` D-1040 · `foundations/decisions.md:1040-1053` D-1070 · `foundations/decisions.md:11960-11981` D-1004 · `foundations/decisions.md:7542-7562` D-64 · `foundations/decisions.md:11064-11084` D-50 · `foundations/invariants.md:1628-1636` new-mechanic-entries · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:1018-1026` trip-transfer · `foundations/invariants.md:227-235` simulation-inputs · `foundations/part_map.md:37-58` simulation · `foundations/part_map.md:152-172` agent-workflow · `foundations/glossary.md:32-37` camp program · `foundations/glossary.md:111-116` at the camp · Foundation entries, rows 1-30
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** none
- **Checks:** existing tests hold the behaviour: before each build or test at least 5 GB of memory free; `npm test -- tests/sim/waited-things.test.mjs`; `npm test -- tests/sim/camp-pick.test.mjs`; `npm test -- tests/sim/camp-landing.test.mjs`; `npm test -- tests/sim/camp-cooking-pick.test.mjs`; `npm test -- tests/sim/free-places.test.mjs`; `npm test -- tests/invariants/test_new_mechanic_entries.py`; `npm test -- tests/sim/import-cycles.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, with no finding on a quote; `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'takenBy'` finds nothing
- **Depends on:** Foundation entries, rows 1-30

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Surowego mięsa nikt nie je: suszy je każda postać, jak jagody, także w obozie, a gotowanie to potrawa mięsna z przepisu. — D-1310
- Settlements to record, row 2 — Mięso jest na razie jedno, z wilka i z niedźwiedzia takie samo, a z niedźwiedzia jest go więcej. — D-1311
- Settlements to record, row 3 — Oprawianie rozwija osobne drzewo kucharza „Oprawianie”, na razie bez gałęzi „Przynęta”. — D-1312
- Settlements to record, row 4 — Tusza wpada do plecaka, dopóki jest ich tam mniej, niż mówi lista „Wynieś”. — D-480
- Settlements to record, row 5 — Lis nie zostawia tuszy. — D-480
- Settlements to record, row 6 — Tuszę, mięso i suszone mięso odsłania pierwsze pokonane zwierzę, a „Opraw” i drzewo spotkanie kucharza. — D-121, D-1017
- Settlements to record, row 7 — „Oprawianie” nie ma gałęzi, która nie jest liczbą; wyjątek obowiązuje do powrotu „Przynęty”. — D-770
- Settlements to record, row 8 — Na mapę, która prosi o karmienie albo wymaga potrawy, tusze i mięso nie wchodzą ze skrzynki, tak jak jedzenie. — D-1092, D-1290
- Settlements to record, row 9 — Głód nie zatrzymuje w obozie suszenia mięsa. — D-1004
- Settlements to record, row 10 — Oprawianie nie wymaga noża ani ognia, a napaść przerywa je bez straty tuszy. — D-1313
- Settlements to record, row 11 — „Zapas” liczy sztuki, a liczniki plecaka i skrzynki oraz „Wolne miejsca w plecaku” liczą miejsca. — D-376
- Settlements to record, row 13 — Rzecz z listy, która się nie mieści, nie zatrzymuje następnych. — D-179
- Settlements to record, row 14 — Ocena programu, pętla i ręczne przejście czytają listę „Wynieś” od początku przejścia tak samo. — D-439
- Settlements to record, row 15 — O tuszy, która się nie zmieściła, kronika mówi „za mało miejsca w plecaku”, a o tuszy spoza listy milczy. — D-1314
- Settlements to record, row 16 — Reguła „Opraw” bez tuszy na liście „Wynieś” i „Zabierz” dostaje ostrzeżenie, które odsyła do listy. — D-1315
- Settlements to record, row 17 — W programie obozowym można oprawiać tusze. — D-992

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. New: raw meat is eaten by nobody, any character dries it — D-1310
- Foundation entries, row 2 — 2. New: one kind of meat from every animal, more of it from the bear — D-1311
- Foundation entries, row 3 — 3. New: the cook's own tree „Oprawianie”, its two branches, prices and effects, without „Przynęta” — D-1312
- Foundation entries, row 4 — 4. New: dressing asks for no knife and no fire, and an attack breaks it off without the loss of the carcass — D-1313
- Foundation entries, row 5 — 5. D-64 — D-64 — D-64
- Foundation entries, row 6 — 6. D-50 — D-50 — D-50
- Foundation entries, row 7 — 7. D-480 — D-480 — D-480
- Foundation entries, row 8 — 8. D-479 — D-479 — D-479
- Foundation entries, row 9 — 9. D-1004 — D-1004 — D-1004
- Foundation entries, row 10 — 10. D-121 — D-121 — D-121
- Foundation entries, row 11 — 11. D-1017 — D-1017 — D-1017
- Foundation entries, row 12 — 12. D-770 — D-770 — D-770
- Foundation entries, row 13 — 13. D-1092 — D-1092 — D-1092
- Foundation entries, row 14 — 14. D-1290 — D-1290 — D-1290
- Foundation entries, row 15 — 15. D-376 — D-376 — D-376
- Foundation entries, row 16 — 16. D-179 — D-179 — D-179
- Foundation entries, row 17 — 17. D-439 — D-439 — D-439
- Foundation entries, row 18 — 18. D-340 — D-340 — D-1314
- Foundation entries, row 19 — 19. D-305 — D-305 — D-1315
- Foundation entries, row 20 — 20. D-992 — D-992 — D-992
- Foundation entries, row 21 — 21. D-65 — D-65 — D-65
- Foundation entries, row 22 — 22. D-184 — D-184 — D-184
- Foundation entries, row 23 — 23. D-187 — D-187 — D-187
- Foundation entries, row 24 — 24. D-188 — D-188 — D-188
- Foundation entries, row 25 — 25. D-311 — D-311 — D-311
- Foundation entries, row 26 — 26. D-495 — D-495 — D-495
- Foundation entries, row 27 — 27. D-496 — D-496 — D-496
- Foundation entries, row 28 — 28. D-290 — D-290 — D-290
- Foundation entries, row 29 — 29. D-289 — D-289 — D-289
- Foundation entries, row 30 — 30. D-487 — D-487 — D-487

## Rows of the plan's *Foundation entries* that your section names

| 1. New: raw meat is eaten by nobody, any character dries it | decision | Settlements to record, row 1 | Slices 9, 14 | entry: D-1310
| 2. New: one kind of meat from every animal, more of it from the bear | decision | Settlements to record, row 2 | Slices 9, 12 | entry: D-1311
| 3. New: the cook's own tree „Oprawianie”, its two branches, prices and effects, without „Przynęta” | decision | Settlements to record, row 3 | Slices 11, 13 | entry: D-1312
| 4. New: dressing asks for no knife and no fire, and an attack breaks it off without the loss of the carcass | decision | Settlements to record, row 10 | Slices 12, 14 | entry: D-1313
| 5. D-64 | decision | projected entry of the task | Slices 1, 4, 5 | entry: D-64
| 6. D-50 | decision | projected entry of the task | Slices 1, 4, 5 | entry: D-50
| 7. D-480 | decision | projected entry of the task; Settlements to record, rows 4 and 5 | Slice 10 | entry: D-480
| 8. D-479 | decision | projected entry of the task | Slices 9, 13 | entry: D-479
| 9. D-1004 | decision | projected entry of the task; Settlements to record, row 9 | Slice 14 | entry: D-1004
| 10. D-121 | decision | Settlements to record, row 6 | Slices 9, 10 | entry: D-121
| 11. D-1017 | decision | Settlements to record, row 6 | Slices 12, 13 | entry: D-1017
| 12. D-770 | decision | Settlements to record, row 7 | Slice 13 | entry: D-770
| 13. D-1092 | decision | Settlements to record, row 8 | Slices 2, 9 | entry: D-1092
| 14. D-1290 | decision | Settlements to record, row 8 | Slices 2, 9 | entry: D-1290
| 15. D-376 | decision | Settlements to record, row 11 | Slice 4 | entry: D-376
| 16. D-179 | decision | Settlements to record, row 13 | Slice 4 | entry: D-179
| 17. D-439 | decision | Settlements to record, row 14 | Slices 10, 18 | entry: D-439
| 18. D-340 | decision | Settlements to record, row 15 | Slice 15 | entry: D-1314
| 19. D-305 | decision | Settlements to record, row 16 | Slices 16, 17 | entry: D-1315
| 20. D-992 | decision | Settlements to record, row 17 | Slice 14 | entry: D-992
| 21. D-65 | decision | Decisions in play: places instead of pieces | Slice 4 | entry: D-65
| 22. D-184 | decision | Decisions in play: places instead of pieces | Slice 5 | entry: D-184
| 23. D-187 | decision | Decisions in play: places instead of pieces | Slices 4, 5 | entry: D-187
| 24. D-188 | decision | Decisions in play: places instead of pieces | Slice 5 | entry: D-188
| 25. D-311 | decision | Decisions in play: places instead of pieces | Slices 4, 5 | entry: D-311
| 26. D-495 | decision | Decisions in play: the thresholds of „Oprawianie” | Slice 13 | entry: D-495
| 27. D-496 | decision | Decisions in play: the tiers of its branches | Slice 13 | entry: D-496
| 28. D-290 | decision | Decisions in play: „Opraw” in the group „Żywność” | Slice 12 | entry: D-290
| 29. D-289 | decision | Decisions in play: „Opraw” greyed while no carcass is known | Slice 12 | entry: D-289
| 30. D-487 | decision | Decisions in play: where meat and dried meat come from | Slice 15 | entry: D-487

## Passages of the task that your *Read* names

### task.md:51-53 To do, 6

6. **Pierwszy kawałek, bez zmiany gry.** Zanim dojdzie oprawianie, znikają cztery zasady zapisane podwójnie. Dwie pierwsze to lista rzeczy, które czynność w obozie zabiera (`waited-things.ts` powtarza cenę z `actionPrice` w `program.ts`), i pytanie, czy wynik zmieści się w skrzynce (osobno w wytwarzaniu i w gotowaniu). Dwie następne odłożył do tego zadania przegląd po mapie kucharza (the author's note ramy_mechanik_loop2, „Znane powtórzenia”); po naprawie ich wiersze stamtąd znikają:
   - Ręczna lista rzeczy, których nie wolno wnieść na mapę z karmieniem (`keepsOut` w `src/browser/sim/data/map-rows-cook.ts`), i taka sama lista na dwóch mapach, które wymagają potrawy („Las — młodnik” w `map-rows-orders.ts`, „Zbocze — hala” w `map-rows-ore.ts`). Listę wylicza kod z danych rzeczy albo sprawdzenie w `src/browser/sim/data/map-checks.ts` pilnuje każdej takiej mapy. Samo „jest jedzeniem” nie wystarczy, bo zakaz obejmuje też tusze i surowe mięso (punkt 2). Zmienia to D-1092 i D-1290, które dziś każą dopisywać jedzenie ręcznie.
   - Dwie ręczne listy czynności, które biorą rzecz z plecaka: `TAKE_FROM_BACKPACK` w `src/browser/view/rule-picks.ts` i `USES_BACKPACK` w `src/browser/view/scene-gathering.ts`. Widok czyta to z ceny czynności (`src/browser/sim/action-price.ts`) albo z tabeli, w której brak wpisu jest błędem typów. Bez tego „Opraw” trzeba by dopisać w obu, a pominięcia nic nie zgłosi.
### task.md:217-261 Decisions in play

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 32dc28f6.

- D-64 — What does the backpack's cap count, and what sets its height? — zapisuje to zadanie; dziś mówi „counts the pieces of all items together” i „15 pieces”:
  > The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn. A piece takes the places its item's data give: the carcass of a beaten animal 5, any other item 1.
  >
  > The carrying capacity of a new character is 15 places, and each rank the character holds of „Mocne plecy”, a branch of „Zbieranie małych przedmiotów”, raises it by 1, over 8 ranks up to 23. The last ranks take clearly more practice than the first.
- D-50 — Whose is the chest? — zapisuje to zadanie:
  > The chest belongs to a team and has a cap on the places that all its things take together, by the same rule of capacity as the backpack (D-64). Each character belongs to exactly one team and uses its chest, and a character has no chest of its own.
- D-480 — What does a beaten attack leave to the character, and where does it go? — zapisuje to zadanie; dochodzi zdanie niżej, a pytanie 7 dodaje liczbę z listy:
  > The carcass of a beaten animal is a thing of its loot that comes into the backpack only where the frozen list „Wynieś” of the map run (D-179) names it, and otherwise stays behind. The other loot comes with no such list.
- D-479 — Which character skill do the making and the use of an item grow? — zapisuje to zadanie; część o gotowaniu jest już w dzienniku, to zadanie dopisuje oprawianie. Dzisiejszy wpis ma też zdania o wydobyciu, piecu i latarence, które zostają bez zmian; pełne brzmienie stoi w definicji. Zmieniają się zdania:
  > The dressing of a carcass and the cooking of a dish are apart from that. Each finished dressing grows „Oprawianie”, a skill among the predispositions of the cook alone, whatever the number of pieces. The making of simple food, dried meat included, grows „Jedzenie”, which the archetypes share.
- D-1004 — What does a character at the camp do, and what stops its work? — zapisuje to zadanie; zmienia się ostatni akapit, reszta zostaje:
  > Dressing a carcass, drying meat and cooking are work that brings food back too, and hunger stops none of them. A campfire that does not burn does not stop the dressing, stops the drying as it stops every making, and stops a cooking only as far as the cooking itself asks for the fire (D-1024).
- Niezmiennik `trip-transfer` — tekst zostaje, bo liczy przez D-64 i D-50: wysokość plecaka, limity mapy i wolne miejsce skrzynki liczą się w miejscach.
- D-983 — wyrzucanie rzeczy ze skrzynki — zostaje; pole liczy sztuki, a wyrzucona tusza zwalnia 5 miejsc.
- D-65, D-184, D-187, D-188, D-311 — zbieranie przy pełnym plecaku, licznik skrzynki, limity mapy, ostrzeżenie o limicie, nagłówek plecaka — zmieniają się: miejsca zamiast sztuk.
- D-179 — jak rzeczy wchodzą na mapę i z niej wychodzą — zmienia się: pozycja, która się nie mieści, nie zatrzymuje następnych.
- D-439 — ocena programu — zmienia się: 12 prób czyta listę „Wynieś”, bo od niej zależy, czy tusza wpada.
- D-183, D-189, D-460 — straty, wypłata i łączenie wyposażenia — zostają; liczą miejsca przez D-64 i D-50.
- D-305 — ostrzeżenie przy regule, która nie ruszy — zmienia się: dochodzi „Opraw” bez tuszy na liście „Wynieś” i „Zabierz”.
- D-376 — liczby warunków — „Wolne miejsca w plecaku” czyta miejsca, a nie sztuki.
- D-22 — losowość — zostaje; „Dokładne cięcie” jest nowym rodzajem losowania.
- D-193 — jedna czynność daje jedną wprawę — zostaje.
- D-495, D-496 — progi umiejętności i poziomy gałęzi — zmieniają się: dochodzi „Oprawianie”.
- D-493 — punkty kupują około dwóch trzecich drzewa — zostaje.
- D-770 — każde drzewo ma gałąź, która nie jest liczbą — zmienia się: „Oprawianie” dostaje wyjątek do powrotu „Przynęty”, bo była jego jedyną taką gałęzią, a wabienie dokłada wyjątek w zasadach walki, które właśnie się przebudowuje. Wyjątek dla „Kopania” znika razem z walką, więc ten jest jedyny.
- D-120, D-126 — kto umie czynność i co z regułą spoza umiejętności — zostają.
- D-121, D-1017 — co odsłania rzeczy i co przynosi spotkanie kucharza — zmieniają się według punktu 8.
- D-290 — grupy czynności — zmienia się: „Opraw” w grupie „Żywność”. D-988 — podpowiedzi — zostaje.
- D-1092, D-1290 — czego nie wnosi się na mapę z karmieniem i na mapę, która wymaga potrawy — zmieniają się według punktów 2 i 6.
- D-388, D-1240, D-1262 (gałąź walki) — kto gdzie napada i jak walczy — zostają.
- D-1060 — jeden obrazek, jedno znaczenie — zostaje; cztery rysunki schodzą z listy zarezerwowanych.
- D-992 — co wchodzi do programu obozowego — zmienia się: dochodzi „Opraw”.
- D-1024, D-1026 — ogień, czas i ceny gotowania — zostają; oprawianie ognia nie wymaga, a drzewo „Oprawianie” ma tę samą budowę co „Gotowanie”.
- D-1008, D-1009 — „Zostaw co najmniej” i raport z obozu — zostają; obejmują tusze i mięso.
- D-340 — kronika łupu — zmienia się: słowa przy tuszy, która się nie zmieściła.
- D-289 — co stoi wyszarzone i z jakim powodem — zmienia się: do wyliczenia dochodzi „Opraw” bez znanej tuszy.
- D-440 — zapamiętane oceny programu — zostaje; zmiana listy „Wynieś” już dziś je kasuje.
- D-487 — opis rzeczy i skąd pochodzi — zmienia się: mięso powstaje z oprawiania, a suszone z „Wytwórz”.
- D-438, D-477, D-982 — przyrząd do pomiaru balansu — zostają; jego przejścia czytają listę „Wynieś” programu.
- D-720 — co scena pokazuje przy czynności — zostaje: rzecz jest w ręce, nie leży obok postaci i nie mówi, co jest celem.
- D-27, D-206 — ikony i starsze zapisy — zostają.
### task.md:263-286 Settlements to record

## Settlements to record

Candidates: 16 shown, 16 accepted — 2026-12-30

Wiersze 1–3 i 7 to wybory Mariusza, 4–6, 8 i 9 odpowiedzi doradcy dnia za niego, a 10 i 11 rzeczy, na które doradca się zgodził. Wiersze 13–17 pochodzą z opisu, a 12 wypadł razem z „Przynętą”; przyjął je doradca za Mariusza („14 tak, wszystkie sześć”), niepotwierdzone.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Surowego mięsa nikt nie je: suszy je każda postać, jak jagody, także w obozie, a gotowanie to potrawa mięsna z przepisu. | decision | pytanie 1 | surowe mięso jako zwykłe jedzenie |
| 2 | Mięso jest na razie jedno, z wilka i z niedźwiedzia takie samo, a z niedźwiedzia jest go więcej. | decision | pytanie 3 | osobne mięso dla każdego zwierzęcia |
| 3 | Oprawianie rozwija osobne drzewo kucharza „Oprawianie”, na razie bez gałęzi „Przynęta”. | decision | pytanie 2; ceny i skutki z „To do” 5 | rozwijanie „Gotowania” albo drzewo z „Przynętą” |
| 4 | Tusza wpada do plecaka, dopóki jest ich tam mniej, niż mówi lista „Wynieś”. | sentence of D-480 | pytanie 7 | branie każdej tuszy, która się zmieści |
| 5 | Lis nie zostawia tuszy. | sentence of D-480 | pytania 9 i 15 | tusza z każdego pokonanego zwierzęcia |
| 6 | Tuszę, mięso i suszone mięso odsłania pierwsze pokonane zwierzę, a „Opraw” i drzewo spotkanie kucharza. | sentence of D-121 i D-1017 | pytanie 8 | odsłanianie wszystkiego pierwszą tuszą w plecaku |
| 7 | „Oprawianie” nie ma gałęzi, która nie jest liczbą; wyjątek obowiązuje do powrotu „Przynęty”. | sentence of D-770 | pytanie 2 | wymyślanie zastępczej gałęzi albo ciche złamanie zasady |
| 8 | Na mapę, która prosi o karmienie albo wymaga potrawy, tusze i mięso nie wchodzą ze skrzynki, tak jak jedzenie. | sentence of D-1092 i D-1290 | pytanie 11 | lista zakazana tylko dla rzeczy jadalnych |
| 9 | Głód nie zatrzymuje w obozie suszenia mięsa. | sentence of D-1004 | pytanie 12 | suszenie stoi, jak każde wytwarzanie |
| 10 | Oprawianie nie wymaga noża ani ognia, a napaść przerywa je bez straty tuszy. | decision | „Rzeczy przyjęte bez wariantów” | wymaganie noża albo ogniska |
| 11 | „Zapas” liczy sztuki, a liczniki plecaka i skrzynki oraz „Wolne miejsca w plecaku” liczą miejsca. | sentence of D-376 | „Rzeczy przyjęte bez wariantów”; „To do” 1 | „Zapas” tuszy liczony po 5 |
| 13 | Rzecz z listy, która się nie mieści, nie zatrzymuje następnych. | sentence of D-179 | „To do” 1 | lista ucięta na pierwszej tuszy bez miejsca |
| 14 | Ocena programu, pętla i ręczne przejście czytają listę „Wynieś” od początku przejścia tak samo. | sentence of D-439 | „To do” 2 | ocena kucharza bez tusz |
| 15 | O tuszy, która się nie zmieściła, kronika mówi „za mało miejsca w plecaku”, a o tuszy spoza listy milczy. | sentence of D-340 | „To do” 2 | „plecak pełny” przy wolnych miejscach |
| 16 | Reguła „Opraw” bez tuszy na liście „Wynieś” i „Zabierz” dostaje ostrzeżenie, które odsyła do listy. | sentence of D-305 | pytanie 17 | reguła, która milcząco nigdy nie ruszy |
| 17 | W programie obozowym można oprawiać tusze. | sentence of D-992 | „To do” 7 | oprawianie tylko na mapie |

## Copied word for word

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
