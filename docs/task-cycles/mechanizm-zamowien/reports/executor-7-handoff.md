# Handoff: executor of slice 7

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: 8de7113b
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-7-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-7/`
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

### Slice 7 — a change of the program and a switch end the count, a change of the trip plan alone does not

- **Goal:** Slice 5 made `src/browser/sim/made-here.ts` and lets a map run on an order (a map whose condition asks for pieces made there) hold marked pieces, `madeHere: true`, in its backpack and gear, and the numbers `madeHereCounts` of counted items. The module gets one more function: the run with nothing counted, the same run with its pieces unmarked in the backpack and the gear and its counts empty; the pieces themselves stay. For the piece without the mark it calls a new function, which slice 8 uses too (*Choices*, 1): The function that gives a piece without its mark stands in `pieces.ts`, beside `Piece`; `made-here.ts` and `gear.ts` import it. Both files lie in `src/browser/sim/`; `made-here.ts` already imports `pieces.ts`, and slice 8 calls the function inside `pieces.ts`. `withCopyProgram` and `switchProgram` in `src/browser/sim/programs.ts`, the two places where the streak falls to zero, give the run with nothing counted under the very condition of the streak: a change of rules or groups, a discard of such changes, and every switch, also to a program that holds the same rules; a run that has ended keeps its count. A change of the trip plan alone, a save of the copy, an edit of a saved program, cold and hunger leave it. A „Wytwórz” under way at the change counts when it finishes after it. The result of the last combat kept in the run is history and stays as it is. `tests/sim/trip.test.mjs`, in its test of the invariant `trip-plan-progress`, holds the count too; the new `tests/sim/made-here-reset.test.mjs`, which starts red, shows the rest for a hatchet in the backpack, a piece of clothing worn and cords.
- **Change:** `src/browser/sim/pieces.ts` · `src/browser/sim/made-here.ts` · `src/browser/sim/programs.ts` · `tests/sim/trip.test.mjs` · `tests/sim/made-here-reset.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Behaviour, not implementation · `guidelines/testing.md:282-563` AI in tests to the end · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `docs/task-cycles/mechanizm-zamowien/task.md:32-35` To do, point 1, a change of the program · `docs/task-cycles/mechanizm-zamowien/task.md:137-141` Questions to settle, Q7 · `docs/task-cycles/mechanizm-zamowien/task.md:344-344` Settlements to record, what sets the count to zero · `docs/task-cycles/mechanizm-zamowien/spec.md:99-126` Decisions 7 and 8 · `foundations/decisions.md:6337-6375` D-131 · `foundations/decisions.md:6519-6554` D-136 · `foundations/invariants.md:997-1005` trip-plan-progress · `foundations/invariants.md:847-855` streak-program-change · `foundations/invariants.md:226-234` simulation-inputs · `tests/sim/streak-program-change.test.mjs`
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/made-here-reset.test.mjs` · `npm test -- tests/sim/trip.test.mjs` · `npm test -- tests/sim/streak-program-change.test.mjs` · `npm test -- tests/sim/copy-actions.test.mjs` · `npm test -- tests/sim/program-list.test.mjs` · `npm test -- tests/sim/simulation-inputs.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Foundation entries, rows 1 and 16

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-131: an edit, discard or switch that ends the streak ends the count of pieces made on the map — D-131
- Foundation entries, row 16 — invariant `trip-plan-progress`: a change of the trip plan alone leaves the count too; check: `tests/sim/trip.test.mjs` — trip-plan-progress

## Current ranges of the foundation entries

- D-131: `foundations/decisions.md:6337-6378`
- D-136: `foundations/decisions.md:6523-6571`
- trip-plan-progress: `foundations/invariants.md:997-1006`
- streak-program-change: `foundations/invariants.md:847-856`
- simulation-inputs: `foundations/invariants.md:226-235`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:32-35 — To do, point 1, a change of the program

   - Zmiana programu, która zeruje passę, zeruje też licznik zamówienia, a przełączenie na inny program tak samo (Q7 a): sztuki zostają przy postaci bez znaku i się nie liczą. Zajmują miejsce w plecaku.
   - „Wyrzuć” bierze na takiej mapie najpierw sztukę, która się nie liczy, a wśród równych tę, która przyszła pierwsza; tak samo jest przy sznurach (Q15). Na innych mapach działa jak dziś. „Załóż” i dobranie do pustego miejsca biorą sztukę jak dziś, tę, która przyszła pierwsza (D-474).
   - Warunek reguły „Mam co najmniej” działa jak dziś (D-376, D-455): liczy każdą sztukę w plecaku, także tę, która się do zamówienia nie liczy, a noszonej nie liczy. Po zmianie programu z 3 toporkami w plecaku gracz widzi więc na pasku „Zrobione tutaj: toporek 0/3”, a reguła „Mam co najmniej 3 — toporek” dalej jest spełniona.
   - Zamówienie stoi w warunku obok passy i pozostałych wymagań. Mapa jest rozwiązana w minucie, w której wszystkie są spełnione razem. Rana od wilka passy nie zeruje, a zimno i głód zerują passę, licznika sztuk nie (D-136, D-131).
