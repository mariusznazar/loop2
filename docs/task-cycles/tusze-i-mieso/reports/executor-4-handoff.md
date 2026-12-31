# Handoff — executor of Slice 4

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 4 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-4-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-4/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 4 — things take places, in the backpack, the chest and the trip

- **Goal:** The data of a thing can say how many places it takes, `places`, and a thing that says nothing takes 1. One new file, `src/browser/sim/places.ts`, answers what a thing takes, what a set of counts takes together and how many whole pieces of a thing fit into a given room, and everything that asks of room calls it: gathering, loot, making, cooking, the lists „Zabierz” and „Wynieś”, the caps of a map's entrance and exit, „Czekaj na komplet” and „Wolne miejsca w plecaku”. `backpackCount` keeps its name and returns places; `chestRoom` counts places; `pieceCount` stays for what is reported in pieces, and „Zapas” counts pieces. A thing fits whole or does not go in, and an entry of a list that does not fit does not stop the entries after it. The balance instrument reckons the room of its chest in places too. Every thing of the data still takes 1 place, so no run changes: a test lays a thing of 5 places through the data of the test. Its walk is left to Slice 18, since no thing that takes more than one place can be had in the running game before Slice 12.
- **Change:** `src/browser/sim/places.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/character.ts` · `src/browser/sim/trip.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-landing.ts` · `balance/stock.mjs` · `tests/sim/places.test.mjs` · `tests/sim/trip.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `src/browser/sim/gathering.ts` · `src/browser/sim/closed-outings.ts` · `docs/task-cycles/tusze-i-mieso/task.md:18-21` Need · `docs/task-cycles/tusze-i-mieso/task.md:27-30` To do, 1 · `docs/task-cycles/tusze-i-mieso/task.md:65-65` To do, 13 · `docs/task-cycles/tusze-i-mieso/task.md:187-207` Context · `foundations/decisions.md:7542-7562` D-64 · `foundations/decisions.md:11064-11084` D-50 · `foundations/decisions.md:7564-7577` D-65 · `foundations/decisions.md:11086-11107` D-179 · `foundations/decisions.md:11247-11265` D-187 · `foundations/decisions.md:10223-10252` D-376 · `foundations/decisions.md:11168-11190` D-183 · `foundations/decisions.md:11284-11301` D-189 · `foundations/decisions.md:16440-16457` D-460 · `foundations/decisions.md:11318-11331` D-983 · `foundations/decisions.md:1040-1053` D-1070 · `foundations/invariants.md:1018-1026` trip-transfer · `foundations/invariants.md:227-235` simulation-inputs · `foundations/invariants.md:1498-1506` function-and-file-size · `foundations/invariants.md:1508-1516` instrument-game-agreement · `foundations/invariants.md:1528-1536` balance-instrument-repeatability · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/part_map.md:37-58` simulation · `foundations/part_map.md:140-151` balance-tools · `foundations/glossary.md:230-235` trip plan · Foundation entries, rows 5 and 6
- **Model:** same — the change of what room means reaches the backpack, the chest, the trip and the balance instrument at once
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/places.test.mjs`, with a thing of 5 places that goes in at 5 free places and not at 4, an entry after one that does not fit, a full set awaited in places, and „Zapas” in pieces; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/places.test.mjs`; `npm test -- tests/sim/trip.test.mjs`; `npm test -- tests/sim/whole-take.test.mjs`; `npm test -- tests/sim/free-places.test.mjs`; `npm test -- tests/sim/gather.test.mjs`; `npm test -- tests/sim/loot.test.mjs`; `npm test -- tests/sim/camp-landing.test.mjs`; `npm test -- tests/sim/closed-outings.test.mjs`; `npm test -- tests/balance/agreement.test.mjs`; `npm test -- tests/balance/campaign.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, rows 5 and 6 · Foundation entries, rows 15 and 16 · Foundation entries, rows 21-25

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 11 — „Zapas” liczy sztuki, a liczniki plecaka i skrzynki oraz „Wolne miejsca w plecaku” liczą miejsca. — D-376
- Settlements to record, row 13 — Rzecz z listy, która się nie mieści, nie zatrzymuje następnych. — D-179

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — 5. D-64 — D-64 — D-64
- Foundation entries, row 6 — 6. D-50 — D-50 — D-50
- Foundation entries, row 15 — 15. D-376 — D-376 — D-376
- Foundation entries, row 16 — 16. D-179 — D-179 — D-179
- Foundation entries, row 21 — 21. D-65 — D-65 — D-65
- Foundation entries, row 22 — 22. D-184 — D-184 — D-184
- Foundation entries, row 23 — 23. D-187 — D-187 — D-187
- Foundation entries, row 24 — 24. D-188 — D-188 — D-188
- Foundation entries, row 25 — 25. D-311 — D-311 — D-311

## Rows of the plan's *Foundation entries* that your section names

| 5. D-64 | decision | projected entry of the task | Slices 1, 4, 5 | entry: D-64
| 6. D-50 | decision | projected entry of the task | Slices 1, 4, 5 | entry: D-50
| 15. D-376 | decision | Settlements to record, row 11 | Slice 4 | entry: D-376
| 16. D-179 | decision | Settlements to record, row 13 | Slice 4 | entry: D-179
| 21. D-65 | decision | Decisions in play: places instead of pieces | Slice 4 | entry: D-65
| 22. D-184 | decision | Decisions in play: places instead of pieces | Slice 5 | entry: D-184
| 23. D-187 | decision | Decisions in play: places instead of pieces | Slices 4, 5 | entry: D-187
| 24. D-188 | decision | Decisions in play: places instead of pieces | Slice 5 | entry: D-188
| 25. D-311 | decision | Decisions in play: places instead of pieces | Slices 4, 5 | entry: D-311

## Passages of the task that your *Read* names

### task.md:18-21 Need

### Need

- Cel zadania w planie: „Postać przynosi z walki tuszę wilka albo niedźwiedzia, która zajmuje 5 miejsc w plecaku i w skrzynce, gdy tusza stoi na liście „Wynieś”, a kucharz oprawia ją na mięso na mapie albo w obozie, sam też może polować, a oprawianie rozwija umiejętność kucharza.”
- Pokonane zwierzę zostawia dziś skórę, kły albo futro, a nic do jedzenia, więc walka nie karmi obozu.
### task.md:27-30 To do, 1

1. **Miejsca.** Plecak i skrzynka liczą zajęte miejsca, a nie sztuki. Tusza zajmuje 5 miejsc, każda inna rzecz 1.
   - Tak samo liczą się: wolne miejsca przy zbieraniu, łupie, wytwarzaniu i gotowaniu, listy „Zabierz” i „Wynieś”, limity wejścia i wyjścia mapy, komplet przy „Czekaj na komplet” oraz warunek „Wolne miejsca w plecaku”.
   - Tusza mieści się cała albo wcale. Gdy tusza z listy się nie mieści, następne pozycje listy dalej zajmują to, co zostało.
   - Liczniki plecaka i skrzynki oraz pasek zapełnienia skrzynki pokazują zajęte miejsca. Szczegóły tuszy mówią „zajmuje 5 miejsc”. „Zapas” i „Zapas w skrzynce” dalej liczą sztuki. Ostrzeżenie o limicie wejścia brzmi „mapa wpuszcza najwyżej {n} miejsc”.
### task.md:65-65 To do, 13

13. **Przyrząd do pomiaru balansu** działa z rzeczami, które zajmują więcej niż jedno miejsce, a jego dotychczasowe wyniki się nie zmieniają.
### task.md:187-207 Context

## Context

- Rusza po scaleniu walki (`zadanie_loop2_walka_z_zapowiedzia.md` razem z `zadanie_loop2_reakcje_zwierzat_w_walce.md`, gałąź `task/walka-z-zapowiedzia`), nowych map maga i przeglądu porządku po tym etapie, bo tusze pochodzą ze zwierząt, które walka zmienia.
- Kod i decyzje sprawdzone 2026-12-30 na `main` 089ac980d i na gałęzi walki c051d3b14; z `main` porównuje opis pierwszy krok cyklu.
- Zadanie `udzwig_loop2.md` (PR 311) dało gałąź „Mocne plecy”: plecak ma od 15 do 23 miejsc, z nosidłem 28. Plecak i skrzynka dalej liczą sztuki, więc punkt 1 zostaje do zrobienia. W 15 miejscach mieszczą się 3 tusze, w 28 pięć.
- Walka nie zmienia łupu: wilk zostawia skórę i kieł, niedźwiedź futro, lis nic. Zmienia mapy: lis napada na „Las — głębiej” I–IV, a wilk na „Las — jar” I–III; na pozostałych mapach z napaścią zostają wilk albo niedźwiedź.
- Kucharza spotyka się na „Las — głębiej”. Otwiera ona „Las — wataha” i „Zbocze”, gdzie napada wilk, a wataha otwiera „Las — matecznik” z niedźwiedziem. Tuszę przynosi stamtąd każda postać, a kucharz oprawia ją w obozie albo sam idzie na taką mapę.
- Pięć pytań z `ramy_mechanik_loop2.md`:
  1. Rodzaj: przepis (1) i umiejętność (5); schowek (3) dostaje rozmiar rzeczy.
  2. W danych: miejsca rzeczy, łup, mięso z tuszy, czas, drzewo. W kodzie: liczenie miejsc, tusza tylko z listy „Wynieś” i czynność „Opraw”, bo te trzy zasady gracz widzi.
  3. Nowa reguła: „Zapas tuszy co najmniej 1 → Opraw”, na mapie i w obozie.
  4. Uczą tego mapy z wilkiem, najpierw „Las — wataha”: kto chce tuszy, zostawia na nią 5 miejsc. Mapa, której bez mięsa nie da się przejść, przychodzi z zadaniem 18.
  5. Zastępuje ręczne listy z punktu 6 *To do*; żadnej mechaniki nie usuwa.
- Szczegóły, których nie ma w pytaniach (powody, kolejność łupu, miejsca w grupach, podpowiedzi, kronika, ruch), są propozycją autora opisu; przyjmuje się je razem z całym dokumentem.
- Rachunek jedzenia z danych gry, bez uruchamiania jej: sytość spada o 0,6 na minutę i nie przekracza 100. Suszone mięso z wilka (3 × 50 = 150) starcza na 250 minut, z niedźwiedzia (5 × 50 = 250) na 417. Świeża jagoda daje 25, suszona 75 z 3 świeżych. Postać głoduje poniżej 30, więc kto je przy 30, wykorzysta najwyżej 70: z suszonej jagody 70, a z suszonego mięsa całe 50. Suszone mięso syci więc słabiej niż suszona jagoda, a niedźwiedź wygrywa z wilkiem liczbą sztuk. Więcej niż 5 sztuk z tuszy nie zmieściłoby się w miejscu po niej.
- Łup wchodzi do plecaka w `lootBeaten` w `src/browser/sim/loot.ts`. Sztuki liczą dziś `backpackCount` w `src/browser/sim/character.ts` i `pieceCount` w `src/browser/sim/trip.ts`; listy przycina `clipTrip` w tym samym pliku. Czytają je też `src/browser/sim/camp-pick.ts`, `camp-landing.ts`, `gathering.ts`, `program.ts`, `revealing-events.ts`, pliki `src/browser/view/` i `balance/`.
- Listy „Wynieś” nie zna dziś ani krok minuty, ani ocena programu: `judgeOnSeeds` w `src/browser/sim/judging.ts` zaczyna przejście bez niej, a `src/browser/sim/loop.ts` i `balance/engine.mjs` czytają ją dopiero przy ukończeniu.
- „Pełny plecak”, który odkrywa „Wyrzuć” i „Wolne miejsca w plecaku” (D-121), dalej znaczy zero wolnych miejsc. Gracz może więc stracić tuszę przy 1–4 wolnych miejscach, zanim pozna ten warunek; powód poda mu kronika.
- Ostrzeżenie przy regule liczy `src/browser/sim/rule-faults.ts`; `comesAnotherWay` uznaje dziś każdy łup zwierzęcia mapy za osiągalny.
- Cały opis przyjął doradca dnia za Mariusza, 2026-12-30 („5 tak”), niepotwierdzone przez Mariusza.
- Wzorem czynności kucharza na mapie i w obozie jest gotowanie: `src/browser/sim/cooking.ts` i `src/browser/sim/data/camp-programs.ts`.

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
