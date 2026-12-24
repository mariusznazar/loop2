# Handoff: executor of Slice 21

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: d3cefdf4. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-21-report.md`
Your directory for working copies: `.runs/executor-21/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 21 — the older tests of the pick know the new content

- **Goal:** The tests of this slice hold content by hand and went red with Slices 4 to 16; each gains the new things in its own way, by hand from the task and never read from the data under test, and no assertion is weakened. A test that is green already stays as it is. A red that shows a fault of the code, not of a list, is reported and not hidden. Here: the places, the prices and the reasons of the pick.
- **Change:** `tests/view/rule-picks.test.mjs` · `tests/view/pressure-pick.test.mjs` · `tests/view/gear-editor.test.mjs` · `tests/view/repair-pick.test.mjs` · `tests/view/spells-pick.test.mjs` · `tests/view/suppressed-pick.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/program-editor.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/coding-browser-module.md` · `.runs/task-cycles/galezie-nie-liczbowe/task.md:47-47` To do, point 2, the place · `.runs/task-cycles/galezie-nie-liczbowe/task.md:161-161` To do, point 4, the place · `.runs/task-cycles/galezie-nie-liczbowe/task.md:171-172` To do, point 5, the place and the reasons · `.runs/task-cycles/galezie-nie-liczbowe/task.md:225-225` To do, point 13, the place · `.runs/task-cycles/galezie-nie-liczbowe/task.md:276-277` To do, point 14, the target and the place · `.runs/task-cycles/galezie-nie-liczbowe/task.md:286-287` To do, point 15, the words and the place · `foundations/decisions.md:11533-11566` D-290
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/rule-picks.test.mjs tests/view/pressure-pick.test.mjs tests/view/gear-editor.test.mjs tests/view/repair-pick.test.mjs tests/view/spells-pick.test.mjs tests/view/suppressed-pick.test.mjs tests/view/rule-pick-view.test.mjs tests/view/program-editor.test.mjs` (before each run at least 5 GB of free memory) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 20 · Foundation entries, row 22

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 22 — 22. D-290, the groups; D-306, the notes at targets; D-363, the price of „Rzuć” — D-290

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-290: `foundations/decisions.md:11702-11738`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:47-47 — To do, point 2, the place

   - Miejsce w wyborze czynności: grupa „Ogień”, na końcu, za „Zasil”.

#### task.md:161-161 — To do, point 4, the place

   - Miejsce w wyborze: grupa „Żywność i walka”, zaraz za „Kopnij”. Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszej napaści dowolnego stworzenia.

#### task.md:171-172 — To do, point 5, the place and the reasons

   - Miejsce w wyborze warunków: grupa „Inne”, na końcu, po „Przeciwnik ma poniżej”. Opis: „Spełniony, gdy do chwili, od której stworzenie może napaść, zostało mniej minut, niż podano.” Odkrywa się razem z drzewem „Unik przed ciosem”, czyli przy pierwszej napaści dowolnego stworzenia, a pasek odkrycia nazywa go jak każdy nowy warunek (D-195).
   - Postać bez gałęzi: jeden wzór, ten sam co przy czynności z niekupionej gałęzi. Warunek leży poza repertuarem postaci, więc program pomija całą regułę albo ramkę, która go zawiera, także gdy jest tylko częścią warunku złożonego (D-126, D-127, D-491), a reguła zostaje w programie. Powód przy regule: „gałąź niewykupiona”. W wyborze komórka stoi wyszarzona z „gałąź niewykupiona”, a gdy gra nie ma przebiegu — z „wybierzesz w przejściu postaci, która ją kupiła” (D-289, D-310).

#### task.md:225-225 — To do, point 13, the place

   - Miejsce w wyborze czynności: grupa „Czary”, zaraz za „Odnów”. Kolejność grupy razem z zadaniem 8: „Otul”, „Wyczuj”, „Przywołaj”, „Odnów”, „Wielka odnowa”, a po niej cztery czynności „Zaklnij”. Cena stoi przy nazwie: „Wielka odnowa (30 energii natury)” (D-363). Do Wiedzy wchodzi razem ze swoim drzewem (D-195).

#### task.md:276-277 — To do, point 14, the target and the place

   - Opis czynności: „W walce rzuca w stworzenie zrobioną bronią, która rani dużo mocniej niż cios i przepada.” Pytanie o cel: „Czym rzucić?”. Cena stoi przy celu: „Rzuć — Kamienny nóż (1 kamienny nóż)” (D-363), więc karta w Wiedzy nie ma wiersza „Zużywa”, tylko „Czas: tura”, jak przy każdej czynności, której cenę daje cel (D-416). Uwagi o plecaku pod celem nie ma, jak przy „Uderz” (D-306).
   - Miejsce w wyborze: grupa „Żywność i walka”, zaraz za „Uderz”. Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszej napaści dowolnego stworzenia. Drzewo mają oba archetypy, więc rzuca też rzemieślnik.

#### task.md:286-287 — To do, point 15, the words and the place

   - Słowo stanu czynności w danych: „Przywołuje jedzenie”; „Teraz” pokazuje zdanie reguły, jak przy każdej zwykłej czynności. Opis czynności: „Czar, który sprowadza do plecaka jedzenie ze znanego kafelka w pobliżu.” Pytanie o cel: „Co przywołać?”. Pod celem stoi „leży na tej mapie”, jak przy „Wyczuj” (D-306). Cena stoi przy czynności: „Przywołaj (35 energii natury)”.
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
