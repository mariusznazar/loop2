# Handoff: reviewer of Slice 4

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only: change no tracked file, commit nothing.
A skill a method names by name alone is read as a file.
Range to review: f6ce5125..f889894b (Slice 4 alone). The plan's *Risk* marks a trust boundary for it: check crafted input there.
The author's report: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-4-report.md`.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-4-report.md`. Your directory for working copies: `.runs/review-4/`.
The first line of your report is `PASS f889894b` or `FAIL f889894b`.

## The executor's selection (section of the plan, entries, passages)

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 4 — „Rozbierz — ognisko” takes an unlit campfire away and gives 3 sticks back

- **Goal:** Kinds: the action `dismantleCampfire`, the branch `dismantling`, „Rozbiórka”, one rank for 3 points from level 4, at the end of tier 4 of „Wytwarzanie ogniska”. The branch stands in the new data file `src/browser/sim/data/branches-without-number.ts`, which the next slices fill and which is built as `src/browser/sim/data/branches-of-making.ts`, the file Slice 1 made, and `BRANCHES` takes it with one line. The thresholds of its tree gain 900 and 1200, its *grown by* gains the action. The refusal and the effect stand in the new module `src/browser/sim/branch-actions.ts`, made as `src/browser/sim/mending.ts` is, never importing `program.ts`; `program.ts` and `landUse` only call it. Values: 10 game minutes, nothing used up, 3 sticks back, which stand in the action's row; the surplus over the free places is lost with no entry of its own; reasons in order „tu nie stoi ognisko”, „ognisko jeszcze płonie”, „plecak pełny”. It is revealed with its tree. The failing test to start from: on the finished action the campfire leaves the tile and three sticks are in the backpack; then each refusal, the surplus, an attack that interrupts it, a new campfire on the same tile, „Idź — ognisko” to another campfire, the practice, the closed action without the branch. Until Slice 13 the action borrows an icon that the data already name, since an icon file no action uses breaks the credits. It leaves red the tests that list content by hand, those named in the *Change* of Slices 13 and 17 to 23 and the list of test files that Slice 25 completes; these slices repair them, and in the *Checks* below such a red is no failure of this slice.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/branches-without-number.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/run.ts` · `src/browser/sim/branch-actions.ts` · `tests/sim/dismantle.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/testing.md:197-215` Trust boundaries, the table of the places of the map · `.runs/task-cycles/galezie-nie-liczbowe/task.md:28-32` To do, point 1, the rules of the branches and „Rozbiórka” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:40-50` To do, point 2 · `.runs/task-cycles/galezie-nie-liczbowe/task.md:178-182` To do, point 6, the thresholds of „Wytwarzanie ogniska” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:338-342` To do, point 18 · Foundation entries, row 3 · `src/browser/sim/mending.ts` · `src/browser/sim/data/campfire.ts` · `foundations/decisions.md:7494-7507` D-68 · `foundations/decisions.md:9844-9859` D-380 · `foundations/decisions.md:8683-8703` D-479
- **Model:** same — it crosses ten files of closed lists and exact rules of refusal, and a failed slice costs a second dispatch
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`, which reads the programs of a saved game
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/dismantle.test.mjs tests/sim/campfire.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · `python -B tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 3, 7, 13, 15 and 25

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — „Rozbierz — ognisko”, otwierane gałęzią „Rozbiórka”, zabiera z kafelka postaci ognisko, które się nie pali, i oddaje 3 patyki; ognisko znika. — D-68
- Settlements to record, row 7 — Dwa nowe progi w każdym z siedmiu drzew i rząd 4 ich nowych gałęzi, liczby z punktów 1 i 6 *To do*. — D-495, D-496
- Settlements to record, row 8 — Nowe gałęzie siedmiu drzew kosztują po 3 punkty i dają to, co opisuje tabela punktu 1 *To do*. — D-772
- Settlements to record, row 17 — „Rozbierz — ognisko” rozwija „Wytwarzanie ogniska”, „Kopnij w łapę” „Kopanie”, „Rzuć” „Walkę bronią jednoręczną”, „Wielka odnowa” „Rzucanie czaru Odnowa”, a „Przywołaj” „Rzucanie czaru Wyczucie”, nie „Zbieranie małych przedmiotów”. — D-479, D-150

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-772 „What do the branches that are no number give in the seven trees, and at what prices?”, as D-498 — D-772
- Foundation entries, row 7 — 7. D-68: until the character takes it apart — D-68
- Foundation entries, row 13 — 13. D-495, two thresholds in seven trees; D-496, tier 4 of seven branches — D-495
- Foundation entries, row 15 — 15. D-479, „Rozbierz — ognisko”; D-150, „Kopnij w łapę” and „Rzuć” — D-479
- Foundation entries, row 25 — 25. D-380: the reason of the place before „plecak pełny” — D-380

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-68: `foundations/decisions.md:7504-7522`
- D-380: `foundations/decisions.md:10005-10025`
- D-479: `foundations/decisions.md:8752-8777`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:28-32 — To do, point 1, the rules of the branches and „Rozbiórka”

