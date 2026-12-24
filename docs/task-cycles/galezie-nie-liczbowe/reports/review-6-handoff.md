# Handoff: reviewer of Slice 6

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only: change no tracked file, commit nothing.
A skill a method names by name alone is read as a file.
Range to review: e837992c..94e13f37 (Slice 6 alone). The plan's *Risk* marks a trust boundary for it: check crafted input there.
The author's report: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-6-report.md`.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-6-report.md`. Your directory for working copies: `.runs/review-6/`.
The first line of your report is `PASS 94e13f37` or `FAIL 94e13f37`.

## The executor's selection (section of the plan, entries, passages)

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 6 — „Przywołaj — {jedzenie}” brings one piece of food from a known tile nearby

- **Goal:** Kinds: the action `summon` with a resource as its target, marked as food by the mark of Slice 3, the branch `summoning`, „Przywołanie”, one rank for 3 points from level 4, at the end of tier 4 of „Rzucanie czaru Wyczucie”, whose thresholds gain 500 and 710. Values: 5 game minutes, 35 nature energy taken at the end, one piece from the nearest revealed tile that holds the thing within the reach of „Wyczuj” (2 steps and one more for each rank of „Dalsze wyczucie”), the character's tile included, of equally near ones the earlier on the list of tiles; it always succeeds and the stock of the tile falls and comes back as after gathering. Reasons in order „nie znasz miejsca, gdzie leży {rzecz}”, „{rzecz} leży za daleko”, „plecak pełny”, „brak energii natury: {ma} z {trzeba}”. The refusal and the effect stand in `branch-actions.ts`, which takes the reach as an argument; the tiles change in `run.ts`, where „Wyczuj” changes them. What it brings reveals what the same thing gathered reveals. The failing test to start from: a berry of a revealed tile 2 steps away is in the backpack after 5 minutes and the tile holds one less; then each refusal, two tiles equally near, the longer reach, a miss that never comes, no practice of gathering, a stick refused as a target by the check of a program, the revelations, an attack that interrupts it. Until Slice 13 the action borrows an icon that the data already name, since an icon file no action uses breaks the credits. It leaves red the tests that list content by hand, those named in the *Change* of Slices 13 and 17 to 23 and the list of test files that Slice 25 completes; these slices repair them, and in the *Checks* below such a red is no failure of this slice.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/branches-without-number.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/run.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/branch-actions.ts` · `tests/sim/summon.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/testing.md:197-215` Trust boundaries, the table of the places of the map · `.runs/task-cycles/galezie-nie-liczbowe/task.md:28-32` To do, point 1, the rules of the branches · `.runs/task-cycles/galezie-nie-liczbowe/task.md:37-37` To do, point 1, „Przywołanie” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:187-187` To do, point 6, „Rzucanie czaru Wyczucie” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:280-287` To do, point 15 · Foundation entries, row 6 · `src/browser/sim/spells.ts` · `foundations/decisions.md:9568-9604` D-25
- **Model:** same — it crosses ten files of closed lists and exact rules of refusal, and a failed slice costs a second dispatch
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`, which reads the programs of a saved game
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/summon.test.mjs tests/sim/sense-renew.test.mjs tests/sim/gather.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · `python -B tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Foundation entries, rows 6, 13, 18, 20 and 25

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — Dwa nowe progi w każdym z siedmiu drzew i rząd 4 ich nowych gałęzi, liczby z punktów 1 i 6 *To do*. — D-495, D-496
- Settlements to record, row 12 — „Przywołaj — {jedzenie}” sprowadza do plecaka jedzenie ze znanego kafelka w pobliżu za energię natury; patyków ani kamieni nie. Przyjęte: wybór człowieka. — D-775
- Settlements to record, row 15 — „Przywołaj” kosztuje 35 energii natury, trwa 5 minut, bierze jedną sztukę z zasięgu „Wyczuj” i zawsze trafia; cena stoi wyraźnie powyżej energii, którą oddaje jedna jagoda, także z całym „Pożywnym posiłkiem”. — D-775
- Settlements to record, row 17 — „Rozbierz — ognisko” rozwija „Wytwarzanie ogniska”, „Kopnij w łapę” „Kopanie”, „Rzuć” „Walkę bronią jednoręczną”, „Wielka odnowa” „Rzucanie czaru Odnowa”, a „Przywołaj” „Rzucanie czaru Wyczucie”, nie „Zbieranie małych przedmiotów”. — D-479, D-150

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — 6. D-775 „What does „Przywołaj” bring, from where and at what price?”, with its practice — D-775
- Foundation entries, row 13 — 13. D-495, two thresholds in seven trees; D-496, tier 4 of seven branches — D-495
- Foundation entries, row 18 — 18. D-143, what the first attack brings; D-121, the summoned thing reveals as a gathered one — D-143
- Foundation entries, row 20 — 20. D-25: the pointer to D-775 — D-25
- Foundation entries, row 25 — 25. D-380: the reason of the place before „plecak pełny” — D-380

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-25: `foundations/decisions.md:9723-9762`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:28-32 — To do, point 1, the rules of the branches

