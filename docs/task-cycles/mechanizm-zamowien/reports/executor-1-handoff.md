# Handoff: executor of slice 1

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: bf4a94ca (the two commits after it, 29afff4a and d16cf44a, are the foundation step: not yours)
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-1-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-1/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks, set by the person who started the cycle: do not run the full gate (`npm test` with no argument). One test file is `npm test -- <path>`. Run one test run at a time and at most 3 test processes (`--test-concurrency=3` where you call `node --test` yourself); run long commands in the background. No `progression` measurement. A browser only one at a time, headless, with at least 6 GB of memory free. Never run anything that opens a window on the screen.
- `node_modules` is installed in the worktree. Commit your work by path, in English, in the form of the repository's history.
- Other agents and sessions work in other worktrees: write only in yours.

## Working copies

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

## Your slice

### Slice 1 — the data of a map can ask for pieces made on it and list items that do not go in

- **Goal:** The type of a map's solving condition (`SolvingDef`) has an optional field `madeHere`: a non-empty list `items` of `{ item, count }`, each item once, with a whole count of at least 1, and `kit: { name, many }` exactly when the list holds two or more items; one item with a kit, or several without one, does not compile. The type of `item` is a type of its own in `src/browser/sim/data/items.ts`: every kind kept piece by piece, and of the counted items the cord (`rope`) alone; its comment says that a counted item combat can take would need the lowering of its count at the combat's result before it is added. `MapDef` has an optional `keepsOut`, a non-empty list of item identifiers, each once, said in its comment to be independent of the solving condition. A rung (a map that differs from its opener by numbers alone) gives for `madeHere` only counts, each matched to an item of the opener by identifier; an item left out keeps the opener's count, the order and the kit come from the opener, and an item the opener does not ask for, one named twice, or `madeHere` where the opener has none is refused with an error that names the rung. A rung takes `keepsOut` whole from the opener, and its type forbids the field as it forbids `suppresses`. No map of the game gets either field. A helper for tests, `tests/sim/laid-map.mjs`, which tests of the simulation and of the view import, replaces the definition of a named map of `MAPS` by the same one with the fields the test gives, for the time of a callback, synchronous or not, and puts the old one back also when the callback throws. New tests in `tests/sim/order-data.test.mjs`, which start red: the composition of a rung and each refusal; every map of the game's data with a well-formed order and list where it has one, and each rung's equal to its opener's but for the counts; the checker of well-formedness itself shown on laid maps; the helper restoring after a throw and after an async callback. The compile-time refusals are shown once by a scratch file and `npm run typecheck`, and the report quotes the errors.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/maps.ts` · `tests/sim/laid-map.mjs` · `tests/sim/order-data.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `docs/task-cycles/mechanizm-zamowien/task.md:27-31` To do, points 1 to 3, first part · `docs/task-cycles/mechanizm-zamowien/task.md:32-38` To do, points 1 to 3 · `docs/task-cycles/mechanizm-zamowien/task.md:65-65` Acceptance criteria, the rung · `docs/task-cycles/mechanizm-zamowien/spec.md:41-66` Decisions 1 to 3 · `docs/task-cycles/mechanizm-zamowien/spec.md:174-179` Decision 13 · `foundations/decisions.md:6519-6554` D-136 · `foundations/decisions.md:10261-10285` D-187 · `foundations/decisions.md:6761-6776` D-464 · `foundations/decisions.md:299-323` D-18 · `foundations/decisions.md:14844-14863` D-469 · `foundations/part_map.md:34-50` simulation · `foundations/invariants.md:236-245` content-identifiers · `tests/sim/held-items.test.mjs:252-296` tests of a rung that asks for pieces in the backpack
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/order-data.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/held-items.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm run typecheck` · `npx prettier --check` and `npx eslint` on the changed files · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 3 and 5

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-136: whole, from the definition, without the two pieces left to tasks 9 and 12; *Verification* names this task's tests — D-136
- Foundation entries, row 5 — D-187: a map's list of items that do not go in; *Rationale* and *Rejected* on the entry cap — D-187

## Current ranges of the foundation entries

- D-136: `foundations/decisions.md:6523-6571`
- D-187: `foundations/decisions.md:10279-10305`
- D-464: `foundations/decisions.md:6777-6793`
- D-18: `foundations/decisions.md:299-324`
- D-469: `foundations/decisions.md:14866-14886`
- content-identifiers: `foundations/invariants.md:236-246`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:27-31 — To do, points 1 to 3, first part

### To do

1. Warunek rozwiązania mapy umie prosić o sztuki przedmiotu zrobione na tej mapie w tym przejściu, na przykład o 3 toporki. Rzecz przyniesiona gotowa się nie liczy, a naprawa, naostrzenie i załatanie nie są zrobieniem sztuki. Warunek nazywa przedmiot i liczbę, nigdy czynność, narzędzie ani archetyp (D-136). Gra kończy przejście w minucie, w której warunek jest spełniony.
   - Na koniec postać musi mieć wszystkie policzone sztuki, w plecaku albo na sobie (Q8 b). Sztuka zużyta, złamana albo wyrzucona przestaje się liczyć i licznik spada, na przykład z 3/4 na 2/4; gdy to było spełnione wymaganie, przestaje być spełnione.
   - Gra odróżnia sztukę zrobioną tutaj od przyniesionej. Sztuka rzeczy trzymanej po egzemplarzu (toporek, ubranie, nóż) nosi znak, że powstała w tym przejściu, i zachowuje go w plecaku i na postaci. Sznury są samą liczbą, więc gra pamięta, ile z nich powstało tutaj, a gdy sznur ubywa, najpierw ubywa niepoliczony. Znak i liczba należą do przejścia. Zakończone przejście trzyma je dalej, więc pasek po rozwiązaniu albo śmierci pokazuje stan ostatniej minuty (D-133). Nie przechodzą do skrzynki ani do wyposażenia postaci poza przejściem: tam sztuka jest zwykłą rzeczą.
### docs/task-cycles/mechanizm-zamowien/task.md:32-38 — To do, points 1 to 3

   - Zmiana programu, która zeruje passę, zeruje też licznik zamówienia, a przełączenie na inny program tak samo (Q7 a): sztuki zostają przy postaci bez znaku i się nie liczą. Zajmują miejsce w plecaku.
   - „Wyrzuć” bierze na takiej mapie najpierw sztukę, która się nie liczy, a wśród równych tę, która przyszła pierwsza; tak samo jest przy sznurach (Q15). Na innych mapach działa jak dziś. „Załóż” i dobranie do pustego miejsca biorą sztukę jak dziś, tę, która przyszła pierwsza (D-474).
   - Warunek reguły „Mam co najmniej” działa jak dziś (D-376, D-455): liczy każdą sztukę w plecaku, także tę, która się do zamówienia nie liczy, a noszonej nie liczy. Po zmianie programu z 3 toporkami w plecaku gracz widzi więc na pasku „Zrobione tutaj: toporek 0/3”, a reguła „Mam co najmniej 3 — toporek” dalej jest spełniona.
   - Zamówienie stoi w warunku obok passy i pozostałych wymagań. Mapa jest rozwiązana w minucie, w której wszystkie są spełnione razem. Rana od wilka passy nie zeruje, a zimno i głód zerują passę, licznika sztuk nie (D-136, D-131).
   - Warunek umie wymienić kilka różnych przedmiotów, każdy z własną liczbą, bo komplet z włókna to czapka, kaftan i nogawice (Q5 b).
2. Dane mapy mogą wymienić rzeczy, których postać nie wniesie na nią ze skrzynki (Q12). Lista jest ustawieniem mapy, nie zasadą zamówień; dzisiejsze mapy jej nie mają, a szczebel, czyli odmiana mapy, która zmienia tylko jej liczby, bierze ją z mapy, z której wyrasta. Szczebel zamówienia zmienia liczbę sztuk, nie przedmiot, jak dziś przy sztukach w plecaku (D-464). Działa w przejściu ręcznym, w pętli i w ocenie na 12 ziarnach (D-439). Rzeczy założone na postać wchodzą zawsze, także gdy są na liście (D-187). Rzecz z listy nie zajmuje miejsca w limicie wejścia ani w plecaku.
3. Zamówienie może prosić o rzecz trzymaną po egzemplarzu, bo ta nosi znak, a z rzeczy, które gra trzyma jako samą liczbę, tylko o sznur. Nosidła mechanizm nie obejmuje, bo gra trzyma je jako samą liczbę i nosi na plecach; opatrunku, okładu, suszonej jagody, szczapy i pochodni też nie. Zadanie nie dodaje przedmiotów, umiejętności, gałęzi ani map i nikomu nie odmawia wejścia na mapę.
### docs/task-cycles/mechanizm-zamowien/task.md:65-65 — Acceptance criteria, the rung

- Szczebel podłożonego zamówienia prosi o ten sam przedmiot w innej liczbie i ma tę samą listę rzeczy, których się nie wnosi.
### docs/task-cycles/mechanizm-zamowien/spec.md:41-66 — Decisions 1 to 3

### 1. The requirement in the map's data

`SolvingDef` gets an optional field `madeHere`, after `backpackItem`. It holds `items`, a non-empty list of `{ item, count }` with a whole count of at least 1 and each item once, and, exactly when the list holds two or more items, `kit: { name, many }` — the word of the kit in the bar and in the row of a list („komplet”) and its plural genitive for the warning of the card („ubrań z włókna”). The type tells the two forms apart, so one item with a kit, or several without one, does not compile. The order of the list is the order of the bars in „Cel”.

The type of `item` is a type of its own in the items' data: every kind kept piece by piece, and of the counted items the cord alone. Which items of that type are counted is read from the mark of keeping of the item's row, not from the name.

- Rejected: one field for each item, or a list of requirements that replaces `SolvingDef` — the first cannot name a kit, the second rewrites every map and every reader for a need the order does not have. A mark on `backpackItem` („made here”) — it counts the backpack alone, and a map could not ask for both. An optional kit checked by a test only — a wrong row would be found later than by the compiler. A mark `orderable` in each row of the items' data — a second place to keep for one exception; the type says it where the kinds kept piece by piece already have theirs.
- Cost if wrong: low. No map uses the field yet; a change of its shape touches the type, the composition of rungs and the readers named below.

### 2. A rung of an order

A row of a rung gives for `madeHere` only counts, each matched to an item of the opener by identifier. An item the row leaves out keeps the opener's count; the order and the kit come from the opener. A row that names an item the opener does not ask for, names one twice or gives `madeHere` where the opener has none is refused, as `solvingOf` refuses today a kind of condition the opener lacks. The row's type has no place for a kit.

The list of items that do not go in comes from the opener whole. The row's type forbids the field, as it forbids `suppresses`.

- Rejected: the row repeating the whole requirement — it could change the item or the kit, against D-464. A list of its own in a rung — the task gives the list to the map the rung grows from.
- Cost if wrong: low; one function and one type.

### 3. The list of items that do not go in

`MapDef` gets an optional field `keepsOut`, a non-empty list of item identifiers, each once; a map without a list has no field. Its order is the order in the sentence „Na tę mapę nie wniesiesz: …”. It says nothing of the solving condition, so a map that is no order can have it.

The take list is filtered where the working entries of the trip plan are read for an entry: in `sendTake`, before stock, cap and room are counted, and in the total `tripEntryCut` compares with the cap. `sendTake` already serves the manual start, „Restart”, the loop, the judging and „Wejdzie: …”, so no caller filters by itself. Gear is not in the take list and is not touched. „Wynieś” is not touched: the list is about entry.

- Rejected: a filter in each caller — five places, and one forgotten gives a judging that differs from the loop. A refusal in the trip plan's editor — the plan belongs to the program, which goes to many maps. A zero cap per item — a number where the need is yes or no.
- Cost if wrong: low.
### docs/task-cycles/mechanizm-zamowien/spec.md:174-179 — Decision 13

### 13. Maps in the tests

One helper for the tests replaces the definition of a named map of the game's data for the time of a callback, synchronous or not, and puts the old one back also when the callback throws. Tests that need a rung compose it with the function the game composes rungs with and lay the result the same way. The helper takes the changed fields from the test, so each test writes its own order. Existing tests with their own way stay as they are.

- Rejected: a parameter for the catalogue of maps through the simulation — a seam in the product for the tests alone, through dozens of functions. An order hidden in the game's data — the player's catalogue counts every map of the data. A copy of the replacement in every test file — a forgotten restore breaks a later test in the same file.
- Cost if wrong: low.