1. Każde z siedmiu drzew dostaje jedną gałąź, która nie jest liczbą, na końcu swojego rzędu w danych (`BRANCHES` w `src/browser/sim/data/skills.ts`): gałęzie drzewa stoją tam według rzędów i trzyma to test (`tests/sim/tiers.test.mjs`), więc w ognisku, walce bronią, Wyczuciu i Odnowie nowa gałąź staje przed gałęzią rzędu 5 albo 6. Definicje siedmiu gałęzi stoją w nowym pliku danych, bo w `skills.ts` nie ma na nie miejsca (punkt 18). Każda ma jeden stopień, cenę 3 i rząd od poziomu 4 (Q8 a):

   | Drzewo | Gałąź | Co daje | Opis na ekranie |
   |---|---|---|---|
   | „Wytwarzanie ogniska” | „Rozbiórka” | czynność „Rozbierz — ognisko” (punkt 2) | „Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki” |

#### task.md:40-50 — To do, point 2

2. „Rozbierz — ognisko” (Q4 a) — zwykła czynność postaci, poza walką, bez celu do wyboru:
   - Kiedy się wykonuje: na kafelku postaci stoi ognisko, które się nie pali — wygasłe albo postawione i jeszcze niezapalone. Trwa 10 minut gry i nic nie zużywa. Na końcu ognisko znika z kafelka, a do plecaka wracają **3 patyki**. Napaść w trakcie przerywa ją bez skutku, jak każdą czynność (D-71).
   - Gdy w plecaku jest wolne miejsce, ale mniej niż na 3 patyki, reszta przepada, jak łup, który się nie mieści (D-480), ale bez osobnego wpisu w kronice. Przy pełnym plecaku czynność się nie wykonuje.
   - Powody odmowy, w tej kolejności: „tu nie stoi ognisko” (jest dziś), „ognisko jeszcze płonie” (nowy), „plecak pełny” (jest dziś).
   - Po rozebraniu na tym kafelku da się postawić nowe ognisko. „Idź — ognisko” prowadzi do innego najbliższego ogniska, a gdy żadnego nie ma, reguła odmawia jak dziś, „nie ma ogniska” (D-26, D-380). Warunki o ognisku liczą się jak na mapie bez tego ogniska.
   - Rozwija „Wytwarzanie ogniska”: jedna skończona czynność to jedna wprawa, jak przy postawieniu ogniska (D-191).
   - Słowo stanu czynności w danych: „Rozbiera ognisko”; „Teraz” pokazuje zdanie reguły, jak przy każdej zwykłej czynności. Opis czynności: „Rozbiera na kafelku postaci ognisko, które się nie pali, i odzyskuje część patyków.”
   - Miejsce w wyborze czynności: grupa „Ogień”, na końcu, za „Zasil”.
   - Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszym zebranym patyku (D-195), jak „Obchód” ze „Zbieraniem małych przedmiotów”.
   - Ikona: „Crowbar icon” (`https://game-icons.net/1x1/delapouite/crowbar.html`, autor Delapouite, CC BY 3.0).
   - Scena: postać idzie do miejsca ogniska, jak przy stawianiu (D-318). Po skończeniu ognisko znika ze sceny, z rysunku mapy i z listy odkrytych kafelków, bo wszystkie trzy biorą je z tej samej listy ognisk przebiegu (D-70, D-316). Patyki nie lecą na scenie, bo lot ikony należy do zbierania (D-365). Gdy w tym samym odczycie gry kończy się też zbieranie, scena nie pokazuje ani trafienia, ani pudła, jak przy czynnościach, które biorą coś z plecaka (D-367; lista `USES_BACKPACK` w `src/browser/view/scene-gathering.ts`): patyki z rozbiórki udawałyby trafienie.

#### task.md:178-182 — To do, point 6, the thresholds of „Wytwarzanie ogniska”

6. Progi siedmiu drzew (Q8 a), dwa nowe na końcu każdego; każdy odstęp jest większy od poprzedniego (D-191). Koszt drzewa liczy nową gałąź za 3:

   | Drzewo | Progi | Punkty / koszt drzewa | Udział | Wprawa na poziom 4 |
   |---|---|---|---|---|
   | Wytwarzanie ogniska | 20, 55, 110, 190, 300, 450, 650, **900, 1200** | 9 / 14 | 64 % | 110 |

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
