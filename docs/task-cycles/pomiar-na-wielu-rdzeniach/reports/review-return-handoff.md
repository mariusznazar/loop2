# Handoff — the review of the return step, task `pomiar-na-wielu-rdzeniach`

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator of the cycle. You do not ask the human; your questions go to the orchestrator through your report.

## Where you work

- Worktree: `the task's worktree`, branch `task/pomiar-na-wielu-rdzeniach`. The shell starts in another checkout of the repository: change into the worktree in every command, and give file tools paths inside the worktree. Packages are installed. Never change the reviewed worktree, its index or its branch.
- Your directory for working copies: `.runs/review-return/`.
- Your report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/review-return-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if your tool refuses the write, return the report whole as your answer.
- The file `cycle.md` and the other files of the record directory that this handoff does not name are not yours to read.

## Your stage and its boundary

- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the return step's commits.
- Range: base `afd98ae61c9bfefd2d7345c3b0ca83116980590e`, head `02c95a8c` (confirm with `git rev-parse HEAD`). The two commits before the base only add and remove the cycle's record.
- The report of the return step: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-return-report.md`.
- Review the commits against the task and against the foundation entries the return step writes or corrects.
- The frozen task: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/task.md`. Since it was accepted, the human changed one requirement after seeing the measurements: the speed asked of both measurements is now "at least 4.5 times faster on this computer" than on the fork point, in place of 8 times.
- The rows of the task's *Settlements to record*, copied word for word from `.runs/task-cycles/pomiar-na-wielu-rdzeniach/task.md`:

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Tryby `progression` i `check-map` przyrządu balansu liczą domyślnie na tylu wątkach, ile wynosi najmniejsza z liczb: rdzenie minus jeden albo (wolna pamięć przy starcie minus 4 GB zapasu) / 300 MB na wątek, najmniej 1; flaga `--jobs N` ustawia dokładnie N wątków, także ponad tę liczbę, z ostrzeżeniem na wyjściu błędów, gdy N przekracza budżet pamięci, a przyrząd wypisuje tam liczbę wątków, na których liczy. | decision | *Questions to settle* 1, 2, 3, 5 i 6 (ich *Not chosen* trzymają drogi odrzucone; wybór człowieka); pomiar pamięci z *Context* idzie do uzasadnienia decyzji jako pomiar własny produktu, którego zapisu czytelnik repozytorium nie otworzy | które tryby liczą równolegle, ile wątków brać domyślnie, czy flaga tylko obniża, czy ostrzegać — późniejsza zmiana mogłaby np. podnieść domyślną liczbę do wszystkich rdzeni bez zapasu pamięci |
| 2 | Wynik `progression` i `check-map` dla tych samych flag, nakładek i ziaren jest ten sam przy każdej liczbie wątków, a pilnuje tego stały mały test w bramce. | invariant | *Need* i tytuł zadania („z wynikami identycznymi jak dziś”), *To do* 1–2; przyjęte: doradca dnia w imieniu Mariusza, 2026-12-05: „7 przyjmij — niezmiennik i stały mały test w bramce; cichy rozjazd wyników zależny od liczby rdzeni jest gorszy niż kilkanaście sekund bramki” | czy zostawić stały test porównujący wynik przy jednym i przy kilku wątkach — bez niego późniejsza zmiana podziału pracy (np. kolejność przy remisie, „the earliest on a tie” z D-477) mogłaby po cichu zmienić wynik |

## What you read

- Foundation entries, each whole: D-483, D-469, D-428, D-429 (`foundations/decisions.md`); the invariant `balance-instrument-threads` (`foundations/invariants.md`); the environment facts `node-os-available-parallelism`, `node-os-free-memory`, `node-worker-threads` (`foundations/environment_facts.md`); the glossary entry `overlay`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.

## Running things on this computer

- The full suite is not yours to run: never run `npm test` without naming test files.
- Long measurements of the cycle run in the background on this computer now, from `.runs/correction-1/`: do not touch that directory, start no full `progression` and no run on many threads, and stop only processes you started yourself.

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
