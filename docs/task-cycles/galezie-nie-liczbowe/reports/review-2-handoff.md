# Handoff: reviewer of Slice 2

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only: change no tracked file, commit nothing.
A skill a method names by name alone is read as a file.
Range to review: 34f7dc85..faa9efc4 (Slice 2 alone). The plan's *Risk* marks a trust boundary for it: check crafted input there.
The author's report: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-2-report.md`.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-2-report.md`. Your directory for working copies: `.runs/review-2/`.
The first line of your report is `PASS faa9efc4` or `FAIL faa9efc4`.

## The executor's selection (section of the plan, entries, passages)

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 2 — the version of the saved game is 30, and the full document of version 29 is kept

- **Goal:** `SAVED_GAME_VERSION` rises from 29, the number on `main`, to 30 before any shape changes; the later slices change the shape under that one number, and the orchestrator compares it with `main` again just before the merge. The failing test to start from: a document of version 29 is carried with nothing lost that the older ones do not explain. The full document of version 29, taken from `tests/sim/saved-game-fixture.mjs` as it stands and written out whole, not built from it, joins `tests/sim/carried-documents.mjs`. In it stands a mage with bought ranks in the seven trees of this task and with practice beyond the first new threshold of one of them, 900 of „Wytwarzanie ogniska”; where the fixture has no such mage, the ranks and the practice are written into the copy, within what version 29 allows, and the head comment says so. The literals 29 of the tests follow. No row „old name → new name” is added, since the task removes and renames nothing.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-documents.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-saved-game.md:1-28` When to read and Files of this kind · `guidelines/coding-saved-game.md:55-205` Niezmienione argumenty to Wersja podnoszona razem z kształtem · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/testing.md:199-199` Trust boundaries, src/browser/sim/saved-game.ts · `.runs/task-cycles/galezie-nie-liczbowe/task.md:191-192` To do, point 8, the version and the bought trees · `.runs/task-cycles/galezie-nie-liczbowe/task.md:197-198` To do, point 8, former names and the documents of the test · `foundations/invariants.md:1067-1075` save-version · `foundations/invariants.md:1417-1425` saved-game-reader · `tests/sim/carried-documents.mjs:1-11` the head comment · `tests/sim/carried-documents.mjs:6229-6240` the head of the newest document
- **Model:** same — it changes the trust boundary of the saved game and writes a long document by hand
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/carried-versions.test.mjs tests/sim/saved-game.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs tests/sim/carried-save.test.mjs` (before each run at least 5 GB of free memory) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- save-version: `foundations/invariants.md:1067-1076`
- saved-game-reader: `foundations/invariants.md:1417-1426`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:191-192 — To do, point 8, the version and the bought trees

8. Zapis gry. Przebieg dostaje pole z minutami ciepłego posiłku, a Zrozumienie, programy i zapis ostatniego starcia nowe rodzaje czynności i warunku. Kształt zapisu się zmienia, więc wersja zapisu idzie w górę o jeden od tej, którą zastanie cykl (`SAVED_GAME_VERSION` w `src/browser/sim/saved-game.ts`, na `main` równe 29; podnoszą ją też cykle idące obok, zob. *Questions carried to cycle*). Zapis starszej wersji, od wersji 24 wzwyż, nie jest odrzucany: przenosi go czytnik (D-206). Cykl trzyma się reguły „Co robi autor zmiany kształtu zapisu” (`guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”). Dla tego zadania wynika z niej:
   - **Nowe progi i kupione drzewa.** Żadne drzewo nie wraca przez to zadanie puste: dwa nowe progi stoją za dzisiejszymi, a dzisiejsze progi, rzędy i ceny się nie zmieniają, więc każdy kupiony stopień dalej da się mieć. Tak samo jest, gdy cykl poprawi nowe progi po pomiarze (punkt 9). Wprawa rośnie w grze także za ostatnim progiem, więc postać, która przekroczyła już nowy próg, ma jego punkt od razu, np. przy 900 wprawy w „Wytwarzaniu ogniska”.

#### task.md:197-198 — To do, point 8, former names and the documents of the test

   - **Wiersza ze starą nazwą nie ma**, bo zadanie niczego z danych gry nie usuwa ani nie przemianowuje. Dawne programy przechodzą bez zmian i bez powodu „nie działa w tej wersji: …”. Komunikat po zmianie wersji nie dostaje własnego zdania.
   - **Zapisy w teście.** Pełny zapis bieżącej wersji dostaje przebieg z minutami ciepłego posiłku, walkę z „Kopnij w łapę” i „Rzuć”, siedem kupionych nowych gałęzi oraz program ze wszystkimi pięcioma czynnościami i warunkiem. Zapis wersji, która przestaje być bieżąca, zostaje w teście w całości; ma w nim być mag z kupionymi stopniami w siedmiu drzewach i z wprawą za pierwszym nowym progiem jednego z nich. Test przeniesienia sprawdza, że stopnie zostały, punkt doszedł, a pięć czynności i warunek weszły do Zrozumienia, i drugi przypadek: bez znanego drzewa jego czynności ani warunku nie ma. Oczekiwania zapisów wcześniejszych wersji, które znają te drzewa, zmieniają się tak samo.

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
