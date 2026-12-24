# Handoff: executor of Slice 12

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: 4d7bf35d. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-12-report.md`
Your directory for working copies: `.runs/executor-12/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 12 — „Ciepły posiłek” halves the cooling of the body for 60 minutes

- **Goal:** The branch `warmMeal`, „Ciepły posiłek”, one rank for 3 points from level 4, at the end of „Jedzenie”, whose thresholds gain 360 and 540, has a new kind of effect, „warm meal”, with 50 % and 60 minutes. „Zjedz” with any food that ends on a tile whose campfire burns in that moment sets `warmMeal` of Slice 11 to 60 from the next minute; a burning stick or torch does not. The 50 % join the insulation of the clothing under the same cap of 70 %; Otulina stays apart. A minute passes in the step of the body, also at a fire and on a map that does not cool, and stands still in the minutes of a fight. A second meal sets 60 again and adds nothing. „Restart”, „Zakończ” and the end of the run clear it. „bez ognia {n} min” counts the slower cooling: `minutesUntilChilled` takes the meal for the minutes it lasts. The failing test to start from: the task's table of minutes to chill, all four maps and four columns; then the cap, the second meal, the fight, the torch, no branch, a burnt out campfire. It leaves red the tests that list content by hand, those named in the *Change* of Slices 13 and 17 to 23 and the list of test files that Slice 25 completes; these slices repair them, and in the *Checks* below such a red is no failure of this slice.
- **Change:** `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/data/branches-without-number.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/run.ts` · `src/browser/sim/body.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/worn.ts` · `tests/sim/warm-meal.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `.runs/task-cycles/galezie-nie-liczbowe/task.md:28-33` To do, point 1, the rules of the branches and „Ciepły posiłek” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:66-81` To do, point 3, the rules and the table of minutes · `.runs/task-cycles/galezie-nie-liczbowe/task.md:183-183` To do, point 6, „Jedzenie” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:334-334` To do, point 17, the order in a minute · `foundations/decisions.md:6999-7026` D-58 · `foundations/decisions.md:6316-6331` D-71 · `foundations/decisions.md:7731-7756` D-141 · `foundations/decisions.md:12800-12926` D-337
- **Model:** same — the minute counts and the cap must agree in the step of the body and in the forecast
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/warm-meal.test.mjs tests/sim/body.test.mjs tests/sim/clothing.test.mjs tests/sim/otulina.test.mjs tests/sim/eating-time.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · `python -B tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries, rows 3, 8, 9, 13 and 17

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Jedzenie skończone przy płonącym ognisku spowalnia postaci z „Ciepłym posiłkiem” stygnięcie o 50 % na 60 minut, pod wspólną granicą z ubraniem; następne odnawia czas i nic nie dodaje. — D-58
- Settlements to record, row 7 — Dwa nowe progi w każdym z siedmiu drzew i rząd 4 ich nowych gałęzi, liczby z punktów 1 i 6 *To do*. — D-495, D-496
- Settlements to record, row 8 — Nowe gałęzie siedmiu drzew kosztują po 3 punkty i dają to, co opisuje tabela punktu 1 *To do*. — D-772
- Settlements to record, row 18 — Kolejność w minucie gry obejmuje ubranie, które zwalnia stygnięcie i zużywa się w kroku ciała, i łup, który wchodzi do plecaka przed sprawdzeniem rozwiązania mapy. — D-71

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-772 „What do the branches that are no number give in the seven trees, and at what prices?”, as D-498 — D-772
- Foundation entries, row 8 — 8. D-58: the warm meal under the shared cap — D-58
- Foundation entries, row 9 — 9. D-71: clothing in the step of the body, the minute of the meal, the loot before the completion; *Verification* with the three tests — D-71
- Foundation entries, row 13 — 13. D-495, two thresholds in seven trees; D-496, tier 4 of seven branches — D-495
- Foundation entries, row 17 — 17. D-140, an effect with no number of turns; D-141, the minutes of the meal stand; D-309, „Kopnij w łapę” — D-140

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-58: `foundations/decisions.md:7003-7035`
- D-71: `foundations/decisions.md:6316-6336`
- D-141: `foundations/decisions.md:7747-7777`
- D-337: `foundations/decisions.md:12979-13106`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:28-33 — To do, point 1, the rules of the branches and „Ciepły posiłek”

