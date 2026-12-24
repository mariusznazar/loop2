**State: draft** — the runs on GitHub that show the time of the parts, the equal test counts and a red result for a failing part are not finished yet.

## What you will see

The tests of a request run on four GitHub machines at once, each with its own share, instead of one after another on one machine. The check you require before a merge keeps its name, and it is green only when all four shares ran and passed. On your computer the one command of tests works as before, and it can now also run one share alone. Nothing changes in the game.

This is the first of two requests of the task. Still to come: the invariant tests in several processes, a faster map measurement, the tests of the craftsman's previews and the mutation tool.

### Underneath

The runner of the tests knows which files belong to which share, a test holds the shares to the whole run, and a new test file joins a share by itself.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The shares carry numbers, not names, because files move between them to balance their time; a name would soon mislead. Inside one share the groups of Python tests run one after another, and the share stops at the first group that fails, so a failure can hide the result of the group after it.
2. The foundation changes that you have not seen: a share keeps the order of the steps of the full run; the command of tests also takes one share, and an unknown or empty share fails; the tests of a request run on several Linux machines and one final job gives the result; five facts about how GitHub runs, skips and limits jobs.
3. Existing tests that hold sentences of decisions were changed, namely the tests of the workflow of the request's tests, and new ones were added for the shares. They now ask for four machines and the final job in place of one machine.

## Cost

About one hour of working time of the agents up to the opening of this request, on Claude Opus 5.6 for the author and the reviewers and Claude Sonnet 5.6 for the lead, about 23 million tokens of which 22 million were read from a cache. One blocking review finding, fixed in one round.

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record of the cycle survives only then.

The foundation has waited for a review through 134 merges since the tag of the last review. The task of that review already stands in the backlog under the name "Przegląd fundamentu loop2 (skill `the-way-review-foundation`)". Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: draft** — przebiegi na GitHubie, które pokazują czas części, równą liczbę testów i czerwony wynik przy oblanej części, jeszcze się nie skończyły.

## Co zobaczysz

Testy prośby o scalenie idą na GitHubie na czterech maszynach naraz, każda ze swoją częścią, zamiast jeden po drugim na jednej. Sprawdzenie, którego wymagasz przed scaleniem, zachowuje nazwę i jest zielone tylko wtedy, gdy wszystkie cztery części się wykonały i przeszły. Na Twoim komputerze jedno polecenie testów działa jak dotąd, a dodatkowo umie uruchomić jedną część. W grze nic się nie zmienia.

To pierwsza z dwóch próśb tego zadania. Zostały: testy niezmienników w kilku procesach, szybszy pomiar map, testy podglądów rzemieślnika i narzędzie do testów mutacyjnych.

### Pod spodem

Skrypt uruchamiający testy wie, które pliki należą do której części, test pilnuje, że części dają razem cały przebieg, a nowy plik testów sam trafia do którejś części.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić albo przepuścić

none

### Przyjmujesz, scalając

Scalając, przyjmujesz te punkty; jeśli któryś Ci nie pasuje, napisz który.

1. Części mają numery, nie nazwy, bo pliki przechodzą między nimi dla wyrównania czasu i nazwa szybko by myliła. W jednej części grupy testów Pythona idą jedna po drugiej i część staje na pierwszej oblanej, więc porażka może zasłonić wynik następnej grupy.
2. Zmiany fundamentu, których nie widziałeś: część zachowuje kolejność kroków pełnego przebiegu; polecenie testów przyjmuje też jedną część, a nieznana albo pusta część oblewa; testy prośby idą na kilku maszynach z Linuksem, a wynik daje jedno zadanie końcowe; pięć faktów o tym, jak GitHub uruchamia, pomija i ogranicza zadania.
3. Zmienione zostały istniejące testy, które trzymają zdania decyzji, czyli testy pliku uruchamiającego testy prośby, i doszły nowe dla części. Wymagają teraz czterech maszyn i zadania końcowego zamiast jednej maszyny.

## Koszt

