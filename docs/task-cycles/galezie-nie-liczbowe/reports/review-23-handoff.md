# Handoff: reviewer of Slice 23

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only: change no tracked file, commit nothing.
A skill a method names by name alone is read as a file.
Range to review: 8c2a7671..dd54e34a (Slice 23 alone). The plan's *Risk* marks a trust boundary for it: check crafted input there.
The author's report: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-23-report.md`.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-23-report.md`. Your directory for working copies: `.runs/review-23/`.
The first line of your report is `PASS dd54e34a` or `FAIL dd54e34a`.

## The executor's selection (section of the plan, entries, passages)

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 23 — a full saved game holds everything new, and older ones get the new entries of the trees they know

- **Goal:** The full document of the current version gains a map run with minutes of the warm meal, a last fight with „Kopnij w łapę” and „Rzuć”, the seven new branches bought and a program with all five actions and the condition. The carried document of version 29, kept by Slice 2, keeps its bought ranks, has the point of the new threshold its practice has passed, and gets the five actions and the condition at the end of their lists, unseen; a second case without a known tree gets neither its action nor its condition. The expectations of the documents of versions 24 to 28 that know the trees change the same way. No line of the reader changes: what a tree reveals comes from the data; a red that asks for such a line is reported. The failing tests to start from are those of `tests/sim/carried-versions.test.mjs`, red since Slice 4. Added after Slice 4: `tests/sim/saved-game-made-here.test.mjs` builds documents by hand and went red with Slice 4.
- **Change:** `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-save.test.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-made-here.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/coding-saved-game.md:118-205` Wersja podnoszona razem z kształtem · `guidelines/testing.md:197-215` Trust boundaries, the table of the places of the map · `.runs/task-cycles/galezie-nie-liczbowe/task.md:191-198` To do, point 8 · `src/browser/sim/completed-understanding.ts` · `tests/sim/saved-game.test.mjs:1-260` the head and the first cases · `foundations/decisions.md:5282-5297` D-531 · `foundations/invariants.md:1067-1075` save-version · `foundations/invariants.md:1417-1425` saved-game-reader
- **Model:** same — a hand-written document of the trust boundary, with silent loss of a player's things as the cost of a slip
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` and `src/browser/sim/completed-understanding.ts`, their tests alone
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/carried-versions.test.mjs tests/sim/carried-save.test.mjs tests/sim/carried-fields.test.mjs tests/sim/saved-game.test.mjs tests/sim/saved-game-meal.test.mjs tests/sim/carried-programs.test.mjs tests/sim/carried-trees.test.mjs tests/sim/carried-outings.test.mjs` (before each run at least 5 GB of free memory) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 22

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-531: `foundations/decisions.md:5282-5298`
- save-version: `foundations/invariants.md:1067-1076`
- saved-game-reader: `foundations/invariants.md:1417-1426`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:191-198 — To do, point 8

8. Zapis gry. Przebieg dostaje pole z minutami ciepłego posiłku, a Zrozumienie, programy i zapis ostatniego starcia nowe rodzaje czynności i warunku. Kształt zapisu się zmienia, więc wersja zapisu idzie w górę o jeden od tej, którą zastanie cykl (`SAVED_GAME_VERSION` w `src/browser/sim/saved-game.ts`, na `main` równe 29; podnoszą ją też cykle idące obok, zob. *Questions carried to cycle*). Zapis starszej wersji, od wersji 24 wzwyż, nie jest odrzucany: przenosi go czytnik (D-206). Cykl trzyma się reguły „Co robi autor zmiany kształtu zapisu” (`guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”). Dla tego zadania wynika z niej:
   - **Nowe progi i kupione drzewa.** Żadne drzewo nie wraca przez to zadanie puste: dwa nowe progi stoją za dzisiejszymi, a dzisiejsze progi, rzędy i ceny się nie zmieniają, więc każdy kupiony stopień dalej da się mieć. Tak samo jest, gdy cykl poprawi nowe progi po pomiarze (punkt 9). Wprawa rośnie w grze także za ostatnim progiem, więc postać, która przekroczyła już nowy próg, ma jego punkt od razu, np. przy 900 wprawy w „Wytwarzaniu ogniska”.
   - **Nowe czynności i warunek.** Zrozumienie, które zna jedno z siedmiu drzew, dostaje przy przeniesieniu to, co otwiera jego nowa gałąź: „Rozbierz”, „Kopnij w łapę”, „Rzuć”, „Przywołaj”, „Wielka odnowa” albo warunek „Napaść możliwa za mniej niż {n} min” (D-206; `revealedByHeld` w `src/browser/sim/completed-understanding.ts` czyta z danych i czynności, i warunki, które odsłania drzewo, więc cykl daje nowym rzeczom takie `revealedBy` i niczego w czytniku nie dopisuje). Dane wiążą je z samym odkryciem drzewa, więc to nie domysł. Stają na końcu swoich list (D-531). Ekran Wiedza pokazuje nowe czynności jako nowe; warunek staje tylko w wyborze warunków, bo Wiedza warunków nie ma. Gałęzi nikt nie dostaje kupionej. Drzewo, które czytnik dopisuje przy tym samym przeniesieniu, liczy się jak znane: „Walkę bronią jednoręczną”, „Kopanie” i „Unik przed ciosem” dostaje tak każdy, kto zna jakiekolwiek stworzenie (D-143). Kto drzewa nie zna i przy przeniesieniu go nie dostaje, nie dostaje niczego i odkryje je razem z drzewem. Bez podniesienia wersji zapis ze znanym już drzewem nie dostałby ich nigdy, bo w grze wchodzą tylko w chwili odkrycia drzewa (`newlyRevealed` w `src/browser/sim/understanding.ts`).
   - **Minuty ciepłego posiłku** cykl wymienia jako pomijane, na liście pól przebiegu w `tests/sim/carried-fields.test.mjs`, która idzie pole po polu i ma tam już minuty Otuliny. Należą do przebiegu, a przy zmianie wersji każda wyprawa się kończy i każda pętla staje (D-546), więc nie ma postaci, która miałaby je dostać. Przy zwykłym wczytaniu gry tej samej wersji wracają w całości, jak minuty Otuliny.
   - **Rzeczy po „Wielkiej odnowie”** nie potrzebują niczego: czar zmienia tylko zużycie egzemplarza, które zapis już niesie, więc naprawiona broń i tarcza przechodzą ze swoim zużyciem. „Rzuć” i „Przywołaj” też nie dodają żadnego pola: zmieniają wyposażenie, plecak, zapas kafelka i energię natury. Osłabienie z kopa w łapę do zapisu nie wchodzi, bo żyje tylko w czasie liczenia walki.
   - **Walka z „Kopnij w łapę” albo „Rzuć”** w zapisie ostatniego starcia i minuty nowych zwykłych czynności w rekordzie wyprawy należą do przebiegu, więc przy zmianie wersji znikają razem z nim.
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
- `npm run build` and `npm run typecheck` run directly (outside the queue), only with at least 5 GB free. `tests/quality` checks, `npm ci`, stryker and larger batches of test files go through the queue shared by all cycles: `python .runs/heavy/heavy.py -- <command>`, in the background. A command that has waited long at its start runs an old version of the queue: stop it and start it again; do not interrupt one that already runs. A single test file and the browser never go through the queue.
- Every path you edit lies under this worktree: the main checkout `src` and `.../tests` are not yours.
- Make no junction and no link to `node_modules`. A working copy under `.runs/` has none of its own and `npm run build` fails there; compile it with the parent worktree's `tsc -p tsconfig.browser.json`.
