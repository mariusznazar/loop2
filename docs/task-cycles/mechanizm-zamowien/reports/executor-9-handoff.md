# Handoff: executor of slice 9

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: 0670fbfa
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-9-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-9/`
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

### Slice 9 — an order is solved by the pieces made on it, and the header shows its count

- **Goal:** Slices 5 to 8 made the count: `src/browser/sim/made-here.ts` says how many pieces of an item made in this run the character still has, a change of the program ends the count, and a piece leaves a run without its mark. `solvingRequirements` in `src/browser/sim/solving.ts` gives one more kind of requirement, `madeHere`, always the last and one for the whole order, where the map's condition has the field `madeHere`: its parts (`item`, `count`, `required`, in the data's order), the kit or none, and `count` and `required` in pieces. For one item `count` is the real number, also above `required`; for a kit it is the sum over the parts of the smaller of count and required, and `required` the sum of the required. It is met when every part is met, and the map run ends as today, when every requirement is met in one game minute. The words of the header, in `src/browser/view/status-row.ts`, are „Zrobione tutaj: {przedmiot} {zrobione}/{ile}” with the item's name in small letters, such as „Zrobione tutaj: toporek 2/3”, also „5/4”, and for a kit the kit's name from the map's data, „Zrobione tutaj: komplet 1/3”; the header (`run-header.tsx`) draws the requirement by the code it has, and so does the bar after the end of a run. The new `tests/sim/order-run.test.mjs`, which starts red, shows the acceptance criteria on laid maps: a mage with 3 hatchets from the chest stays at 0 and does not solve, a craftsman that makes 3 does; one broken or thrown away leaves the map unsolved until another is made; 0 after a change of the program and after a switch, with „Mam co najmniej” still counting the pieces in the backpack; the same for cords partly brought and partly made and for a kit of three pieces of clothing partly worn; an order with a streak and attacks met only together; cold and hunger ending the streak and not the count, a wound neither; the count of an ended run; and a manual run and a loop saved in the middle and loaded with the same count. The new `tests/view/order-header.test.mjs` shows the bars, their order, the full bar of a surplus and the bar after a completion and a death. The agent also shows once, by a probe kept beside its report, that today's maps play as before: every map of the data with its reference program of `tests/sim/reference-programs.mjs`, seeds 1 to 3, run on the build of commit bf4a94ca in a worktree of its own under its directory and on this build, gives equal runs apart from the field `madeHereCounts`, which is empty in each. No map of the game is an order, so the running game shows nothing of this and there is nothing to walk through.
- **Change:** `src/browser/sim/solving.ts` · `src/browser/view/status-row.ts` · `tests/sim/order-run.test.mjs` · `tests/view/order-header.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Behaviour, not implementation · `guidelines/testing.md:282-563` AI in tests to the end · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md:1-104` the opening, Roles and the first rules · `guidelines/styleguide-browser-view.md:1715-1757` The screen of a map run · `docs/task-cycles/mechanizm-zamowien/task.md:29-36` To do, point 1 · `docs/task-cycles/mechanizm-zamowien/task.md:39-39` To do, point 4, the bar · `docs/task-cycles/mechanizm-zamowien/task.md:43-44` To do, point 4, the kit and the surplus · `docs/task-cycles/mechanizm-zamowien/task.md:60-68` Acceptance criteria · `docs/task-cycles/mechanizm-zamowien/spec.md:128-138` Decision 9 · `docs/task-cycles/mechanizm-zamowien/spec.md:162-162` Decision 12, the header · `foundations/decisions.md:6440-6483` D-133 · `foundations/decisions.md:6519-6554` D-136 · `foundations/decisions.md:9640-9665` D-376 · `foundations/invariants.md:236-245` content-identifiers · src/browser/sim/made-here.ts, whole, which slice 5 creates · `src/browser/view/run-header.tsx:145-245` the header · `tests/view/held-items-bar.test.mjs` · `tests/sim/craftsman-run.test.mjs:1-60` a game with a craftsman
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/order-run.test.mjs` · `npm test -- tests/view/order-header.test.mjs` · `npm test -- tests/sim/held-items.test.mjs` · `npm test -- tests/sim/completion.test.mjs` · `npm test -- tests/view/status-row.test.mjs` · `npm test -- tests/view/held-items-bar.test.mjs` · `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 6, 7 and 8 · Foundation entries, rows 2, 3 and 17

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-133: one bar „Zrobione tutaj: …” after the others, one for a kit — D-133
- Foundation entries, row 3 — D-136: whole, from the definition, without the two pieces left to tasks 9 and 12; *Verification* names this task's tests — D-136
- Foundation entries, row 17 — glossary term „zamówienie”, the order — order map

## Current ranges of the foundation entries

- D-133: `foundations/decisions.md:6442-6488`
- D-136: `foundations/decisions.md:6523-6571`
- D-376: `foundations/decisions.md:9658-9684`
- content-identifiers: `foundations/invariants.md:236-246`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:29-36 — To do, point 1

1. Warunek rozwiązania mapy umie prosić o sztuki przedmiotu zrobione na tej mapie w tym przejściu, na przykład o 3 toporki. Rzecz przyniesiona gotowa się nie liczy, a naprawa, naostrzenie i załatanie nie są zrobieniem sztuki. Warunek nazywa przedmiot i liczbę, nigdy czynność, narzędzie ani archetyp (D-136). Gra kończy przejście w minucie, w której warunek jest spełniony.
   - Na koniec postać musi mieć wszystkie policzone sztuki, w plecaku albo na sobie (Q8 b). Sztuka zużyta, złamana albo wyrzucona przestaje się liczyć i licznik spada, na przykład z 3/4 na 2/4; gdy to było spełnione wymaganie, przestaje być spełnione.
   - Gra odróżnia sztukę zrobioną tutaj od przyniesionej. Sztuka rzeczy trzymanej po egzemplarzu (toporek, ubranie, nóż) nosi znak, że powstała w tym przejściu, i zachowuje go w plecaku i na postaci. Sznury są samą liczbą, więc gra pamięta, ile z nich powstało tutaj, a gdy sznur ubywa, najpierw ubywa niepoliczony. Znak i liczba należą do przejścia. Zakończone przejście trzyma je dalej, więc pasek po rozwiązaniu albo śmierci pokazuje stan ostatniej minuty (D-133). Nie przechodzą do skrzynki ani do wyposażenia postaci poza przejściem: tam sztuka jest zwykłą rzeczą.
   - Zmiana programu, która zeruje passę, zeruje też licznik zamówienia, a przełączenie na inny program tak samo (Q7 a): sztuki zostają przy postaci bez znaku i się nie liczą. Zajmują miejsce w plecaku.
   - „Wyrzuć” bierze na takiej mapie najpierw sztukę, która się nie liczy, a wśród równych tę, która przyszła pierwsza; tak samo jest przy sznurach (Q15). Na innych mapach działa jak dziś. „Załóż” i dobranie do pustego miejsca biorą sztukę jak dziś, tę, która przyszła pierwsza (D-474).
   - Warunek reguły „Mam co najmniej” działa jak dziś (D-376, D-455): liczy każdą sztukę w plecaku, także tę, która się do zamówienia nie liczy, a noszonej nie liczy. Po zmianie programu z 3 toporkami w plecaku gracz widzi więc na pasku „Zrobione tutaj: toporek 0/3”, a reguła „Mam co najmniej 3 — toporek” dalej jest spełniona.
   - Zamówienie stoi w warunku obok passy i pozostałych wymagań. Mapa jest rozwiązana w minucie, w której wszystkie są spełnione razem. Rana od wilka passy nie zeruje, a zimno i głód zerują passę, licznika sztuk nie (D-136, D-131).
   - Warunek umie wymienić kilka różnych przedmiotów, każdy z własną liczbą, bo komplet z włókna to czapka, kaftan i nogawice (Q5 b).
### docs/task-cycles/mechanizm-zamowien/task.md:39-39 — To do, point 4, the bar

4. Zamówienie widać tam, gdzie dziś widać pozostałe wymagania mapy: postęp na pasku w nagłówku przejścia, a wymaganą liczbę w „Cel” na stronie mapy. Pasek ma napis „Zrobione tutaj: {przedmiot} {zrobione}/{ile}”, na przykład „Zrobione tutaj: toporek 2/3”, i staje po pozostałych wymaganiach (Q11, 11.1 a).
### docs/task-cycles/mechanizm-zamowien/task.md:43-44 — To do, point 4, the kit and the surplus

   - Przy komplecie w nagłówku stoi jeden pasek „Zrobione tutaj: komplet 1/3”, z nazwą kompletu z danych mapy, a „Cel” wymienia czapkę, kaftan i nogawice osobno.
   - Gdy postać zrobi więcej, niż mapa żąda, pasek jednego przedmiotu pokazuje prawdziwą liczbę, na przykład „toporek 5/4”, i jest pełny, jak dziś pasek sztuk w plecaku (`requirementText` i `requirementShare`, `src/browser/view/status-row.ts`). Pasek kompletu liczy z każdej części najwyżej tyle, ile mapa żąda, więc nie przekracza 3/3.
### docs/task-cycles/mechanizm-zamowien/task.md:60-68 — Acceptance criteria

Żadna mapa gry nie prosi jeszcze o takie sztuki, więc kryteria sprawdzają testy na mapach podłożonych na czas testu, a nie zbudowana gra.

- Mag na mapie, która prosi o 3 toporki, z 3 toporkami wniesionymi ze skrzynki, ma licznik na zerze i mapy nie rozwiązuje. Rzemieślnik, który robi 3 toporki na tej samej mapie, rozwiązuje ją.
- Rzemieślnik, który zrobił na miejscu całe zamówienie i złamał albo wyrzucił jedną sztukę, mapy nie rozwiązuje, dopóki nie zrobi następnej. Po zmianie programu i po przełączeniu na inny licznik stoi na zerze, choć sztuki leżą w plecaku.
- To samo zachodzi dla sznurów, z których część postać przyniosła, a część zrobiła, i dla kompletu z trzech ubrań, z których część ma na sobie.
- Szczebel podłożonego zamówienia prosi o ten sam przedmiot w innej liczbie i ma tę samą listę rzeczy, których się nie wnosi.
- Postać, której plan wyprawy wymienia rzecz z listy mapy, wchodzi bez niej, a gracz czyta o tym przed wysłaniem. Ubranie i toporek założone na postać wchodzą.
- Przejście ręczne i pętla zapisane w połowie zamówienia i wczytane w tej samej wersji mają ten sam licznik.
- Dane map gry się nie zmieniają, a na żadnej dzisiejszej mapie nie zmienia się warunek, napis, przebieg przejścia ani wynik programu.
### docs/task-cycles/mechanizm-zamowien/spec.md:128-138 — Decision 9

### 9. The requirement as the game reads it

`solvingRequirements` gives one more kind of requirement, `madeHere`, always the last and one for the whole order. It carries its parts (`item`, `count`, `required`, in the data's order) and the kit or none, beside `count` and `required` in pieces:

- one item: `count` is the real number, also above `required`;
- a kit: `count` is the sum over the parts of the smaller of count and required, `required` the sum of the required.

It is met when every part is met. The map run ends as today, when every requirement is met in one game minute, read after the minute's action, combat and loot.

- Rejected: one requirement for each item — the header and the row of a list, which show one, would have to join them again. Counting in the view — the end of a map run and the bar could then differ.
- Cost if wrong: low.
### docs/task-cycles/mechanizm-zamowien/spec.md:162-162 — Decision 12, the header

- **Header.** One bar for the order after the others, from the requirement: „Zrobione tutaj: {przedmiot}” with the item's name in small letters, or the kit's name. Share and colour of a met one are those of the pieces in the backpack. The bar over the end is the same bar.