1. Każde z siedmiu drzew dostaje jedną gałąź, która nie jest liczbą, na końcu swojego rzędu w danych (`BRANCHES` w `src/browser/sim/data/skills.ts`): gałęzie drzewa stoją tam według rzędów i trzyma to test (`tests/sim/tiers.test.mjs`), więc w ognisku, walce bronią, Wyczuciu i Odnowie nowa gałąź staje przed gałęzią rzędu 5 albo 6. Definicje siedmiu gałęzi stoją w nowym pliku danych, bo w `skills.ts` nie ma na nie miejsca (punkt 18). Każda ma jeden stopień, cenę 3 i rząd od poziomu 4 (Q8 a):

   | Drzewo | Gałąź | Co daje | Opis na ekranie |
   |---|---|---|---|
   | „Wytwarzanie ogniska” | „Rozbiórka” | czynność „Rozbierz — ognisko” (punkt 2) | „Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki” |

#### task.md:37-37 — To do, point 1, „Przywołanie”

   | „Rzucanie czaru Wyczucie” | „Przywołanie” | czynność „Przywołaj — {jedzenie}” (punkt 15) | „Jedzenie ze znanego kafelka w pobliżu przylatuje do plecaka” |

#### task.md:187-187 — To do, point 6, „Rzucanie czaru Wyczucie”

   | Rzucanie czaru Wyczucie | 10, 30, 70, 130, 220, 340, **500, 710** | 8 / 12 | 67 % | 70 |

#### task.md:280-287 — To do, point 15

15. „Przywołaj — {jedzenie}” (Q3 a) — zwykła czynność postaci, czar z celem:
   - Cele: rzeczy, które leżą na mapie i są jedzeniem — dziś jagoda i grzyb. Patyka, kamienia ani ziół przywołać się nie da i wybór celu ich nie pokazuje: lista celów to surowce, które są jedzeniem, a nie wszystkie znane surowce jak przy „Wyczuj”. Gdy gracz nie zna jeszcze żadnego jedzenia z mapy, komórka czynności stoi wyszarzona z „nie znasz jeszcze celu” (D-289), także gdy zna patyk.
   - Zabiera **jedną sztukę** z najbliższego odkrytego kafelka, na którym leży, **w zasięgu „Wyczuj”**: 2 kroki od postaci i o krok więcej za każdy stopień „Dalszego wyczucia”. Kafelek postaci też się liczy, a z równie bliskich ten, który stoi wcześniej na liście kafelków mapy (jak w D-25). Sztuka trafia do plecaka. Czar zawsze trafia, inaczej niż „Zbierz”, a zapas kafelka maleje i odnawia się jak po zebraniu.
   - Trwa **5 minut gry** i kosztuje **35 energii natury** (Q14 b), pobrane na końcu; napaść przerywa go bez skutku i bez kosztu. „Tańsze wyczucie” jej nie obniża. Ogniska nie wymaga.
   - Powody odmowy, w tej kolejności: „nie znasz miejsca, gdzie leży {rzecz}” (jest dziś), „{rzecz} leży za daleko” (nowy), „plecak pełny” (jest dziś), „brak energii natury: {ma} z {trzeba}” (jest dziś).
   - Rozwija „Rzucanie czaru Wyczucie”, a „Zbierania małych przedmiotów” nie. Przywołana rzecz odsłania w Wiedzy to samo co zebrana (D-121).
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
