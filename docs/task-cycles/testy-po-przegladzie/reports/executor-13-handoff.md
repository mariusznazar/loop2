# Handoff: executor-13

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md` (make-change), variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slices 13, 15 of the plan, in this order, and only them; you are the one agent of this package (the orchestrator's choice). Commit your work on the task branch (by path, English messages in the form of the repository's commits). Do not push.
- Base of the slice: cc8946c91
- Frozen task: `.runs/task-cycles/testy-po-przegladzie/task.md`; plan: `.runs/task-cycles/testy-po-przegladzie/plan.md` (your passages are copied below).
- Spec: none. Trust boundary: yes (scripts/audit_dependencies.py, scripts/kitchen-sink.mjs, scripts/local-start.mjs). Irreversible operation: no.
- Working copies directory: `.runs/executor-13/`
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/executor-13-report.md`. That file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- Keep each slice's own commits (never one commit across two slices), do each slice's checks, and give in your one report a section per slice with its base, head, checks with exit codes and the sections the method asks.
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless named here.
- `main` was merged in after the plan was written (cc8946c91), with the task of measuring maps on GitHub (slice 15's condition "where it is merged by then" holds) and the cook's dishes. Take D-483, `balance/`, its tests and both copies of the skill `loop2-balance` as they stand now; find by name what moved. The decision on ordering the measurement on GitHub now bears D-1030. New decisions, if any, are numbered from D-1050.
- Slice 15 is made after slice 13 in this same package, each with its own commits.


## Your section of the plan, word for word

### Slice 13 — tests of the balance command on the smallest data

- **Goal:** Tests that run the command of the balance instrument on the smallest data fail when: `check-map` writes no line of the number of threads on the error output, or no warning there for too large a `--jobs`; the default number of threads is no longer taken from the number of processors and the free memory of the computer; a command run with `--out` does not write its result to the given file on disk (one cheap mode is enough, the writing is common to all, in `main()` of `balance/cli.mjs`). The case of the default number keeps its outcome whether or not the default is later capped at 8: the default it expects is below 8. *Verification* of D-483 and of D-429 names what no test holds after this (Foundation entries, rows 6-7), in words that stay true whatever the cap of the default: they name no thread number and no cap. No code in `balance/` changes. This slice itself writes Foundation entries, rows 6-7, through `the-way-record-decision`, once its tests stand.
- **Change:** `tests/balance/threads.test.mjs` · `tests/balance/cli.test.mjs` · `tests/balance/check-map.test.mjs` · `foundations/decisions.md`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:49-49` To do, point 8 · `.runs/task-cycles/testy-po-przegladzie/task.md:111-115` Questions to settle, 6 · `.runs/task-cycles/testy-po-przegladzie/task.md:78-78` Acceptance criteria · `foundations/decisions.md:14973-14985` D-483 · `foundations/decisions.md:14920-14934` D-429 · `foundations/invariants.md:1528-1537` balance-instrument-threads · `foundations/invariants.md:1508-1517` balance-instrument-file-writes · `foundations/invariants.md:1518-1527` balance-instrument-repeatability · `guidelines/coding.md` · `guidelines/testing.md` · `balance/threads.mjs:1-200` · `balance/cli.mjs:400-416` · `balance/cli.mjs:530-580` · `balance/cli.mjs:870-939`
- **Model:** same — writes two foundation entries (WAY-229) and designs tests of the command
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. Each changed or added test is seen failing once on product code broken by hand for that purpose; the break is undone (`git diff --stat -- src scripts balance` prints nothing of it) and the report gives the break and the failure. Then `npm test -- <each changed test file>`, one at a time; `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 12 · Foundation entries, rows 6-7

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — 6. D-483 *Verification*: what no test holds — D-483
- Foundation entries, row 7 — 7. D-429 *Verification*: what no test holds — D-429

## Passages of the task your *Read* names

`.runs/task-cycles/testy-po-przegladzie/task.md:49-49` (To do, point 8):

8. Testy przyrządu balansu, na najmniejszych danych (https://github.com/mariusznazar/loop2/pull/263, „Minor findings” 1 i 2; loop2#197-3): `check-map` pisze na wyjściu błędów linię o liczbie wątków, a przy zbyt dużym `--jobs` ostrzeżenie; domyślna liczba wątków bierze się z liczby procesorów i wolnej pamięci komputera; polecenie uruchomione z `--out` zapisuje wynik do podanego pliku na dysku; wystarczy jeden, tani tryb, bo zapis jest wspólny dla wszystkich, w `main()` w `balance/cli.mjs`. *Verification* decyzji D-483 i D-429 nazywa to, czego po tej zmianie nadal nie trzyma żaden test.

`.runs/task-cycles/testy-po-przegladzie/task.md:111-115` (Questions to settle, 6):

- 6. Dopisać testy przyrządu balansu czy nazwać ich brak w D-483 i D-429?
  - Answer: a — dopisać testy na najmniejszych danych.
  - Not chosen:
    - b, tylko nazwać braki w obu wpisach — usterka dalej przejdzie
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „6 a”. Słaby punkt pokazany przy pytaniu: testy uruchamiają polecenie, więc trochę wydłużą przebieg.

`.runs/task-cycles/testy-po-przegladzie/task.md:78-78` (Acceptance criteria):

- Każdy test zmieniony albo dodany w punktach 1–8 raz widziano z porażką na celowo zepsutym kodzie.

## Also read (current ranges; where they differ from the plan's, these hold)

- `foundations/decisions.md:15099-15111` D-483
- `foundations/decisions.md:15046-15060` D-429
- `foundations/invariants.md:1528-1537` balance-instrument-threads
- `foundations/invariants.md:1508-1517` balance-instrument-file-writes
- `foundations/invariants.md:1518-1527` balance-instrument-repeatability
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `balance/threads.mjs:1-200` 
- `balance/cli.mjs:400-416` 
- `balance/cli.mjs:530-580` 
- `balance/cli.mjs:870-939` 

## Slice 15: your section of the plan, word for word

### Slice 15 — the default number of threads is at most 8

- **Goal:** This slice is made last, on the task branch with `main` merged in: with the task of measuring maps on GitHub (branch `task/pomiar-map-na-githubie`) where it is merged by then, and on today's `main` otherwise; D-483 and the files are taken as that `main` leaves them, found by name where the lines given have moved. The modes `progression` and `check-map` count by default on the smallest of: the processors less one, the threads the free memory holds, and 8; at least 1. `--jobs N` works as today, above 8 too. `threadPlan` in `balance/threads.mjs`, its tests, the help of the command and both copies of the skill `loop2-balance` (byte-identical) say so, and D-483 (Foundation entries, row 3) says it, *Rationale* naming that 8 comes from one measurement on one computer (skill `loop2-balance`, section „Timing”: 14 chunks a second on 8 threads, 13 on 19); its text that the default takes nearly the whole computer is corrected. What an earlier slice wrote into *Verification* of D-483 about what no test holds stays. The settlement in the task's words: „Pomiar map bierze domyślnie najwyżej 8 wątków, a `--jobs` ustawia dowolną liczbę jak dotąd.” This slice itself writes Foundation entries, row 3, through `the-way-record-decision`.
- **Change:** `balance/threads.mjs` · `balance/cli.mjs` · `tests/balance/threads.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `foundations/decisions.md`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:53-53` To do, point 9 · `.runs/task-cycles/testy-po-przegladzie/task.md:88-93` Questions to settle, 2 · `.runs/task-cycles/testy-po-przegladzie/task.md:144-144` Context, the measurement of threads · `.runs/task-cycles/testy-po-przegladzie/task.md:186-186` Settlements to record · `foundations/decisions.md:14973-14985` D-483 · `foundations/invariants.md:1528-1537` balance-instrument-threads · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `.claude/skills/loop2-balance/SKILL.md:780-888`
- **Model:** same — writes a foundation entry (WAY-229) on a merged main
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. The test of the cap is written first and seen failing. `npm test -- tests/balance/threads.test.mjs`, then each other test file of `tests/balance/` that runs the command; both copies of the skill compared with `cmp`; `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 13 · Foundation entries, row 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Pomiar map bierze domyślnie najwyżej 8 wątków, a `--jobs` ustawia dowolną liczbę jak dotąd. — D-483

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-483: default at most 8, `--jobs` unchanged — D-483

## Slice 15: passages of the task

`.runs/task-cycles/testy-po-przegladzie/task.md:53-53` (To do, point 9):

9. Tryby `progression` i `check-map` przyrządu balansu biorą domyślnie najwyżej 8 wątków: najmniejszą z liczb procesorów bez jednego, wątków mieszczących się w pamięci i 8, a co najmniej 1. `--jobs N` działa jak dziś. Zmieniają się D-483, `threadPlan` w `balance/threads.mjs` i jej testy, pomoc polecenia oraz obie kopie skilla `loop2-balance`. D-483 mówi, że 8 pochodzi z jednego pomiaru na jednym komputerze (F-30).

`.runs/task-cycles/testy-po-przegladzie/task.md:88-93` (Questions to settle, 2):

- 2. Czy pomiar map ma domyślnie brać najwyżej 8 wątków, i czy zapisać to teraz?
  - Answer: a — domyślnie najwyżej 8 już w tym zadaniu, które wchodzi po zadaniu o pomiarze na GitHubie i bierze D-483 w stanie, który tamto zostawi. Bez osobnego pomiaru; potwierdza go pełny pomiar na końcu projektu 3.
  - Not chosen:
    - b, zmienić dopiero po pełnym pomiarze — do tego czasu pomiar bez `--jobs` zajmuje prawie cały komputer
    - c, nie zmieniać — ok. 3,3 GB pamięci więcej bez zysku w czasie
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „2 a; to zadanie wchodzi po pomiarze na GitHubie; bierze D-483 w stanie, który tamto zostawi, i dopisuje tylko limit 8”. Słaby punkt pokazany przy pytaniu: 8 pochodzi z jednego pomiaru na krótkich porcjach.

`.runs/task-cycles/testy-po-przegladzie/task.md:144-144` (Context, the measurement of threads):

- Pomiar wątków: 14 porcji na sekundę na 8 wątkach i 13 na 19 (skill `loop2-balance`, sekcja „Timing”).

`.runs/task-cycles/testy-po-przegladzie/task.md:186-186` (Settlements to record):

| 3 | Pomiar map bierze domyślnie najwyżej 8 wątków, a `--jobs` ustawia dowolną liczbę jak dotąd. | sentence of D-483 | *Questions to settle* 2 | czy limit 8 dotyczy też `--jobs` |

## Slice 15: also read

- `foundations/decisions.md:15099-15111` D-483
- `foundations/invariants.md:1528-1537` balance-instrument-threads
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `guidelines/coding-balance-instrument.md` 
- `.claude/skills/loop2-balance/SKILL.md:780-888` 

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
