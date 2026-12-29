**State: ready** — nothing below waits for your answer; merging accepts the listed choices.

## What you will see

All the tests of the game can now be ordered by hand on GitHub for any pushed branch, also one with no request to merge yet. Such a run does the same work as the run of a request, on the branch alone, and its result carries another name, so it can never stand in for the required check of a request. It was tried on this branch before this request was opened: it passed in 8 minutes 18 seconds ([run](https://github.com/mariusznazar/loop2/actions/runs/52622459186)).

The instructions for measuring maps now say that an agent waits for a long measurement only when it picks numbers from the result. Otherwise the session leading the task orders one measurement and collects it before the review of the whole change.

### Underneath

One new way to start the existing test workflow, the test of that workflow, and the documents that describe it.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The result of a run ordered by hand is named `tests-manual`; the task asked only for another name than the required one.
2. The waiting rule covers every agent of a task that makes the change, not only an agent of one slice of it, because the need was that no such agent stands idle.
3. Foundation entries written beyond what you saw in the task: how CI checks a request now also describes the run by hand and says it replaces neither the required check nor the full test run before a merge (Foundation entries, 1); the division of the tests between at most four machines holds for every run (2); the description of the part that holds the workflow names both ways of starting it (3); three facts about GitHub that the run by hand rests on (4).
4. The test of the workflow was changed together with the rules it holds: it now allows exactly two ways to start, holds the two names of the result, and is stricter about what the run takes from the repository. Two sentences of decisions it quotes changed with it.

## Cost

About 45 minutes, most of it waiting; five agents on two models (Claude Sonnet 5.6 wrote, Claude Opus 5.6 reviewed), about 22 million tokens, almost all read from cache. One round of fixes for two small remarks, and three reviews. The table of stages stands in the record of the cycle. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, which keeps the commits, since the link to the record survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — nic poniżej nie czeka na Twoją odpowiedź; scalenie przyjmuje wymienione wybory.

## Co zobaczysz

Wszystkie testy gry da się teraz zamówić ręcznie na GitHubie dla każdej wypchniętej gałęzi, także takiej, która nie ma jeszcze prośby o scalenie. Taki przebieg robi to samo co przebieg przy prośbie, na samej gałęzi, a jego wynik ma inną nazwę, więc nigdy nie zastąpi wymaganego sprawdzenia. Został wypróbowany na tej gałęzi przed otwarciem prośby: przeszedł w 8 minut 18 sekund ([przebieg](https://github.com/mariusznazar/loop2/actions/runs/52622459186)).

Instrukcja pomiaru map mówi teraz, że agent czeka na długi pomiar tylko wtedy, gdy według wyniku dobiera liczby. W innym razie sesja prowadząca zadanie zamawia jeden pomiar i odbiera go przed przeglądem całej zmiany.

### Pod spodem

Jeden nowy sposób uruchomienia istniejących testów na GitHubie, test tego ustawienia i dokumenty, które je opisują.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo puścić

none

### Przyjmujesz scaleniem

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, powiedz który.

1. Wynik przebiegu ręcznego nazywa się `tests-manual`; zadanie prosiło tylko o inną nazwę niż wymagana.
2. Zasada czekania obejmuje każdego agenta zadania, który robi zmianę, nie tylko agenta jednego kawałka, bo chodziło o to, żeby żaden taki agent nie stał.
3. Zapisy w fundamencie projektu, których nie widziałeś w zadaniu: opis sprawdzania prośby przez GitHuba obejmuje też przebieg ręczny i mówi, że nie zastępuje on ani wymaganego sprawdzenia, ani pełnego przebiegu testów przed scaleniem; podział testów na najwyżej cztery maszyny dotyczy każdego przebiegu; opis części repozytorium, która trzyma to ustawienie, wymienia oba sposoby uruchomienia; doszły trzy fakty o GitHubie, na których opiera się przebieg ręczny.
4. Test ustawienia zmienił się razem z zasadami, których pilnuje: dopuszcza dokładnie dwa sposoby uruchomienia, trzyma obie nazwy wyniku i ostrzej sprawdza, co przebieg bierze z repozytorium. Razem z nim zmieniły się dwa zdania decyzji, które cytuje.

## Koszt

Około 45 minut, głównie czekania; pięciu agentów na dwóch modelach (Claude Sonnet 5.6 pisał, Claude Opus 5.6 przeglądał), około 22 milionów tokenów, prawie wszystkie z pamięci podręcznej. Jedna runda poprawek dwóch drobnych uwag i trzy przeglądy. Tabela etapów jest w zapisie cyklu. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie umiał stwierdzić, że są niepotrzebne; ta prośba na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, bo tylko wtedy przetrwa odnośnik do zapisu cyklu.

</details>

## Technical changes

- `.github/workflows/tests.yml` gains `workflow_dispatch` with no inputs; the last job is named by `github.event_name` (`tests` on a pull request, `tests-manual` by hand).
- `tests/quality/test_ci_workflow.py` pins the whole `on:` block, the name expression and the checkout's three entries.
- `guidelines/testing.md`, "Test files in the gate": how to order, wait for and read a run by hand.
- Both copies of `loop2-balance`, "A measurement on GitHub": who waits for a measurement.
- `README.md`, `foundations/`, and the docstring of `tests/invariants/test_account_server_typecheck.py`.
- Commits: e2a646b72 the change, 7107c9680 the fix of two Minor findings, 21f140459 the return step, b7387b11d the merge of `main` (no conflict; `foundations/decisions.md` was changed on both sides in different entries, so the reviewed code did not change).

## Checks

- The final gate is the CI run on the head of this request pushed last; its result is added here once it ends.
- The run by hand on b7387b11d: success, 8m18s; parts 1-4 success, last job `tests-manual` success ([run](https://github.com/mariusznazar/loop2/actions/runs/52622459186)).
- Focused runs `tests/quality/test_ci_workflow.py` (14 tests) and `tests/agent_workflow/test_loop2_balance_skill.py` (3 tests): exit 0; Ruff, `foundation_check.py`, `check_instructions.py`: clean.
- The reviewer broke `tests.yml` in 13 ways in memory; the tests caught each.
- `tests/invariants/test_account_server_typecheck.py`, whose docstring alone changed: 2 of its 9 tests could not run on this computer (no `node_modules`); CI runs them.
- Not run: `actionlint` (not installed); the full gate on this computer (by your instruction, CI runs it).
- Directories of earlier tasks kept: latarenka-na-uzycia (task/latarenka-na-uzycia, uncommitted changes, not merged); pierwsza-mapa-kucharza (task/pierwsza-mapa-kucharza, commits not on origin); powiekszenie-rysunku-mapy (task/powiekszenie-rysunku-mapy, not seen as merged when the cycle started); testy-karty-i-python (task/testy-karty-i-python, uncommitted changes); base (detached, goes with the directory that holds it).

## Foundation entries

1. D-413 — all the tests can also be ordered by hand on a branch, with or without a pull request, and that run stands neither for the required check `tests` nor for the full gate. Carries settlement row 1.
2. D-950 — the division of the tests between at most 4 machines holds for every run.
3. Part `agent-workflow` — holds the workflow that runs the tests on a pull request and by hand.
4. `github-actions-dispatch-commit` (a run by hand gets the last commit of its branch), `github-actions-pull-request-merge-branch` (a pull request's run checks out the merge with the target), `github-dispatch-checks-not-required` (checks of a run by hand do not satisfy a required check of a ruleset).

## Minor findings

1. One rewrapped docstring line is 108 characters where the text around it is wrapped at 100; looks only, `tests/invariants/test_account_server_typecheck.py:39` ("the rewrapped line has 108 characters, while the docstring around it is wrapped at 100").

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the task's note in the author's backlog, independent of a project plan.
- **Process pin:** 9614d4fdd5249fff1970fb3b9b08330b78cdff22.
- **Spec:** none, no open design choice.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** 2 of the cycle's own (items 1 and 2 above); none in the questions table besides them.
- **Blocking findings left:** none.
- **Record:** added after the request opened.
