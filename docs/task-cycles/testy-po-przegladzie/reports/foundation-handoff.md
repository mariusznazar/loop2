# Handoff: foundation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Stage: the writer of the plan's *Foundation entries*. Method: `.the-way/task-cycle/skill/foundation_step.md` (read whole), with `.the-way/task-cycle/change/SKILL.md` for commits and the report where it applies to you; read an element's `SKILL.md` when you write an entry of that element.
- Boundary: write Foundation entries, rows 1, 2, 4, 5, 8, 9, 10, 11, 12, 13 and 14 of the table below. NOT rows 3, 6 and 7 (later slices write them). Change only files of `foundations/`. No code, test or guideline changes: later slices make the code true and change the tests (row 12, 13: write *Violated* `no` now; slices 4 and 5 fix the scripts). Commit on the task branch by path; do not push.
- Base: e78eadf3c. Frozen task: `.runs/task-cycles/testy-po-przegladzie/task.md`; plan: `.runs/task-cycles/testy-po-przegladzie/plan.md` (your rows are copied below).
- Where a sentence that states what you altered stands outside `foundations/` (a guideline, a test quotation, a comment), name it in your report under **Other places that state what changed**; the plan's slices 3, 12 and 14 already change guidelines/coding.md (Linter), tests/quality/test_quality_invariants.py (D-433 quotation) and guidelines/testing.md (D-422's reason).
- Every sentence of D-413 and D-422 that says the gate or the final check runs on Windows goes, in *Rationale* and *Rejected* too; D-413's deciding sentences stay.
- Read the entries you change whole, and D-950 where D-413 leans on it. Parts: build-tools, balance-tools, agent-workflow, deployment.
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/foundation-report.md`. That file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it). For each entry: its plan row, one sentence of its meaning in English and one in Polish, and its mark.
- Working copies directory: `.runs/foundation/`
- `cycle.md` and the other files of the cycle's record directory are not yours to read.

## The plan's Foundation entries, word for word

## Foundation entries

The rows are numbered in the column Entry. The agent of the Foundation entries writes rows 1, 2, 4, 5 and 8 to 14 before slice 1. Rows 6 and 7 are written by slice 13, once its tests stand, and row 3 by slice 15, on the merged `main`.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-29: scope gains the two `loop2-scene-art` directories; *Rejected* loses them as a reason | decision | Settlements to record, row 1 | Slice 3 |
| 2. D-425: the limit on a function covers the scripts of `loop2-scene-art`, five agent-workflow directories | decision | Settlements to record, row 2 | Slice 3 |
| 3. D-483: default at most 8, `--jobs` unchanged | decision | Settlements to record, row 3 | Slice 15 |
| 4. D-413: *Rationale* and *Rejected* on Windows | decision | Settlements to record, row 4 | Slice 11 |
| 5. D-422: the true reason of the test | decision | Settlements to record, row 5 | Slice 11 |
| 6. D-483 *Verification*: what no test holds | decision | task, point 8 | Slice 13 |
| 7. D-429 *Verification*: what no test holds | decision | task, point 8 | Slice 13 |
| 8. D-30 and D-433: `balance-tools` in the sentence and *Scope* | decision | task, point 15 | Slice 12 |
| 9. D-268, D-74, D-89: `balance-tools` in *Scope* | decision | task, point 15 | Slice 12 |
| 10. ruff-source-rules, ruff-source-format, document-test-memory-limit: `balance-tools` in *Part* | invariant (checks: `tests/quality/test_quality_invariants.py`, `tests/view/memory-limit.test.mjs`) | task, point 15 | Slice 12 |
| 11. account-email-via-outsider: *Method* `test` | invariant (check: `test_production_account_configuration_is_fixed`) | task, point 14 | Slice 12 |
| 12. node-script-rules: *Violated* `no` | invariant (check: `tests/invariants/test_node_script_rules.py`) | task, point 11 | Slice 4 |
| 13. python-script-rules: *Violated* `no` | invariant (check: `tests/invariants/test_python_script_rules.py`) | task, point 11 | Slice 5 |
| 14. eslint-source-rules: its sentence names the two `loop2-scene-art` directories | invariant (check: `tests/quality/test_source_tool_scope.py`) | task, point 10 (follows D-29) | Slice 3 |


## Passages of the task, word for word

10. ESLint obejmuje skrypty skilla `loop2-scene-art` w obu kopiach, `.claude/skills/loop2-scene-art/` i `.agents/skills/loop2-scene-art/`, tym samym zestawem reguł co skrypty skilla grania, a z nim limit rozmiaru funkcji i pliku. Zmieniają się `eslint.config.mjs`, testy, które pilnują zasięgu, D-29 i D-425 (loop2#142-5).
11. `scripts/build.mjs`, `scripts/kitchen-sink.mjs`, `scripts/test-node-file.mjs`, `scripts/local-start.mjs` i `scripts/audit_dependencies.py` spełniają niezmienniki `node-script-rules` i `python-script-rules`: import nic nie robi, a nieznany argument kończy się odmową. `scripts/test-node-file.mjs` przyjmuje jedną ścieżkę pliku, nie tylko `*.test.mjs`, bo `tests/view/memory-limit.test.mjs` podaje mu `tests/view/memory-limit-child.mjs`. Dotychczasowe wywołania działają bez zmian. Oba testy tracą oznaczenie oczekiwanej porażki, *Violated* obu niezmienników mówi `no`, a `guidelines/coding-node-script.md` i `guidelines/coding-python-script.md` nie mówią już, że test nie zatrzyma pliku łamiącego regułę (F-26).
12. D-413 mówi stan faktyczny w *Rationale* i *Rejected*: końcowym sprawdzeniem jest GitHub na Linuksie, pełny przebieg na Windowsie nie jest wymagany i może go nie być przez wiele zmian, a ścieżki Windowsa sprawdzają tylko uruchamiane lokalnie pojedyncze testy i sama praca na tym komputerze. Zapis nie obiecuje, że Windowsa sprawdzi następny cykl (F-21).
13. D-422 zostawia test bez zmian i podaje prawdziwy powód: sprawdzenie wywołania działa na obu systemach, na których biegną testy, a uciętej odpowiedzi na Windowsie nie widać. Nie mówi już, że końcowe sprawdzenie biegnie na Windowsie (F-22).
14. Test `test_production_account_configuration_is_fixed` w `tests/invariants/test_loop2_host_sharing.py` przywołuje niezmiennik `account-email-via-outsider`, a jego *Method* mówi `test` (F-28).
15. Część `balance-tools` stoi w *Part* niezmienników `ruff-source-rules`, `ruff-source-format` i `document-test-memory-limit`, w *Scope* decyzji D-30, D-433, D-268, D-74 i D-89 oraz w zdaniach wiążących D-30 i D-433, które wyliczają części, razem z cytatem D-433 w `tests/quality/test_quality_invariants.py` (F-29, loop2#155-4).
| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | ESLint sprawdza też skrypty skilla `loop2-scene-art` w obu kopiach. | sentence of D-29 | *Questions to settle* 1 | czy objąć jedną kopię, czy obie |
| 2 | Limit rozmiaru funkcji i pliku obejmuje też skrypty skilla `loop2-scene-art`, bo idzie za zasięgiem ESLinta. | sentence of D-425 | *Questions to settle* 1; *To do* 10 | czy limit rozmiaru zostaje przy trzech katalogach narzędzi agentów |
| 3 | Pomiar map bierze domyślnie najwyżej 8 wątków, a `--jobs` ustawia dowolną liczbę jak dotąd. | sentence of D-483 | *Questions to settle* 2 | czy limit 8 dotyczy też `--jobs` |
| 4 | Końcowym sprawdzeniem jest GitHub na Linuksie, a pełnego przebiegu na Windowsie może nie być przez wiele zmian. | sentence of D-413 | *To do* 12; Mariusz, 2026-12-22, decyzja przy F-21: „zapisać stan faktyczny”. Nie wybrano: wymagać lokalnego pełnego przebiegu przy zmianach narzędzi i wdrożenia — 17–26 minut w takim cyklu i wyjątek od the-way | czy obiecać, że Windowsa sprawdzi następny cykl |
| 5 | Test nieudanego odnowienia sesji sprawdza wywołanie, bo działa tak samo na obu systemach, na których biegną testy. | sentence of D-422 | *To do* 13; Mariusz, 2026-12-22, decyzja przy F-22: „zapisać stan faktyczny”. Nie wybrano: osobne sprawdzenie uciętej odpowiedzi na Linuksie — jeden przypadek więcej i zmiana decyzji | czy dopisać test uciętej odpowiedzi na Linuksie |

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
