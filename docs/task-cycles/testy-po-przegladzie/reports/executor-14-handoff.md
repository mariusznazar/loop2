# Handoff: executor-14

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md` (make-change), variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slices 14 of the plan, in this order, and only them; you are the one agent of this package (the orchestrator's choice). Commit your work on the task branch (by path, English messages in the form of the repository's commits). Do not push.
- Base of the slice: 29f8cbe07
- Frozen task: `.runs/task-cycles/testy-po-przegladzie/task.md`; plan: `.runs/task-cycles/testy-po-przegladzie/plan.md` (your passages are copied below).
- Spec: none. Trust boundary: yes (scripts/audit_dependencies.py, scripts/kitchen-sink.mjs, scripts/local-start.mjs). Irreversible operation: no.
- Working copies directory: `.runs/executor-14/`
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/executor-14-report.md`. That file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- Keep each slice's own commits (never one commit across two slices), do each slice's checks, and give in your one report a section per slice with its base, head, checks with exit codes and the sections the method asks.
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless named here.
- `main` with PR 296 (no circles of imports in the simulation) was merged in (29f8cbe07): take the tree as it stands, its new test files included, for the recipes. Lines of `guidelines/` may have moved: find passages by name. Invariant simulation-import-cycles and decision D-1040 are to be read for addition (B).


## Your section of the plan, word for word

### Slice 14 — each test file belongs to one recipe

- **Goal:** In `guidelines/testing.md` each test file belongs to exactly one of the recipes unit test and integration test, by the meanings of `foundations/glossary.md`. Today `tests/view/own-save-server.test.mjs` belongs to both, and `tests/balance/cli.test.mjs`, `tests/balance/check-map.test.mjs`, `tests/balance/overlay.test.mjs` and `tests/sim/carried-save.test.mjs` read or write files of test data and stand as unit tests. The recipe unit test says in one sentence that loading the game's styles makes no test an integration test; reading or writing test data, starting a process or checking the repository's own files does, as in `tests/sim/rules.test.mjs`. Every other file of `tests/sim/`, `tests/view/` and `tests/balance/` that imports `node:fs`, `node:child_process` or `node:worker_threads` is checked the same way, on the tree as it stands now, with the tests added earlier in this change. The recipe integration test, at *Doubles*, gives as the reason of the departure D-422 the reason D-422 holds now (an earlier slice rewrote it: the check of the call works on both systems the tests run on, while a cut answer is not seen on Windows) and no longer says that the gate runs on Windows. The report gives for each such file what it reads and its recipe. Two additions asked by the day advisor on Mariusz's behalf, not confirmed by him: (A) the *Files* lists of the two recipes put `tests/sim/import-cycles.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/simulation-randomness.test.mjs` and `tests/sim/rules.test.mjs`, which read source files from disk, among the integration tests and not among the unit tests; (B) in `guidelines/coding-simulation-module.md`, under the rule „Gdzie dochodzi nowa mechanika”, one sentence is added that says which part of the rule the test checks (only the ban on import circles, invariant simulation-import-cycles, not where a mechanic goes). The rule is not split into two and no sentence of it is reworded: its proviso on imports of types alone stays. Each of the two additions is its own commit, so that it can be left out alone.
- **Change:** `guidelines/testing.md` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding-simulation-module.md:164-183` · `tests/sim/import-cycles.test.mjs` · `.runs/task-cycles/testy-po-przegladzie/task.md:63-63` To do, point 16 · `.runs/task-cycles/testy-po-przegladzie/task.md:127-131` Questions to settle, 9 · `foundations/decisions.md:1134-1148` D-81 · `foundations/decisions.md:1258-1272` D-422 · `foundations/glossary.md:105-116` unit test, integration test · `foundations/invariants.md:628-637` node-test-selection · `guidelines/testing.md`
- **Model:** same — judging each test file against the recipes and the glossary
- **Risk:** none
- **Checks:** A search `rg -l "node:(fs|child_process|worker_threads)" tests/sim tests/view tests/balance` whose every test file is accounted for in the report; `python -B .the-way/elements/common/foundation_check.py`; `python -B .the-way/instruction-files/check_instructions.py`.
- **Depends on:** Slice 1 · Slice 2 · Slice 8 · Slice 11 · Slice 13

## Passages of the task your *Read* names

`.runs/task-cycles/testy-po-przegladzie/task.md:63-63` (To do, point 16):

16. `guidelines/testing.md`, pola *Files* przepisów „unit test” i „integration test”: każdy plik testów należy do jednego przepisu, według znaczeń z `foundations/glossary.md`. Dziś `tests/view/own-save-server.test.mjs` należy do obu, a `tests/balance/cli.test.mjs`, `tests/balance/check-map.test.mjs`, `tests/balance/overlay.test.mjs` i `tests/sim/carried-save.test.mjs` czytają albo zapisują pliki z danymi testu i stoją jako jednostkowe. Przepis jednostkowy mówi jednym zdaniem, że wczytanie stylów gry nie robi testu integracyjnym; robi to odczyt albo zapis danych testu, uruchomienie procesu albo sprawdzanie samych plików repozytorium, jak w `tests/sim/rules.test.mjs`. Sprawdzić tak samo pozostałe pliki `tests/sim/`, `tests/view/` i `tests/balance/`, które importują `node:fs`, `node:child_process` albo `node:worker_threads` (loop2#155-6, https://github.com/mariusznazar/loop2/pull/234).

`.runs/task-cycles/testy-po-przegladzie/task.md:127-131` (Questions to settle, 9):

- 9. Czy test ekranu, który z plików wczytuje tylko style gry, jest jednostkowy?
  - Answer: a — tak, bo style są częścią gry, a nie danymi testu.
  - Not chosen:
    - b, każdy odczyt pliku robi test integracyjnym — ok. 50 testów ekranów zmienia przepis, choć sprawdzają logikę widoku
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „2 a”. Słaby punkt pokazany przy pytaniu: uzasadnienie D-81 mówi szerzej o danych w plikach, więc granicę mówi przewodnik.

## Also read (current ranges; where they differ from the plan's, these hold)

- `guidelines/coding-simulation-module.md:164-183` 
- `tests/sim/import-cycles.test.mjs` 
- `foundations/decisions.md:1147-1161` D-81
- `foundations/decisions.md:1271-1285` D-422
- `foundations/glossary.md:105-116` unit test, integration test
- `foundations/invariants.md:628-637` node-test-selection
- `guidelines/testing.md` 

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

## Limits of this computer (the user's words bind every agent)

Several sessions work on this computer at once.
- Before every test run or build, check that at least 5 GB of memory is free.
- Tests always run in 2 processes. Never use `--free 10` and never 6 processes.
- Run single test files first. Every larger batch of tests, `tests/quality`, `npm ci` and every longer
  measurement goes in the background through the shared queue:
  `python .runs/heavy/heavy.py of the main checkout -- <command>`
- Wait for a background result with a loop that checks for it, never with one fixed sleep.
- Never run the full gate (`npm test` with no file) on this computer; CI on the request is the gate.
- At most one browser at a time, only with at least 6 GB free, headless.
