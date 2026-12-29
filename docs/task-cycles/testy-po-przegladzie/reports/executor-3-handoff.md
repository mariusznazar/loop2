# Handoff: executor-3

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md` (make-change), variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slices 3, 4, 5, 12 of the plan, in this order, and only them; you are the one agent of this package (the orchestrator's choice). Commit your work on the task branch (by path, English messages in the form of the repository's commits). Do not push.
- Base of the slice: 3b68e917b
- Frozen task: `.runs/task-cycles/testy-po-przegladzie/task.md`; plan: `.runs/task-cycles/testy-po-przegladzie/plan.md` (your passages are copied below).
- Spec: none. Trust boundary: yes (scripts/audit_dependencies.py, scripts/kitchen-sink.mjs, scripts/local-start.mjs). Irreversible operation: no.
- Working copies directory: `.runs/executor-3/`
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/executor-3-report.md`. That file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- Keep each slice's own commits (never one commit across two slices), do each slice's checks, and give in your one report a section per slice with its base, head, checks with exit codes and the sections the method asks.
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless named here.
- How to break by hand without losing time: run each break only with the test files meant to catch it and the few that exercise the broken function, never with every save test file, and not with the slow `tests/sim/carried-fields*.test.mjs` unless the break is about the listing of fields. Any run of more than two test files, or one holding a slow file (`carried-save.test.mjs` takes minutes), goes through the shared queue, also from a script of your own.


## Your section of the plan, word for word

### Slice 3 — ESLint and the size limit reach the scene-art scripts

- **Goal:** `eslint.config.mjs` gives the script files of `.claude/skills/loop2-scene-art/` and `.agents/skills/loop2-scene-art/` the same rule set as the scripts of the play skill, so the rule of size (it takes its files from that configuration) covers them too; the rule set is unchanged. `tests/quality/test_source_tool_scope.py` holds five directories of agent-workflow. The control case of `tests/quality/test_function_and_file_size.py` plants a function over 200 lines in `scripts/` and in each of the five directories `.claude/hooks/`, `.claude/skills/loop2-play/`, `.agents/skills/loop2-play/`, `.claude/skills/loop2-scene-art/`, `.agents/skills/loop2-scene-art/`, so that switching the limit off for any of them fails the test. D-29 and D-425 name the five directories, D-29 *Rationale* and *Rejected* no longer say that these scripts stay outside or give them as a reason for refusal (Foundation entries, rows 1-2), the sentence of eslint-source-rules names them too (Foundation entries, row 14), and the section Linter of `guidelines/coding.md` says five where it says three. The two copies of the scene-art scripts stay byte-identical; a report of ESLint on them is fixed in both.
- **Change:** `eslint.config.mjs` · `tests/quality/test_source_tool_scope.py` · `tests/quality/test_function_and_file_size.py` · `foundations/decisions.md` · `foundations/invariants.md` · `guidelines/coding.md`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:36-36` To do, point 5 · `.runs/task-cycles/testy-po-przegladzie/task.md:54-54` To do, point 10 · `.runs/task-cycles/testy-po-przegladzie/task.md:83-87` Questions to settle, 1 · `.runs/task-cycles/testy-po-przegladzie/task.md:145-145` Context, ESLint trial · `.runs/task-cycles/testy-po-przegladzie/task.md:182-185` Settlements to record · `foundations/decisions.md:497-511` D-29 · `foundations/decisions.md:898-916` D-425 · `foundations/invariants.md:408-417` eslint-source-rules · `foundations/invariants.md:1488-1497` function-and-file-size · `guidelines/coding.md` · `guidelines/testing.md` · `tests/quality/eslint-size-rules.mjs`
- **Model:** same — the scope tests and the size control span five directories and the tooling configuration
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. The changed tests are written first and seen failing before the configuration changes; the size control is also seen failing with the limit switched off for one of the directories, then restored. Through the queue: `npm test -- tests/quality/test_source_tool_scope.py`; `npm test -- tests/quality/test_function_and_file_size.py`; `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py`; `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Foundation entries, rows 1-2 · Foundation entries, row 14

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — ESLint sprawdza też skrypty skilla `loop2-scene-art` w obu kopiach.
- Settlements to record, row 2 — Limit rozmiaru funkcji i pliku obejmuje też skrypty skilla `loop2-scene-art`, bo idzie za zasięgiem ESLinta.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-29: scope gains the two `loop2-scene-art` directories; *Rejected* loses them as a reason — D-29
- Foundation entries, row 2 — 2. D-425: the limit on a function covers the scripts of `loop2-scene-art`, five agent-workflow directories — D-425
- Foundation entries, row 14 — 14. eslint-source-rules: its sentence names the two `loop2-scene-art` directories — eslint-source-rules