1. Każde z siedmiu drzew dostaje jedną gałąź, która nie jest liczbą, na końcu swojego rzędu w danych (`BRANCHES` w `src/browser/sim/data/skills.ts`): gałęzie drzewa stoją tam według rzędów i trzyma to test (`tests/sim/tiers.test.mjs`), więc w ognisku, walce bronią, Wyczuciu i Odnowie nowa gałąź staje przed gałęzią rzędu 5 albo 6. Definicje siedmiu gałęzi stoją w nowym pliku danych, bo w `skills.ts` nie ma na nie miejsca (punkt 18). Każda ma jeden stopień, cenę 3 i rząd od poziomu 4 (Q8 a):

   | Drzewo | Gałąź | Co daje | Opis na ekranie |
   |---|---|---|---|
   | „Wytwarzanie ogniska” | „Rozbiórka” | czynność „Rozbierz — ognisko” (punkt 2) | „Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki” |
   | „Jedzenie” | „Ciepły posiłek” | zmiana reguły stygnięcia (punkt 3) | „Posiłek zjedzony przy płonącym ognisku na godzinę spowalnia stygnięcie” |

#### task.md:66-81 — To do, point 3, the rules and the table of minutes

3. „Ciepły posiłek” (Q5 a) — gałąź zmienia regułę, nie otwiera czynności:
   - Gdy postać z tą gałęzią kończy „Zjedz — {rzecz}”, z każdym jedzeniem, na kafelku z płonącym ogniskiem, jej ciało przez **60 minut gry stygnie o 50 % wolniej**, gdziekolwiek pójdzie. Liczy się ognisko, które płonie w chwili, gdy jedzenie się kończy. Palący się patyk albo pochodnia nie wystarcza.
   - Działa od następnej minuty gry, jak „Otul” (D-71). Minuty ubywają w kroku ciała, więc także przy ogniu, a w walce stoją, jak minuty Otuliny.
   - Drugi posiłek ustawia znowu pełne 60 minut. Nie dodaje minut ani procentów.
   - Z ubraniem: 50 % dodaje się do sumy izolacji ubrania pod tą samą granicą 70 % (D-58). Kaftan ze skóry (26 %) z posiłkiem daje więc 70 %, nie 76 %.
   - Z Otuliną: osobno. Otulina dalej dodaje 0,1 °C na minutę, a posiłek zmniejsza samo stygnięcie.
   - „Restart”, „Zakończ” i koniec przebiegu kasują posiłek. Każdy przebieg, także w pętli, zaczyna się bez niego.
   - Gdzie gracz to widzi: „bez ognia {n} min” pod temperaturą liczy już wolniejsze stygnięcie (D-337), a objaśnienie temperatury dostaje na końcu zdanie „Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o 50 % wolniej.”; liczba stopni na minutę w tym objaśnieniu też je uwzględnia (D-450). Na mapie, która ciała nie chłodzi, zdania nie ma, bo stoi tam „ciało tu nie stygnie”; minuty posiłku płyną i tam. Obwódka komórki zostaje niebieskawa, bo posiłek nie grzeje. Pod Otuliną w komórce stoi dalej „otulina {n} min”.
   - Rachunek — ile minut od 37,0 °C bez ognia do marznięcia, z posiłkiem zjedzonym tuż przed wyjściem (minuty liczone jak w `minutesUntilChilled`, z zaokrągleniem gry):

     | Mapa | Bez ubrania | Z posiłkiem | Kaftan ze skóry | Kaftan ze skóry i posiłek |
     |---|---|---|---|---|
     | Las — głębiej (7 °C) | 33 | 63 | 45 | 80 |
     | Pustkowie — legowisko (5 °C) | 31 | 61 | 42 | 77 |
     | Pustkowie (−5 °C) | 23 | 47 | 32 | 67 |
     | Zbocze — grań (−20 °C) | 17 | 35 | 23 | 58 |

#### task.md:183-183 — To do, point 6, „Jedzenie”

   | Jedzenie | 15, 40, 80, 140, 230, **360, 540** | 7 / 10 | 70 % | 80 |

#### task.md:334-334 — To do, point 17, the order in a minute

   - D-71 dostaje kroki, które gra już robi, a wpis pomija: ubranie zwalnia stygnięcie ciała i w tym samym kroku zużywa się o minutę, a łup pokonanego stworzenia wchodzi do plecaka przed sprawdzeniem, czy mapa jest rozwiązana. Obok staje nowy krok tego zadania, minuta ciepłego posiłku (punkt 3). Kolejności dzisiejszych kroków w kodzie to nie zmienia.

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
