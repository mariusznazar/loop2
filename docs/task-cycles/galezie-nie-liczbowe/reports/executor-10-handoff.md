# Handoff: executor of Slice 10

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: 5a12b1aa. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-10-report.md`
Your directory for working copies: `.runs/executor-10/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 10 — „Czujność” opens the condition, and without it the rule is passed over

- **Goal:** The branch `vigilance`, „Czujność”, one rank for 3 points from level 4, at the end of „Unik przed ciosem”, whose thresholds gain 110 and 175, has a new kind of effect, „opens a condition”, with the condition `attackPossibleWithin` of Slice 9. The repertoire leaves out a condition whose branch the character has not bought or whose skill the map suppresses, as it does an action; so the rule or the group that holds it, also as a part of a joined condition, is passed over and stays in the program. The reason of the rule is „gałąź niewykupiona”, on a map that suppresses the skill „wygaszone na tej mapie”. The mark of the condition is always ✗ for such a character. The condition enters the Understanding together with the tree, at the first attack of any creature. The failing test to start from: a program with the condition above „Zawsze” takes the second rule without the branch and the first with it; then the joined condition, the group, both reasons, the mark, the revelation. The pick of the condition in the view comes in Slice 16. It leaves red the tests that list content by hand, those named in the *Change* of Slices 13 and 17 to 23 and the list of test files that Slice 25 completes; these slices repair them, and in the *Checks* below such a red is no failure of this slice.
- **Change:** `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/data/branches-without-number.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/program.ts` · `tests/sim/branch-condition.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `.runs/task-cycles/galezie-nie-liczbowe/task.md:28-32` To do, point 1, the rules of the branches · `.runs/task-cycles/galezie-nie-liczbowe/task.md:35-35` To do, point 1, „Czujność” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:171-175` To do, point 5, discovery, the character without the branch, the code · `.runs/task-cycles/galezie-nie-liczbowe/task.md:186-186` To do, point 6, „Unik przed ciosem” · `foundations/decisions.md:8959-8990` D-119 · `foundations/decisions.md:8992-9033` D-120 · `foundations/decisions.md:8406-8418` D-195 · `foundations/decisions.md:11324-11337` D-300 · `foundations/decisions.md:11788-11835` D-310 · `foundations/decisions.md:9749-9775` D-126
- **Model:** same — it changes who may use a rule at all, across the repertoire, the reasons and the marks
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/branch-condition.test.mjs tests/sim/attack-possible.test.mjs tests/sim/repertoire.test.mjs tests/sim/condition-marks.test.mjs tests/sim/rule-signs.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · `python -B tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9 · Foundation entries, rows 3, 11, 13, 18 and 21

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Gałąź może otwierać warunek programu; u postaci bez tej gałęzi reguła z takim warunkiem zachowuje się i pokazuje jak reguła z czynnością niekupionej gałęzi, a znak przy warunku to ✗. — D-119, D-120, D-195
- Settlements to record, row 7 — Dwa nowe progi w każdym z siedmiu drzew i rząd 4 ich nowych gałęzi, liczby z punktów 1 i 6 *To do*. — D-495, D-496
- Settlements to record, row 8 — Nowe gałęzie siedmiu drzew kosztują po 3 punkty i dają to, co opisuje tabela punktu 1 *To do*. — D-772

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-772 „What do the branches that are no number give in the seven trees, and at what prices?”, as D-498 — D-772
- Foundation entries, row 11 — 11. D-119, D-120, D-195: a condition opened by a branch — D-119
- Foundation entries, row 13 — 13. D-495, two thresholds in seven trees; D-496, tier 4 of seven branches — D-495
- Foundation entries, row 18 — 18. D-143, what the first attack brings; D-121, the summoned thing reveals as a gathered one — D-143
- Foundation entries, row 21 — 21. D-289, D-300, D-310: the condition of a branch not bought; the greyed „Rzuć” and „Przywołaj” — D-289

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-119: `foundations/decisions.md:9106-9140`
- D-120: `foundations/decisions.md:9141-9187`
- D-195: `foundations/decisions.md:8470-8486`
- D-300: `foundations/decisions.md:11489-11505`
- D-310: `foundations/decisions.md:11963-12013`
- D-126: `foundations/decisions.md:9906-9933`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:28-32 — To do, point 1, the rules of the branches

1. Każde z siedmiu drzew dostaje jedną gałąź, która nie jest liczbą, na końcu swojego rzędu w danych (`BRANCHES` w `src/browser/sim/data/skills.ts`): gałęzie drzewa stoją tam według rzędów i trzyma to test (`tests/sim/tiers.test.mjs`), więc w ognisku, walce bronią, Wyczuciu i Odnowie nowa gałąź staje przed gałęzią rzędu 5 albo 6. Definicje siedmiu gałęzi stoją w nowym pliku danych, bo w `skills.ts` nie ma na nie miejsca (punkt 18). Każda ma jeden stopień, cenę 3 i rząd od poziomu 4 (Q8 a):

   | Drzewo | Gałąź | Co daje | Opis na ekranie |
   |---|---|---|---|
   | „Wytwarzanie ogniska” | „Rozbiórka” | czynność „Rozbierz — ognisko” (punkt 2) | „Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki” |

#### task.md:35-35 — To do, point 1, „Czujność”

   | „Unik przed ciosem” | „Czujność” | warunek programu „Napaść możliwa za mniej niż” (punkt 5) | „Program może pytać, czy zbliża się pora napaści” |

#### task.md:171-175 — To do, point 5, discovery, the character without the branch, the code

   - Miejsce w wyborze warunków: grupa „Inne”, na końcu, po „Przeciwnik ma poniżej”. Opis: „Spełniony, gdy do chwili, od której stworzenie może napaść, zostało mniej minut, niż podano.” Odkrywa się razem z drzewem „Unik przed ciosem”, czyli przy pierwszej napaści dowolnego stworzenia, a pasek odkrycia nazywa go jak każdy nowy warunek (D-195).
   - Postać bez gałęzi: jeden wzór, ten sam co przy czynności z niekupionej gałęzi. Warunek leży poza repertuarem postaci, więc program pomija całą regułę albo ramkę, która go zawiera, także gdy jest tylko częścią warunku złożonego (D-126, D-127, D-491), a reguła zostaje w programie. Powód przy regule: „gałąź niewykupiona”. W wyborze komórka stoi wyszarzona z „gałąź niewykupiona”, a gdy gra nie ma przebiegu — z „wybierzesz w przejściu postaci, która ją kupiła” (D-289, D-310).
   - Znak ✓/✗ przy takim warunku u postaci bez gałęzi pokazuje zawsze ✗. Inaczej gracz odczytywałby za darmo to, co gałąź sprzedaje (D-300).
   - Gdy mapa wygasza umiejętność, z której drzewa pochodzi warunek, reguła odmawia jak przy czynności: „wygaszone na tej mapie” (D-120). Dziś żadna mapa nie wygasza „Uniku przed ciosem”.
   - W kodzie: nowy rodzaj skutku gałęzi „otwiera warunek”; repertuar (`repertoireOf` w `src/browser/sim/understanding.ts`) filtruje warunki tak jak czynności, a dziś przepuszcza wszystkie odkryte; `newlyRevealed` odsłania warunek razem z drzewem, co dziś robi tylko dla czynności; powód przy regule (`outsideReason` w tym samym pliku) dziś przy odkrytym warunku pyta już tylko o czynność, więc dostaje pytanie o warunek. Warunek czyta minutę przebiegu, początek ciszy i ostatnie starcie, których widok świata dla reguł (`RunView` w `src/browser/sim/program.ts`) dziś nie ma. Licznik ciszy jest ten sam, którego używa losowanie napaści (`attackCooldownPassed` w `src/browser/sim/combat-spells.ts`).

#### task.md:186-186 — To do, point 6, „Unik przed ciosem”

   | Unik przed ciosem | 4, 15, 35, 65, **110, 175** | 6 / 9 | 67 % | 35 |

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
