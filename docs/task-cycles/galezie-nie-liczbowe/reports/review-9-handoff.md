# Handoff: reviewer of Slice 9

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only: change no tracked file, commit nothing.
A skill a method names by name alone is read as a file.
Range to review: 10ee2f0e..5a12b1aa (Slice 9 alone). The plan's *Risk* marks a trust boundary for it: check crafted input there.
The author's report: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-9-report.md`.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-9-report.md`. Your directory for working copies: `.runs/review-9/`.
The first line of your report is `PASS 5a12b1aa` or `FAIL 5a12b1aa`.

## The executor's selection (section of the plan, entries, passages)

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 9 — a program can ask „Napaść możliwa za mniej niż {n} min”

- **Goal:** The condition `attackPossibleWithin` takes a number from 1 to 240 in steps of 1, 40 at first, and stands last in the group „Inne”. It holds when fewer than {n} game minutes are left to the first minute in which the map can draw an attack, and holds until a fight comes; with 1 it means that an attack is possible now. It never holds in a fight or on a map without attacks; of several creatures the shortest quiet counts; after a flight by „Podmuch” half of it. It draws nothing. The count of the quiet is one function for the draw of attacks and for the condition; since `combat-spells.ts` imports `program.ts`, it moves to the new module `src/browser/sim/attack-cooldown.ts`, which `attackCooldownPassed` then asks. The view of the run that the rules read gains the minute, the start of the quiet and the last fight. The failing test to start from: on a map with 180 minutes of quiet the condition with 40 does not hold with 40 minutes left and holds with 39; then each edge above, and the same draws of attacks with and without the condition for one seed. The branch that opens it comes in Slice 10; until then it is open to every character that knows it, on the branch of this task alone. It leaves red the tests that list content by hand, those named in the *Change* of Slices 13 and 17 to 23 and the list of test files that Slice 25 completes; these slices repair them, and in the *Checks* below such a red is no failure of this slice.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/attack-cooldown.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/view/condition-edits.ts` · `tests/sim/attack-possible.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/coding-browser-module.md` · `guidelines/testing.md:197-215` Trust boundaries, the table of the places of the map · `.runs/task-cycles/galezie-nie-liczbowe/task.md:165-170` To do, point 5, what the condition says · `.runs/task-cycles/galezie-nie-liczbowe/task.md:175-175` To do, point 5, in the code · `foundations/decisions.md:6183-6242` D-22 · `foundations/decisions.md:9817-9842` D-376
- **Model:** same — a slip by one minute at the edge is silent, and the count is shared with the draw of attacks
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`, which reads the programs of a saved game
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/attack-possible.test.mjs tests/sim/conditions.test.mjs tests/sim/encounters.test.mjs tests/view/condition-edits.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · `python -B tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8 · Foundation entries, row 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — „Napaść możliwa za mniej niż {n} min” mówi, ile zostało do pierwszej minuty, w której mapa może wylosować napaść, nigdy kiedy napaść przyjdzie. — D-376

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — 12. D-376: the range of the condition and what it says — D-376

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-22: `foundations/decisions.md:6183-6243`
- D-376: `foundations/decisions.md:9974-10004`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:165-170 — To do, point 5, what the condition says

5. „Czujność” (Q7 a) — gałąź otwiera warunek programu, pierwszy taki w grze:
   - Warunek „Napaść możliwa za mniej niż {n} min” bierze liczbę: od 1 do 240 minut co 1, na początku 40. 240 to najdłuższa cisza po walce w danych map (Zbocze), a 40 minut trwa „Obchód”.
   - Co liczy: minuty gry do pierwszej minuty, w której mapa może wylosować napaść. Każda mapa z napaściami daje po starcie i po każdej walce czas ciszy (`cooldownMinutes`), a po ucieczce „Podmuchem” połowę. Warunek jest spełniony, gdy tych minut zostało mniej niż {n}, i zostaje spełniony, aż dojdzie do walki. Przy {n} = 1 znaczy „napaść jest możliwa już teraz”.
   - Czego nie mówi: kiedy napaść przyjdzie. Po ciszy mapa losuje ją co minutę, a warunek losu nie czyta i niczego nie losuje wcześniej, więc ziarno przebiegu daje te same napaści co dziś (D-22).
   - Nigdy nie jest spełniony w walce ani na mapie bez napaści. Gdy mapa ma kilka stworzeń, liczy się najkrótsza cisza.
   - Przykład w Lesie — głębiej (cisza 180 minut): „Napaść możliwa za mniej niż 40 min → Zbierz — Patyk”, a pod nią „Zawsze → Obchód — Patyk”. Postać robi obchody, póki żaden nie może zostać przerwany, a potem zbiera krótko.

#### task.md:175-175 — To do, point 5, in the code

   - W kodzie: nowy rodzaj skutku gałęzi „otwiera warunek”; repertuar (`repertoireOf` w `src/browser/sim/understanding.ts`) filtruje warunki tak jak czynności, a dziś przepuszcza wszystkie odkryte; `newlyRevealed` odsłania warunek razem z drzewem, co dziś robi tylko dla czynności; powód przy regule (`outsideReason` w tym samym pliku) dziś przy odkrytym warunku pyta już tylko o czynność, więc dostaje pytanie o warunek. Warunek czyta minutę przebiegu, początek ciszy i ostatnie starcie, których widok świata dla reguł (`RunView` w `src/browser/sim/program.ts`) dziś nie ma. Licznik ciszy jest ten sam, którego używa losowanie napaści (`attackCooldownPassed` w `src/browser/sim/combat-spells.ts`).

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
- Make no junction and no link to `node_modules`. A working copy under `.runs/` has none of its own and `npm run build` fails there; compile it with the parent worktree's `tsc -p tsconfig.browser.json`.