### docs/task-cycles/mechanizm-zamowien/task.md:137-141 — Questions to settle, Q7

- Q7. Co dzieje się z policzonymi sztukami, gdy gracz w trakcie przejścia zmieni program? (dla Mariusza; ta sama pozycja planu)
  - Answer: a — licznik wraca do 0; sztuki zostają, ale się nie liczą.
  - Not chosen:
    - b) policzone zostaje — „mapę da się przejść ręcznie, zmieniając program przy każdym kłopocie.”
  - Source: human — Mariusz, 2026-12-22: „1b / 2d / 3b / 4a / 5b”; paczka `.runs/project-refinement/runda-9-zamowienia-paczka-mariusz.md`, pytanie 4
### docs/task-cycles/mechanizm-zamowien/task.md:344-344 — Settlements to record, what sets the count to zero

| 7 (11) | Licznik sztuk zrobionych na mapie zeruje każda zmiana reguł, odrzucenie zmian i przełączenie na inny program; zmiana samego planu wyprawy, zimno i głód go nie ruszają. | sentence of D-131 i niezmiennik `trip-plan-progress` | Q7 (a); punkt 1 *To do* | licznik zerowany razem z passą także od zimna |
### docs/task-cycles/mechanizm-zamowien/spec.md:99-126 — Decisions 7 and 8

### 7. One module for what is made here

A new module of the simulation, `src/browser/sim/made-here.ts`, holds the rules below. Its row goes into the table of `guidelines/coding-simulation-module.md`.

| It answers | From | Unit |
| --- | --- | --- |
| which items a map asks for | the map's definition | list of items, empty where the map is no order |
| how many pieces of an item count now | the run's character and the run's counts | pieces: marked ones in backpack and gear for a kind kept piece by piece, the kept number for a counted item |
| the run with nothing counted | the run | the same run, its pieces unmarked in backpack and gear, its counts empty |
| the counts after pieces went | the counts and the backpack | pieces, by the rule of decision 5 |
| a piece as it stands outside a map run | the piece | the piece without the mark |

The landing of an action learns the asked items from its caller, which has the map; it does not look a map up.

- Rejected: the rules spread over `pieces.ts`, `landing.ts`, `programs.ts` and `solving.ts` — a rule in four files, two of them near the threshold of size.
- Cost if wrong: low.

### 8. When the count ends

- A change of the copy that sets the streak to zero, the discard of changes included, and every switch to another program give the run with nothing counted. These are the two places in `programs.ts` where the streak falls today, under the same condition: a run that has ended keeps its count. A change of the trip plan alone, a save of the copy, cold and hunger leave it.
- A „Wytwórz” under way at the change counts when it finishes after the change: the reset takes what was made before it (D-136).
- A piece that leaves the run is unmarked in the two functions through which every piece of a run reaches the team, not in their callers:
  - `movedToChest`, which puts every deposited piece into the chest without the mark. All deposits go through it: a completion of a manual run and of a run of a loop, and `closedOutings`, which puts the whole backpack of an unfinished manual run and of every loop into the chest at a reset with „Mapy” and without „Postacie”, and the gear of a character the team no longer lists.
  - `teamAtRunEnd`, in both its copies of a piece: to the gear of the character and, for a slot changed meanwhile, to the chest.
- The ended run itself keeps its marks and counts, so the bar still reads as at the last minute.
- The result of the last combat kept in the run is history. Its copies of pieces may keep a mark after a reset; nothing counts from it.

Rejected: unmarking in the settlement of a completion — the reset of the maps ends a live run with no completion, and marked pieces would reach the chest, count on the next order and make the load refuse the save. Unmarking at the start of the next map run — until then the chest and the gear of the character would hold marks, and the load would have to accept them there. Cost if wrong: low.
