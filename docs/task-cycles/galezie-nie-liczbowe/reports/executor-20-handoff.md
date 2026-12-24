# Handoff: executor of Slice 20

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: e4f74594. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-20-report.md`
Your directory for working copies: `.runs/executor-20/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 20 — the tests of discovery and the repertoire know the new content

- **Goal:** The tests of this slice hold content by hand and went red with Slices 4 to 16; each gains the new things in its own way, by hand from the task and never read from the data under test, and no assertion is weakened. A test that is green already stays as it is. A red that shows a fault of the code, not of a list, is reported and not hidden. Here: „Rozbierz — ognisko” enters with „Wytwarzanie ogniska” at the first gathered stick, „Przywołaj” and „Wielka odnowa” with the trees of „Wyczuj” and „Odnów”; an Understanding that holds a tree gets what its branch opens when it is carried, one without the tree does not. Added after Slice 4: `tests/sim/flint.test.mjs` also lists what is revealed and went red with Slice 4.
- **Change:** `tests/sim/discovery.test.mjs` · `tests/sim/tree-entry.test.mjs` · `tests/sim/completed-understanding.test.mjs` · `tests/sim/carried-combat-set.test.mjs` · `tests/sim/repertoire.test.mjs` · `tests/sim/flint.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `.runs/task-cycles/galezie-nie-liczbowe/task.md:48-48` To do, point 2, Wiedza · `.runs/task-cycles/galezie-nie-liczbowe/task.md:193-193` To do, point 8, the new actions and the condition · `.runs/task-cycles/galezie-nie-liczbowe/task.md:225-225` To do, point 13, Wiedza · `.runs/task-cycles/galezie-nie-liczbowe/task.md:287-287` To do, point 15, Wiedza · `foundations/decisions.md:9035-9150` D-121 · `foundations/decisions.md:8406-8418` D-195
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/discovery.test.mjs tests/sim/tree-entry.test.mjs tests/sim/completed-understanding.test.mjs tests/sim/carried-combat-set.test.mjs tests/sim/repertoire.test.mjs` (before each run at least 5 GB of free memory) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 19 · Foundation entries, rows 11 and 18

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Gałąź może otwierać warunek programu; u postaci bez tej gałęzi reguła z takim warunkiem zachowuje się i pokazuje jak reguła z czynnością niekupionej gałęzi, a znak przy warunku to ✗. — D-119, D-120, D-195

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 11 — 11. D-119, D-120, D-195: a condition opened by a branch — D-119
- Foundation entries, row 18 — 18. D-143, what the first attack brings; D-121, the summoned thing reveals as a gathered one — D-143

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-121: `foundations/decisions.md:9188-9306`
- D-195: `foundations/decisions.md:8470-8486`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:48-48 — To do, point 2, Wiedza

   - Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszym zebranym patyku (D-195), jak „Obchód” ze „Zbieraniem małych przedmiotów”.

#### task.md:193-193 — To do, point 8, the new actions and the condition

   - **Nowe czynności i warunek.** Zrozumienie, które zna jedno z siedmiu drzew, dostaje przy przeniesieniu to, co otwiera jego nowa gałąź: „Rozbierz”, „Kopnij w łapę”, „Rzuć”, „Przywołaj”, „Wielka odnowa” albo warunek „Napaść możliwa za mniej niż {n} min” (D-206; `revealedByHeld` w `src/browser/sim/completed-understanding.ts` czyta z danych i czynności, i warunki, które odsłania drzewo, więc cykl daje nowym rzeczom takie `revealedBy` i niczego w czytniku nie dopisuje). Dane wiążą je z samym odkryciem drzewa, więc to nie domysł. Stają na końcu swoich list (D-531). Ekran Wiedza pokazuje nowe czynności jako nowe; warunek staje tylko w wyborze warunków, bo Wiedza warunków nie ma. Gałęzi nikt nie dostaje kupionej. Drzewo, które czytnik dopisuje przy tym samym przeniesieniu, liczy się jak znane: „Walkę bronią jednoręczną”, „Kopanie” i „Unik przed ciosem” dostaje tak każdy, kto zna jakiekolwiek stworzenie (D-143). Kto drzewa nie zna i przy przeniesieniu go nie dostaje, nie dostaje niczego i odkryje je razem z drzewem. Bez podniesienia wersji zapis ze znanym już drzewem nie dostałby ich nigdy, bo w grze wchodzą tylko w chwili odkrycia drzewa (`newlyRevealed` w `src/browser/sim/understanding.ts`).

#### task.md:225-225 — To do, point 13, Wiedza

   - Miejsce w wyborze czynności: grupa „Czary”, zaraz za „Odnów”. Kolejność grupy razem z zadaniem 8: „Otul”, „Wyczuj”, „Przywołaj”, „Odnów”, „Wielka odnowa”, a po niej cztery czynności „Zaklnij”. Cena stoi przy nazwie: „Wielka odnowa (30 energii natury)” (D-363). Do Wiedzy wchodzi razem ze swoim drzewem (D-195).

#### task.md:287-287 — To do, point 15, Wiedza

   - Miejsce w wyborze: grupa „Czary”, zaraz za „Wyczuj”. Do Wiedzy wchodzi razem ze swoim drzewem.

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
