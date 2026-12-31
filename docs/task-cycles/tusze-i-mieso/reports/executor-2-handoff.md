# Handoff — executor of Slice 2

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 2 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-2-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-2/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 2 — which food a map keeps out of the chest is computed from the data

- **Goal:** The third doubled rule of To do, 6 goes, and what a player reads and carries does not change. The definition of a map says with one mark whether food comes from the chest, `foodFromChest`, with the values `none` (Las — rozstaje, which asks for feeding) and `dishesOnly` (Las — młodnik and Zbocze — hala, which require a dish); the maps keep in their own `keepsOut` only what is no food: nothing on rozstaje, the fiber on młodnik, the stick and the fiber on hala. Where the maps are composed, `keepsOut` of a marked map becomes its own list and then, in the order of the data of the things, every food, a dish left out under `dishesOnly`, and every ingredient of a `recipe` whose result is a food that is no dish. So the readers in `trip.ts` and `view/map-lines.ts` stay untouched, and the list each of the three maps shows is the same, in the same order. The check of the maps refuses a map that asks for the feeding of others and does not have the mark `none`. Carcasses join this rule in Slice 9, when they come into being. The comment of `map-defs.ts` that speaks of whole-piece budgets speaks of places.
- **Change:** `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/map-checks.ts` · `src/browser/sim/data/map-rows-cook.ts` · `src/browser/sim/data/map-rows-orders.ts` · `src/browser/sim/data/map-rows-ore.ts` · `tests/sim/kept-out-items.test.mjs` · `tests/sim/fed-map.test.mjs` · `tests/sim/order-data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/item-rows-dishes.ts` · `src/browser/sim/trip.ts` · `src/browser/sim/data/maps.ts:870-889` MAPS · `tests/sim/data.test.mjs:700-770` the test of Las — rozstaje · `docs/task-cycles/tusze-i-mieso/task.md:51-53` To do, 6 · `docs/task-cycles/tusze-i-mieso/task.md:31-36` To do, 2 · `foundations/decisions.md:11367-11380` D-1092 · `foundations/decisions.md:11382-11395` D-1290 · `foundations/decisions.md:11247-11265` D-187 · `foundations/decisions.md:7542-7562` D-64 · `foundations/decisions.md:6629-6661` D-136 · `foundations/decisions.md:6865-6880` D-464 · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:1418-1426` first-map-balance · `foundations/invariants.md:237-246` content-identifiers · `foundations/part_map.md:37-58` simulation · Foundation entries, rows 13 and 14
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** none
- **Checks:** written first, failing: a case that a map which asks for feeding and lacks the mark is refused, and one that a food added to the data of a test is kept out with no list touched; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/kept-out-items.test.mjs`; `npm test -- tests/sim/fed-map.test.mjs`; `npm test -- tests/sim/order-data.test.mjs`; `npm test -- tests/sim/data.test.mjs`; `npm test -- tests/view/map-lines.test.mjs`; `npm test -- tests/balance/dishes.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, rows 13 and 14

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Na mapę, która prosi o karmienie albo wymaga potrawy, tusze i mięso nie wchodzą ze skrzynki, tak jak jedzenie. — D-1092, D-1290

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 13 — 13. D-1092 — D-1092 — D-1092
- Foundation entries, row 14 — 14. D-1290 — D-1290 — D-1290

## Rows of the plan's *Foundation entries* that your section names

| 13. D-1092 | decision | Settlements to record, row 8 | Slices 2, 9 | entry: D-1092
| 14. D-1290 | decision | Settlements to record, row 8 | Slices 2, 9 | entry: D-1290

## Passages of the task that your *Read* names

### task.md:51-53 To do, 6

6. **Pierwszy kawałek, bez zmiany gry.** Zanim dojdzie oprawianie, znikają cztery zasady zapisane podwójnie. Dwie pierwsze to lista rzeczy, które czynność w obozie zabiera (`waited-things.ts` powtarza cenę z `actionPrice` w `program.ts`), i pytanie, czy wynik zmieści się w skrzynce (osobno w wytwarzaniu i w gotowaniu). Dwie następne odłożył do tego zadania przegląd po mapie kucharza (the author's note ramy_mechanik_loop2, „Znane powtórzenia”); po naprawie ich wiersze stamtąd znikają:
   - Ręczna lista rzeczy, których nie wolno wnieść na mapę z karmieniem (`keepsOut` w `src/browser/sim/data/map-rows-cook.ts`), i taka sama lista na dwóch mapach, które wymagają potrawy („Las — młodnik” w `map-rows-orders.ts`, „Zbocze — hala” w `map-rows-ore.ts`). Listę wylicza kod z danych rzeczy albo sprawdzenie w `src/browser/sim/data/map-checks.ts` pilnuje każdej takiej mapy. Samo „jest jedzeniem” nie wystarczy, bo zakaz obejmuje też tusze i surowe mięso (punkt 2). Zmienia to D-1092 i D-1290, które dziś każą dopisywać jedzenie ręcznie.
   - Dwie ręczne listy czynności, które biorą rzecz z plecaka: `TAKE_FROM_BACKPACK` w `src/browser/view/rule-picks.ts` i `USES_BACKPACK` w `src/browser/view/scene-gathering.ts`. Widok czyta to z ceny czynności (`src/browser/sim/action-price.ts`) albo z tabeli, w której brak wpisu jest błędem typów. Bez tego „Opraw” trzeba by dopisać w obu, a pominięcia nic nie zgłosi.
### task.md:31-36 To do, 2

2. **Tusze.** Nowe rzeczy „tusza wilka” i „tusza niedźwiedzia”, liczone w sztukach. Pokonany wilk albo niedźwiedź zostawia zawsze jedną. Lis nie zostawia żadnej, więc pierwsze mięso daje wilk na „Las — wataha” albo „Zbocze”, a nie „Las — głębiej”, gdzie napada lis.
   - Tusza wpada do plecaka tylko wtedy, gdy stoi na liście „Wynieś” tego przejścia, a w plecaku jest ich mniej, niż lista mówi. Dotyczy to każdej postaci, także kucharza.
   - Ta sama zasada działa w przejściu ręcznym, w pętli, w 12 próbach oceny programu i w przyrządzie do pomiaru: każde czyta listę „Wynieś” swojego programu, ustaloną na początku przejścia.
   - Skóra, kieł i futro wpadają jak dziś, przed tuszą.
   - Tusza z listy, na którą nie ma 5 wolnych miejsc, przepada. Gdy wśród straconych łupów jest tusza, kronika pisze „za mało miejsca w plecaku” zamiast „plecak pełny”. O tuszy, której lista nie chce, kronika milczy.
   - Tusze, mięso i suszone mięso nie wchodzą ze skrzynki na mapę, na której karmi się innych jedzeniem z miejsca („Las — rozstaje”), ani na mapę, która wymaga potrawy („Las — młodnik”, „Zbocze — hala”).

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