Około godziny pracy agentów do otwarcia tej prośby: Claude Opus 5.6 jako autor i recenzenci, Claude Sonnet 5.6 jako prowadzący, około 23 miliony tokenów, z czego 22 miliony odczytane z pamięci podręcznej. Jedna blokująca uwaga z przeglądu, poprawiona w jednej rundzie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; tylko wtedy przetrwa odnośnik do zapisu cyklu.

Fundament czeka na przegląd od 134 scaleń od znacznika ostatniego przeglądu. Zadanie tego przeglądu stoi już w backlogu pod nazwą „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)”. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

- `scripts/test.py` takes `--part <1|2|3|4>`; one list of stages serves the whole gate and each part (commits 29aabef8, 20350178).
- `.github/workflows/tests.yml` runs the four parts as the matrix job `part` with `fail-fast: false`; the job `tests` needs it, runs with `always()` and passes only on the result `success`.
- `README.md`, `guidelines/testing.md`, `guidelines/coding-python-script.md` and the foundation say the same (29aabef8, 20350178, 731e0a98).
- The review of the whole change found one Important error, a lost comma that joined two things a reviewer of the workflow looks for; it and five Minor findings were fixed in 20350178.

## Checks

- The final gate is the run of CI on the last head of this request; its result is not in yet. No full gate ran on the computer, at the request of the human: the computer was nearly out of memory.
- Failing tests before the change: none, taken from the run of pull request 248 on 4b7ae3e8, https://github.com/mariusznazar/loop2/actions/runs/51475831536.
- Not run yet: the workflow on GitHub, how a failed or canceled part shows in the final job, the equality of the test counts.
- Focused checks of the author and the reviewers, all exit 0: the tests of the parts, of the workflow and of the gate, the foundation check, the check of the instruction files.
- Own-work check of the author: no file falls out of the parts or runs twice; on the real tree the selections hold 520 files, 520 different.
- Mutation testing and screenshots: not called for, the change touches no simulation and no screen.

## Foundation entries

- D-950, row 1: a request is tested on at most 4 machines, each with one part, and `tests` passes only where every part ran and passed.
- Invariant `gate-parts`, row 2: every test file and both checks belong to a part.
- D-77, the cycle's: `npm test` also takes one part; an unknown or empty part fails.
- D-405, the cycle's: a part keeps the order of the stages; parts run at once only on separate machines.
- D-406, the cycle's: a part runs its Python directories one after another and starts none after one that fails.
- D-413, the cycle's: the tests run on several Linux machines and `tests` gives the result; the rest stays.
- Environment facts, the cycle's: `github-actions-concurrent-jobs` (at most 20 jobs at once on the plan Free), `github-actions-skipped-job-status` (a skipped required job counts as passed), `github-actions-always-condition` (`always()` holds in a canceled run), `github-actions-needed-job-skip` (a job that needs a failed or skipped job is skipped unless its condition makes it go on), `github-actions-needed-job-result` (the result of a needed job is one of four words).
- Changed tests that hold a sentence of a decision: `tests/quality/test_ci_workflow.py` (D-413, D-950) and `tests/quality/test_gate_parts.py`, new (D-77, D-405, D-406, the invariant `gate-parts`).

## Minor findings

From the review of the return step, none fixed:

- The *Rejected* of D-405 has `unknown` for the stages of a part and not for where parts run at the same time (`foundations/decisions.md`, D-405).
- The rationale of D-950 and the comment above the job `tests` speak of a needed job that did not succeed, a little more than the fact under them says about a canceled one (`foundations/decisions.md`, D-950; `.github/workflows/tests.yml`).
- One line of an edited paragraph was not wrapped again (`guidelines/coding-python-script.md:62`).
- The list of refusals of the runner in D-538 does not name an unknown part (`foundations/decisions.md`, D-538).

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** shorter checks before a merge, the first of two requests: the split of the tests on GitHub; an independent task, from the task document of 2026-12-24.
- **Process pin:** `49639a42`, unchanged.
- **Spec:** none; the number of machines, the final job and the completeness of the parts were settled at the task.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** three, in the table of questions of the record.
- **Blocking findings left:** none.
- **Record:** added after the request opens.
