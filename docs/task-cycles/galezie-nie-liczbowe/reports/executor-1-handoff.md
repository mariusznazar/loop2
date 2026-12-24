# Handoff: executor of Slice 1

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: 731f7423. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-1-report.md`
Your directory for working copies: `.runs/executor-1/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 1 — the branches of the three trees of making stand in a data file of their own

- **Goal:** A move with no change of behaviour. The branches of `weaponCrafting`, `toolCrafting` and `clothingCrafting`, from `strongBinding` to `strongShield` in `BRANCHES`, about 135 lines, move word for word and in order to `src/browser/sim/data/branches-of-making.ts`, and `BRANCHES` spreads them with one line in the same place. The new file imports only from `src/browser/sim/data/branch-effects.ts`, so the two files do not import each other; the check of the type of a branch stays where `BRANCHES` stands. Nothing is re-exported. `skills.ts` falls from about 786 to about 660 lines of code. The table „Files of this kind” of `guidelines/coding-content-data.md` gains the two new data files of this task, this one and `src/browser/sim/data/branches-without-number.ts`, which Slice 4 makes. No test is changed; the named tests pass before and after.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/data/branches-of-making.ts` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/galezie-nie-liczbowe/task.md:338-342` To do, point 18 · `src/browser/sim/data/branch-effects.ts` · `foundations/decisions.md:919-936` D-425
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/tiers.test.mjs tests/sim/skills.test.mjs tests/sim/data.test.mjs tests/view/knowledge-trees.test.mjs` (before each run at least 5 GB of free memory) · `python -B tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-425: `foundations/decisions.md:919-937`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:338-342 — To do, point 18

18. Miejsce w plikach. Kontrola jakości dopuszcza 800 wierszy kodu w pliku (bez pustych i bez komentarzy; `saved-game.ts` i testy są poza nią) i 200 w funkcji (D-425). Stan na `main` (6f6a61a5), liczony na boku tym samym sposobem, więc co do kilku wierszy: `src/browser/sim/data/skills.ts` 786, `program.ts` 758, `understanding.ts` 747, `run.ts` 649, funkcja `landUse` w `landing.ts` 178.
   - **Gałęzie.** Siedem definicji po 8–9 wierszy przekroczyłoby granicę w `skills.ts`. Stoją więc w nowym pliku, np. `src/browser/sim/data/branches-without-number.ts`, a `BRANCHES` bierze każdą jednym wierszem na jej miejscu w rzędzie, bo kolejność danych jest kolejnością na ekranie Wiedza. Razem z progami i parami „czynność → umiejętność” plik miałby wtedy około 795 wierszy.
   - **Wyniesienie części `skills.ts`.** Po tym zadaniu plik ma co najmniej 40 wolnych wierszy kodu, czyli najwyżej 760, bo zaraz po nim scala się zadanie 8 i dokłada swoje drzewo (doradca dnia, 2026-12-24). To zadanie wynosi więc do osobnego pliku danych, np. `src/browser/sim/data/branches-of-making.ts`, gałęzie trzech drzew wytwarzania: broni, narzędzi i ubrań (`weaponCrafting`, `toolCrafting`, `clothingCrafting`; w `BRANCHES` od `strongBinding` do `strongShield`, około 135 wierszy). `BRANCHES` włącza je jednym wierszem w tym samym miejscu, więc nazwy, treść i kolejność gałęzi zostają, a gra działa tak samo. W `skills.ts` zostaje około 660 wierszy. Same typy i stałe to za mało: około 30 wierszy. Tych gałęzi nie rusza ani reszta tego zadania, ani zadanie 8, które włącza swój plik na końcu obu list; końce list i tabela umiejętności zostają na miejscu.
   - Nowe rodzaje skutku gałęzi („otwiera warunek”, „ciepły posiłek”) dochodzą w `src/browser/sim/data/branch-effects.ts`.
   - **Odmowy i skutki.** `program.ts` i `understanding.ts` mają około 40–50 wolnych wierszy na oba cykle razem. Odmowy i skutki „Rozbierz”, „Wielkiej odnowy” i „Przywołaj” oraz skutek „Rzuć” stoją we własnym module, jak naprawa w `src/browser/sim/mending.ts`, a te pliki i `landUse` tylko go wołają. Wyjątek, żeby moduł i `program.ts` nie zależały od siebie w kółko: odmowa „Rzuć” zostaje w `combatRefusal`, a zasięg „Wyczuj” moduł dostaje jako argument. Zadanie 8 robi tak samo ze swoimi.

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


## Rules of this cycle that bind every agent

- Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator in your return, never to the human.
- Worktree: `the worktree of the task`, branch `task/galezie-nie-liczbowe`. Work from its root. Every other worktree and checkout of this repository is read-only for you; other cycles work in them now. Never run `git stash`.
- The files of `.runs/task-cycles/galezie-nie-liczbowe/` other than those this handoff names are not yours to read.
- Memory of the computer is nearly full. Before every test run and every build check the free physical memory and go on only with at least 5 GB free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`); if it is less, wait and check again. Tests run with at most 2 processes at once (`node --test --test-concurrency=2 <files>`). Do NOT run `npm test` or any other run of the whole gate: CI on the request is the gate. Run focused tests of what you change.
- Browser: at most one at a time, only with at least 6 GB free, headless (no window). Close it when done.
- Do not run a `progression` measurement of the balance instrument; the human gives its start signal later.
- New decisions of this task are numbered D-770 to D-789, and no other number. D-790 and above belong to other tasks.
- After this task `src/browser/sim/data/skills.ts` must keep at least 40 free lines of code under the limit of 800.
- The version of the saved game is one higher than the one on `main` today (29); it is checked again just before the merge, since parallel cycles raise it too.
- The pinned the-way is `.the-way` in the worktree. Name of the other parallel cycles: enchanting (`task/zaklinanie`, merges after this one) and hints of program errors (`task/podpowiedzi-bledow-programu`). Their shared behaviour is written by the cycle merged second, not by this one.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required; write it at the report path given.
- Heavy commands go through a queue shared by all cycles of this computer: `tests/quality` checks, `npm run typecheck`, `npm run build`, `npm ci`, and larger batches of test files. Run them in the background as `python .runs/heavy/heavy.py -- <command>`; the script waits for its turn and for 5 GB free and returns the command's exit code. A single test file and the browser do not go through it. Do not interrupt what already runs.