## Passages of the task your *Read* names

`.runs/task-cycles/testy-po-przegladzie/task.md:36-36` (To do, point 5):

5. `tests/quality/test_function_and_file_size.py`: kontrola podkłada za długą funkcję także w `scripts/` i w każdym katalogu narzędzi agentów, który D-425 obejmuje po punkcie 10, więc wyłączenie limitu dla któregokolwiek z nich oblewa test (loop2#154-5, loop2#155-5).

`.runs/task-cycles/testy-po-przegladzie/task.md:54-54` (To do, point 10):

10. ESLint obejmuje skrypty skilla `loop2-scene-art` w obu kopiach, `.claude/skills/loop2-scene-art/` i `.agents/skills/loop2-scene-art/`, tym samym zestawem reguł co skrypty skilla grania, a z nim limit rozmiaru funkcji i pliku. Zmieniają się `eslint.config.mjs`, testy, które pilnują zasięgu, D-29 i D-425 (loop2#142-5).

`.runs/task-cycles/testy-po-przegladzie/task.md:83-87` (Questions to settle, 1):

- 1. Czy skrypty rysujące obrazki (skill `loop2-scene-art`, dwie kopie) mają przechodzić ESLint?
  - Answer: a — objąć obie kopie.
  - Not chosen:
    - b, dopisać w D-29, że brak jest nadal przyjęty — nieznana nazwa w skrypcie dalej przejdzie bez sygnału
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „1 a”. Słaby punkt pokazany przy pytaniu: każda przyszła poprawka idzie do obu kopii.

`.runs/task-cycles/testy-po-przegladzie/task.md:145-145` (Context, ESLint trial):

- Próba ESLint z zestawem `recommended` na skryptach `loop2-scene-art`, 2026-12-29: 11 plików w każdej kopii, 0 zgłoszeń; w kopii `.claude` żadna funkcja ani plik nie przekracza limitu D-425.

`.runs/task-cycles/testy-po-przegladzie/task.md:182-185` (Settlements to record):

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | ESLint sprawdza też skrypty skilla `loop2-scene-art` w obu kopiach. | sentence of D-29 | *Questions to settle* 1 | czy objąć jedną kopię, czy obie |
| 2 | Limit rozmiaru funkcji i pliku obejmuje też skrypty skilla `loop2-scene-art`, bo idzie za zasięgiem ESLinta. | sentence of D-425 | *Questions to settle* 1; *To do* 10 | czy limit rozmiaru zostaje przy trzech katalogach narzędzi agentów |

## Also read (current ranges; where they differ from the plan's, these hold)

- `foundations/decisions.md:497-511` D-29
- `foundations/decisions.md:898-916` D-425
- `foundations/invariants.md:408-417` eslint-source-rules
- `foundations/invariants.md:1488-1497` function-and-file-size
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `tests/quality/eslint-size-rules.mjs` 

## Slice 4: your section of the plan, word for word

### Slice 4 — Node scripts keep the rules of import and unknown argument

- **Goal:** `scripts/build.mjs`, `scripts/kitchen-sink.mjs`, `scripts/test-node-file.mjs` and `scripts/local-start.mjs` keep node-script-rules: an import does nothing, ends with 0 and no output, in a copy with no `node_modules` and no built game (so no static import of a package or of a built module), and a direct run with an unknown argument ends with 2 and a line starting with `usage:` on the error output, changing nothing. `scripts/test-node-file.mjs` takes one path of a file, not only `*.test.mjs` (`tests/view/memory-limit.test.mjs` hands it `tests/view/memory-limit-child.mjs`). Every call that works today works unchanged. What the server of the kitchen-sink page listens on and serves does not change (preview-server-access holds by review until that boundary changes, D-76), and local-start-access holds as before. The test of the rule loses its mark of an expected failure, *Violated* of node-script-rules says `no` (Foundation entries, row 12), and `guidelines/coding-node-script.md` no longer says that the test will not stop a file that breaks a rule.
- **Change:** `scripts/build.mjs` · `scripts/kitchen-sink.mjs` · `scripts/test-node-file.mjs` · `scripts/local-start.mjs` · `tests/invariants/test_node_script_rules.py` · `foundations/invariants.md` · `guidelines/coding-node-script.md`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:55-55` To do, point 11 · `.runs/task-cycles/testy-po-przegladzie/task.md:76-79` Acceptance criteria · `.runs/task-cycles/testy-po-przegladzie/task.md:140-141` Context, the five scripts · `foundations/decisions.md:977-991` D-537 · `foundations/decisions.md:1072-1086` D-76 · `foundations/invariants.md:1568-1577` node-script-rules · `foundations/invariants.md:638-647` focused-test-execution · `foundations/invariants.md:598-607` preview-server-access · `foundations/invariants.md:1228-1237` local-start-access · `foundations/invariants.md:518-527` application-build-kitchen-sink · `guidelines/coding.md` · `guidelines/testing.md` · `tests/invariants/script_rules_support.py` · `scripts/measure-passwords.mjs` · `tests/view/memory-limit.test.mjs`
- **Model:** same — trust boundary scripts, several callers that must keep working
- **Risk:** trust boundary — `scripts/kitchen-sink.mjs`, `scripts/local-start.mjs`
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. The test without the mark is seen failing first. `npm test -- tests/invariants/test_node_script_rules.py`; `npm run build`; `npm test -- tests/view/memory-limit.test.mjs`; `npm run local` started in the background, its address answering, then `npm run local:stop`; through the queue `npm test -- tests/invariants/test_local_start_access.py`, `tests/invariants/test_application_build_kitchen_sink.py`, `tests/invariants/test_application_build_output.py`, `tests/invariants/test_cross_part_imports.py`, `tests/quality/test_test_gate.py`, `tests/quality/test_quality_invariants.py`, one command each; the kitchen-sink page both with `--build-only` and served once: run `node scripts/kitchen-sink.mjs` with a PATH that holds only the directory of the Node.js program, so that no browser opens, fetch the printed address, stop it; `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 3 · Foundation entries, row 12

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — 12. node-script-rules: *Violated* `no` — node-script-rules

## Slice 4: passages of the task

`.runs/task-cycles/testy-po-przegladzie/task.md:55-55` (To do, point 11):

11. `scripts/build.mjs`, `scripts/kitchen-sink.mjs`, `scripts/test-node-file.mjs`, `scripts/local-start.mjs` i `scripts/audit_dependencies.py` spełniają niezmienniki `node-script-rules` i `python-script-rules`: import nic nie robi, a nieznany argument kończy się odmową. `scripts/test-node-file.mjs` przyjmuje jedną ścieżkę pliku, nie tylko `*.test.mjs`, bo `tests/view/memory-limit.test.mjs` podaje mu `tests/view/memory-limit-child.mjs`. Dotychczasowe wywołania działają bez zmian. Oba testy tracą oznaczenie oczekiwanej porażki, *Violated* obu niezmienników mówi `no`, a `guidelines/coding-node-script.md` i `guidelines/coding-python-script.md` nie mówią już, że test nie zatrzyma pliku łamiącego regułę (F-26).

`.runs/task-cycles/testy-po-przegladzie/task.md:76-79` (Acceptance criteria):

### Acceptance criteria

- Każdy test zmieniony albo dodany w punktach 1–8 raz widziano z porażką na celowo zepsutym kodzie.
- `npm run build`, `npm test -- <plik>`, `npm run local` z `--stop` i strona kitchen-sink działają po zmianie z punktu 11 tak jak przed nią.

`.runs/task-cycles/testy-po-przegladzie/task.md:140-141` (Context, the five scripts):

- Pięć skryptów z punktu 11 potwierdziło uruchomienie sprawdzenia z obu testów 2026-12-29; pozostałe skrypty w `scripts/` spełniają reguły.
- Kopia, na której test importuje skrypt, nie ma `node_modules`, więc statyczny import pakietu też łamie regułę (`guidelines/coding-node-script.md`, „Import niczego nie robi”).

## Slice 4: also read

- `foundations/decisions.md:977-991` D-537
- `foundations/decisions.md:1072-1086` D-76
- `foundations/invariants.md:1568-1577` node-script-rules
- `foundations/invariants.md:638-647` focused-test-execution
- `foundations/invariants.md:598-607` preview-server-access
- `foundations/invariants.md:1228-1237` local-start-access
- `foundations/invariants.md:518-527` application-build-kitchen-sink
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `tests/invariants/script_rules_support.py` 
- `scripts/measure-passwords.mjs` 
- `tests/view/memory-limit.test.mjs` 

## Slice 5: your section of the plan, word for word

### Slice 5 — the dependency audit script refuses an unknown argument

- **Goal:** `scripts/audit_dependencies.py` keeps python-script-rules: a direct run with an unknown argument ends with 2 and a message on the error output and changes nothing; an import does nothing; its call with no argument works unchanged. The test of the rule loses its mark of an expected failure, *Violated* of python-script-rules says `no` (Foundation entries, row 13), and `guidelines/coding-python-script.md` no longer says that the test will not stop a file that breaks a rule.
- **Change:** `scripts/audit_dependencies.py` · `tests/invariants/test_python_script_rules.py` · `foundations/invariants.md` · `guidelines/coding-python-script.md`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:55-55` To do, point 11 · `foundations/decisions.md:992-1006` D-538 · `foundations/invariants.md:1578-1587` python-script-rules · `foundations/invariants.md:578-587` dependency-audit-refusal · `guidelines/coding.md` · `guidelines/testing.md` · `tests/invariants/script_rules_support.py` · `scripts/test.py` · `tests/quality/test_audit_dependencies.py`
- **Model:** same — trust boundary script
- **Risk:** trust boundary — `scripts/audit_dependencies.py`
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. The test without the mark is seen failing first. `npm test -- tests/invariants/test_python_script_rules.py`; `npm test -- tests/quality/test_audit_dependencies.py`; through the queue `npm test -- tests/quality/test_quality_invariants.py`; `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 4 · Foundation entries, row 13

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 13 — 13. python-script-rules: *Violated* `no` — python-script-rules

## Slice 5: passages of the task

`.runs/task-cycles/testy-po-przegladzie/task.md:55-55` (To do, point 11):

11. `scripts/build.mjs`, `scripts/kitchen-sink.mjs`, `scripts/test-node-file.mjs`, `scripts/local-start.mjs` i `scripts/audit_dependencies.py` spełniają niezmienniki `node-script-rules` i `python-script-rules`: import nic nie robi, a nieznany argument kończy się odmową. `scripts/test-node-file.mjs` przyjmuje jedną ścieżkę pliku, nie tylko `*.test.mjs`, bo `tests/view/memory-limit.test.mjs` podaje mu `tests/view/memory-limit-child.mjs`. Dotychczasowe wywołania działają bez zmian. Oba testy tracą oznaczenie oczekiwanej porażki, *Violated* obu niezmienników mówi `no`, a `guidelines/coding-node-script.md` i `guidelines/coding-python-script.md` nie mówią już, że test nie zatrzyma pliku łamiącego regułę (F-26).

## Slice 5: also read

- `foundations/decisions.md:992-1006` D-538
- `foundations/invariants.md:1578-1587` python-script-rules
- `foundations/invariants.md:578-587` dependency-audit-refusal
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `tests/invariants/script_rules_support.py` 
- `scripts/test.py` 
- `tests/quality/test_audit_dependencies.py` 

## Slice 12: your section of the plan, word for word

### Slice 12 — entries name the mail test and the balance part

- **Goal:** The test `test_production_account_configuration_is_fixed` of `tests/invariants/test_loop2_host_sharing.py` cites the invariant account-email-via-outsider (its assertions already hold the two values of that sentence; where one is missing, add it and see it fail once) and *Method* of the invariant says `test` (Foundation entries, row 11). The part `balance-tools` stands in *Part* of ruff-source-rules, ruff-source-format and document-test-memory-limit (Foundation entries, row 10), in *Scope* of D-30, D-433, D-268, D-74 and D-89 and in the deciding sentences of D-30 and D-433 that list the parts (Foundation entries, rows 8-9), and the quotation of D-433 in `tests/quality/test_quality_invariants.py` takes the entry's new sentence.
- **Change:** `foundations/decisions.md` · `foundations/invariants.md` · `tests/invariants/test_loop2_host_sharing.py` · `tests/quality/test_quality_invariants.py`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:61-62` To do, points 14 and 15 · `.runs/task-cycles/testy-po-przegladzie/task.md:136-136` Context, the choice of 2026-12-22 · `foundations/decisions.md:512-526` D-30 · `foundations/decisions.md:932-948` D-433 · `foundations/decisions.md:1594-1674` D-268 · `foundations/decisions.md:1042-1056` D-74 · `foundations/decisions.md:1243-1257` D-89 · `foundations/invariants.md:418-427` ruff-source-rules · `foundations/invariants.md:448-457` ruff-source-format · `foundations/invariants.md:1238-1247` document-test-memory-limit · `foundations/invariants.md:968-977` account-email-via-outsider · `guidelines/coding.md` · `guidelines/testing.md` · `tests/invariants/test_loop2_host_sharing.py:535-600`
- **Model:** same — foundation citation and a quotation a quality test holds
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. `npm test -- tests/invariants/test_loop2_host_sharing.py`; through the queue `npm test -- tests/quality/test_quality_invariants.py`; `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 11 · Slice 5 · Foundation entries, rows 8-11

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — 8. D-30 and D-433: `balance-tools` in the sentence and *Scope* — D-30
- Foundation entries, row 9 — 9. D-268, D-74, D-89: `balance-tools` in *Scope* — D-268
- Foundation entries, row 10 — 10. ruff-source-rules, ruff-source-format, document-test-memory-limit: `balance-tools` in *Part* — ruff-source-rules, ruff-source-format, document-test-memory-limit
- Foundation entries, row 11 — 11. account-email-via-outsider: *Method* `test` — account-email-via-outsider

## Slice 12: passages of the task

`.runs/task-cycles/testy-po-przegladzie/task.md:61-62` (To do, points 14 and 15):

14. Test `test_production_account_configuration_is_fixed` w `tests/invariants/test_loop2_host_sharing.py` przywołuje niezmiennik `account-email-via-outsider`, a jego *Method* mówi `test` (F-28).
15. Część `balance-tools` stoi w *Part* niezmienników `ruff-source-rules`, `ruff-source-format` i `document-test-memory-limit`, w *Scope* decyzji D-30, D-433, D-268, D-74 i D-89 oraz w zdaniach wiążących D-30 i D-433, które wyliczają części, razem z cytatem D-433 w `tests/quality/test_quality_invariants.py` (F-29, loop2#155-4).

`.runs/task-cycles/testy-po-przegladzie/task.md:136-136` (Context, the choice of 2026-12-22):

- Wybór Mariusza z 2026-12-22 przy F-21 i F-22: zapisać stan faktyczny; przy F-26, F-28, F-29 i F-30: według zaleceń przeglądu.

## Slice 12: also read

- `foundations/decisions.md:512-526` D-30
- `foundations/decisions.md:932-948` D-433
- `foundations/decisions.md:1594-1674` D-268
- `foundations/decisions.md:1042-1056` D-74
- `foundations/decisions.md:1243-1257` D-89
- `foundations/invariants.md:418-427` ruff-source-rules
- `foundations/invariants.md:448-457` ruff-source-format
- `foundations/invariants.md:1238-1247` document-test-memory-limit
- `foundations/invariants.md:968-977` account-email-via-outsider
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `tests/invariants/test_loop2_host_sharing.py:535-600` 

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
