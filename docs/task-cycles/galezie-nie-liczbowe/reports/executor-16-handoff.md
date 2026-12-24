# Handoff: executor of Slice 16

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: 952e6d17. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-16-report.md`
Your directory for working copies: `.runs/executor-16/`.

Your *Goal* holds a walk: run the product as `.the-way/task-cycle/change/walkthrough.md` gives, one headless browser, at least 6 GB free, closed at the end.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 16 — the pick of a rule offers the new actions and the condition with their reasons

- **Goal:** In the pick „Rozbierz — ognisko” ends „Ogień”, „Rzuć” stands after „Uderz” and „Kopnij w łapę” after „Kopnij” in „Żywność i walka”, „Przywołaj” after „Wyczuj” and „Wielka odnowa” after „Odnów” in „Czary”, the condition last in „Inne”; the order comes from the data. „Przywołaj” names a resource and offers only those that are food, with „leży na tej mapie” under a target; its price stands at the action. „Rzuć” asks „Czym rzucić?”, its price stands at the target, no note on the backpack. Both stand greyed with „nie znasz jeszcze celu” where no target is known, „Przywołaj” also when a stick is known, „Rzuć” also when only the stick is known as a weapon. The condition of a branch not bought stands greyed with „gałąź niewykupiona”, with no map run „wybierzesz w przejściu postaci, która ją kupiła”. The failing test to start from is the new `tests/view/branch-picks.test.mjs`, one case for each sentence above. The walk, in both layouts, is this slice's for all seven branches: the picks with icons, prices and reasons, a rule with each new action and the condition in its row with ✓ and ✗, the screen Postać with the seven branches with a price and no „teraz → po kupnie”, the screen Wiedza with their description, price and „od poziomu 4”, the cards of the five actions and their icons, the credits. The older tests of the pick go red and are repaired by Slices 21 and 22.
- **Change:** `src/browser/view/rule-picks.ts` · `src/browser/view/rule-sentence.ts` · `src/browser/view/program-editor.ts` · `tests/view/branch-picks.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/styleguide-browser-view.md:1-104` When to read to Every background with its text · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `guidelines/styleguide-browser-view.md:951-1026` Two layouts and one threshold between them · `guidelines/styleguide-browser-view.md:1113-1145` A change is checked in both layouts · `guidelines/styleguide-browser-view.md:1571-1597` Program editor and the editing of a rule · `guidelines/styleguide-browser-view.md:1727-1761` The screen Postać · `guidelines/styleguide-browser-view.md:1824-1845` The screen Wiedza · `.runs/task-cycles/galezie-nie-liczbowe/task.md:47-48` To do, point 2, the place in the pick and Wiedza · `.runs/task-cycles/galezie-nie-liczbowe/task.md:171-173` To do, point 5, the place in the pick, the character without the branch and the mark · `.runs/task-cycles/galezie-nie-liczbowe/task.md:190-190` To do, point 7 · `.runs/task-cycles/galezie-nie-liczbowe/task.md:225-225` To do, point 13, the place and the price · `.runs/task-cycles/galezie-nie-liczbowe/task.md:245-245` To do, point 14, the greyed cell · `.runs/task-cycles/galezie-nie-liczbowe/task.md:276-277` To do, point 14, the target, the price and the place · `.runs/task-cycles/galezie-nie-liczbowe/task.md:281-281` To do, point 15, the targets · `.runs/task-cycles/galezie-nie-liczbowe/task.md:286-287` To do, point 15, the words and the place · `src/browser/sim/action-targets.ts` · `src/browser/view/item-target-pick.ts` · `foundations/decisions.md:11463-11531` D-289 · `foundations/decisions.md:11641-11658` D-306 · `foundations/decisions.md:11854-11873` D-363
- **Model:** same — many reasons with an order of their own, and the walk of the whole task
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/branch-picks.test.mjs tests/view/condition-edits.test.mjs tests/view/rule-signs.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · the walk named in *Goal* (headless, one browser, at least 6 GB of free memory, closed at the end) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15 · Foundation entries, rows 21 and 22

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 21 — 21. D-289, D-300, D-310: the condition of a branch not bought; the greyed „Rzuć” and „Przywołaj” — D-289
- Foundation entries, row 22 — 22. D-290, the groups; D-306, the notes at targets; D-363, the price of „Rzuć” — D-290

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-289: `foundations/decisions.md:11630-11701`
- D-306: `foundations/decisions.md:11812-11832`
- D-363: `foundations/decisions.md:12031-12053`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:47-48 — To do, point 2, the place in the pick and Wiedza

   - Miejsce w wyborze czynności: grupa „Ogień”, na końcu, za „Zasil”.
   - Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszym zebranym patyku (D-195), jak „Obchód” ze „Zbieraniem małych przedmiotów”.

#### task.md:171-173 — To do, point 5, the place in the pick, the character without the branch and the mark

   - Miejsce w wyborze warunków: grupa „Inne”, na końcu, po „Przeciwnik ma poniżej”. Opis: „Spełniony, gdy do chwili, od której stworzenie może napaść, zostało mniej minut, niż podano.” Odkrywa się razem z drzewem „Unik przed ciosem”, czyli przy pierwszej napaści dowolnego stworzenia, a pasek odkrycia nazywa go jak każdy nowy warunek (D-195).
   - Postać bez gałęzi: jeden wzór, ten sam co przy czynności z niekupionej gałęzi. Warunek leży poza repertuarem postaci, więc program pomija całą regułę albo ramkę, która go zawiera, także gdy jest tylko częścią warunku złożonego (D-126, D-127, D-491), a reguła zostaje w programie. Powód przy regule: „gałąź niewykupiona”. W wyborze komórka stoi wyszarzona z „gałąź niewykupiona”, a gdy gra nie ma przebiegu — z „wybierzesz w przejściu postaci, która ją kupiła” (D-289, D-310).
   - Znak ✓/✗ przy takim warunku u postaci bez gałęzi pokazuje zawsze ✗. Inaczej gracz odczytywałby za darmo to, co gałąź sprzedaje (D-300).

#### task.md:190-190 — To do, point 7

7. Ekrany. Ekran Postać pokazuje nową gałąź z ceną, bez „teraz → po kupnie” (D-199), a Wiedza z opisem, ceną i „od poziomu 4”, bez kafelków stopni (D-416), jak dziś „Obchód”. Obie decyzje mówią to już ogólnie, o gałęzi, której dane nie dają liczby (zrobiło to zadanie 5), więc cykl ich nie zmienia, a gałęzie tego zadania pokazują się tak same. Na mapie, która wygasza umiejętność, jej nowa gałąź nie działa (D-120); dziś dotyczy to „Rzucania czaru Wyczucie” i „Rzucania czaru Odnowa” w Martwej strefie, więc „Przywołaj” i „Wielka odnowa” tam nie działają, a „Rzuć” działa.

#### task.md:225-225 — To do, point 13, the place and the price

   - Miejsce w wyborze czynności: grupa „Czary”, zaraz za „Odnów”. Kolejność grupy razem z zadaniem 8: „Otul”, „Wyczuj”, „Przywołaj”, „Odnów”, „Wielka odnowa”, a po niej cztery czynności „Zaklnij”. Cena stoi przy nazwie: „Wielka odnowa (30 energii natury)” (D-363). Do Wiedzy wchodzi razem ze swoim drzewem (D-195).

#### task.md:245-245 — To do, point 14, the greyed cell

   - Powody odmowy jak przy „Uderz”: „w ręku: {rzecz}” i „brakuje 1 × {rzecz}”, a poza walką „tylko w walce”. Bez broni do rzucenia program bierze następną regułę. Gdy gracz nie zna jeszcze żadnej broni do rzucenia, komórka czynności w wyborze stoi wyszarzona z „nie znasz jeszcze celu” (D-289); sam patyk się tu nie liczy.

#### task.md:276-277 — To do, point 14, the target, the price and the place

   - Opis czynności: „W walce rzuca w stworzenie zrobioną bronią, która rani dużo mocniej niż cios i przepada.” Pytanie o cel: „Czym rzucić?”. Cena stoi przy celu: „Rzuć — Kamienny nóż (1 kamienny nóż)” (D-363), więc karta w Wiedzy nie ma wiersza „Zużywa”, tylko „Czas: tura”, jak przy każdej czynności, której cenę daje cel (D-416). Uwagi o plecaku pod celem nie ma, jak przy „Uderz” (D-306).
   - Miejsce w wyborze: grupa „Żywność i walka”, zaraz za „Uderz”. Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszej napaści dowolnego stworzenia. Drzewo mają oba archetypy, więc rzuca też rzemieślnik.

#### task.md:281-281 — To do, point 15, the targets

   - Cele: rzeczy, które leżą na mapie i są jedzeniem — dziś jagoda i grzyb. Patyka, kamienia ani ziół przywołać się nie da i wybór celu ich nie pokazuje: lista celów to surowce, które są jedzeniem, a nie wszystkie znane surowce jak przy „Wyczuj”. Gdy gracz nie zna jeszcze żadnego jedzenia z mapy, komórka czynności stoi wyszarzona z „nie znasz jeszcze celu” (D-289), także gdy zna patyk.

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

## From the review of Slice 6
The pick of a rule or of a run does not yet offer a resource for „Przywołaj”; your slice holds the picks. Verify in the walk that „Przywołaj” offers the pick of the thing, and say so in the report.
