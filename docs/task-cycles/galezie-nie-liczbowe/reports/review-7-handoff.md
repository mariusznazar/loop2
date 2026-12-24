# Handoff: reviewer of Slice 7

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only: change no tracked file, commit nothing.
A skill a method names by name alone is read as a file.
Range to review: 94e13f37..bc729a2d (Slice 7 alone). The plan's *Risk* marks a trust boundary for it: check crafted input there.
The author's report: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-7-report.md`.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-7-report.md`. Your directory for working copies: `.runs/review-7/`.
The first line of your report is `PASS bc729a2d` or `FAIL bc729a2d`.

## The executor's selection (section of the plan, entries, passages)

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 7 — „Kopnij w łapę” weakens every later blow of the creature by a third

- **Goal:** Kinds: the action of combat `kickPaw`, the branch `pawKick`, „Kop w łapę”, one rank for 3 points from level 4, at the end of „Kopanie”, whose thresholds gain 170 and 260. It does no damage; from the next blow to the end of the fight each blow loses a third of its strength in the creature's data, rounded down (wolf 2, fox 2, bear 4), a fraction that stands in the action's data. The order: a waiting reduction, the shield, last the kick, which never brings a blow to zero by itself: a blow that still takes at least 1 after the first two takes at least 1. It is a lasting effect with no number of turns, carried over by `startedTurn` of `combat-spells.ts`, which builds the effects anew each turn; a second kick in the fight is refused with „trwa walka” through `recast: "refused"`. It replaces no waiting reduction and none uses it up. It grows „Kopanie”, wears no weapon. The record of the last fight admits the new verb. The failing test to start from: the table of one blow of the task, each row with each creature; then the two rows of the table of a whole fight for the mace and the stick, the second kick refused, the kick beside „Szron” and „Żar”, the shield worn as before. Until Slice 13 the action borrows an icon that the data already name, since an icon file no action uses breaks the credits. It leaves red the tests that list content by hand, those named in the *Change* of Slices 13 and 17 to 23 and the list of test files that Slice 25 completes; these slices repair them, and in the *Checks* below such a red is no failure of this slice.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/branches-without-number.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/paw-kick.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/coding-saved-game.md:79-117` Odmowa zamiast wyjątku · `guidelines/testing.md:197-215` Trust boundaries, the table of the places of the map · `.runs/task-cycles/galezie-nie-liczbowe/task.md:28-32` To do, point 1, the rules of the branches · `.runs/task-cycles/galezie-nie-liczbowe/task.md:34-34` To do, point 1, „Kop w łapę” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:121-155` To do, point 4, the rules and the tables · `.runs/task-cycles/galezie-nie-liczbowe/task.md:158-161` To do, point 4, the practice, the words and the place · `.runs/task-cycles/galezie-nie-liczbowe/task.md:185-185` To do, point 6, „Kopanie” · Foundation entries, row 2
- **Model:** same — the order of the reductions and an effect with no end cross the engine of combat, where a fault is silent
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` and `src/browser/sim/program-check.ts`
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/paw-kick.test.mjs tests/sim/combat.test.mjs tests/sim/combat-effects.test.mjs tests/sim/shield.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · `python -B tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Foundation entries, rows 2, 13, 15 and 17

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — „Kopnij w łapę” osłabia do końca walki każdy cios stworzenia o jedną trzecią jego siły z danych, w dół, po czekającym osłabieniu i po tarczy, i sam nigdy nie zbija ciosu do zera; działa raz na walkę. — D-771
- Settlements to record, row 7 — Dwa nowe progi w każdym z siedmiu drzew i rząd 4 ich nowych gałęzi, liczby z punktów 1 i 6 *To do*. — D-495, D-496
- Settlements to record, row 17 — „Rozbierz — ognisko” rozwija „Wytwarzanie ogniska”, „Kopnij w łapę” „Kopanie”, „Rzuć” „Walkę bronią jednoręczną”, „Wielka odnowa” „Rzucanie czaru Odnowa”, a „Przywołaj” „Rzucanie czaru Wyczucie”, nie „Zbieranie małych przedmiotów”. — D-479, D-150

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-771 „What does „Kopnij w łapę” do in combat?” — D-771
- Foundation entries, row 13 — 13. D-495, two thresholds in seven trees; D-496, tier 4 of seven branches — D-495
- Foundation entries, row 15 — 15. D-479, „Rozbierz — ognisko”; D-150, „Kopnij w łapę” and „Rzuć” — D-479
- Foundation entries, row 17 — 17. D-140, an effect with no number of turns; D-141, the minutes of the meal stand; D-309, „Kopnij w łapę” — D-140

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- none named

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:28-32 — To do, point 1, the rules of the branches

1. Każde z siedmiu drzew dostaje jedną gałąź, która nie jest liczbą, na końcu swojego rzędu w danych (`BRANCHES` w `src/browser/sim/data/skills.ts`): gałęzie drzewa stoją tam według rzędów i trzyma to test (`tests/sim/tiers.test.mjs`), więc w ognisku, walce bronią, Wyczuciu i Odnowie nowa gałąź staje przed gałęzią rzędu 5 albo 6. Definicje siedmiu gałęzi stoją w nowym pliku danych, bo w `skills.ts` nie ma na nie miejsca (punkt 18). Każda ma jeden stopień, cenę 3 i rząd od poziomu 4 (Q8 a):

   | Drzewo | Gałąź | Co daje | Opis na ekranie |
   |---|---|---|---|
   | „Wytwarzanie ogniska” | „Rozbiórka” | czynność „Rozbierz — ognisko” (punkt 2) | „Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki” |

#### task.md:34-34 — To do, point 1, „Kop w łapę”

   | „Kopanie” | „Kop w łapę” | czynność walki „Kopnij w łapę” (punkt 4) | „Kop bez obrażeń, po którym stworzenie do końca walki bije słabiej” |

#### task.md:121-155 — To do, point 4, the rules and the tables

4. „Kopnij w łapę” (Q6 a) — czynność walki bez celu i bez przedmiotu:
   - Nie zadaje obrażeń. Od następnego ciosu do końca walki cios stworzenia jest słabszy o **jedną trzecią siły ciosu z jego danych, zaokrągloną w dół**: wilk o 2 (z 7), lis o 2 (z 8), niedźwiedź o 4 (z 12). Ułamek stoi w danych czynności.
   - Kolejność odejmowania: najpierw czekające osłabienie następnego ciosu („Odskocz”, „Parowanie”, „Podcięcie”, D-144), potem tarcza, na końcu kop w łapę. **Kop w łapę sam nigdy nie zbija ciosu do zera**: cios, który po osłabieniu i tarczy zabiera jeszcze co najmniej 1, zabiera co najmniej 1.
   - To nie jest czekające osłabienie: cios go nie zużywa, a on żadnego nie zastępuje ani nie wypiera. Reguła, że słabsze osłabienie nie wypiera silniejszego (D-144), zostaje bez zmian.
   - Ze „Szronem”, „Zawieruchą” i „Żarem” nic go nie łączy: tamte zabierają tury albo zdrowie, a kop zmienia siłę ciosu, który padnie.
   - Nie składa się i nie da się go powtórzyć w tej samej walce. Reguła jest wtedy niewykonalna z powodem „trwa walka”, jak „Żar” i „Szron”, a program bierze następną. W kodzie to ta sama reguła w danych (`recast: "refused"` przy skutku, który zostaje, i `combatRefusal` w `src/browser/sim/program.ts`); nowe jest to, że skutek kopa nie ma liczby tur, bo trwa do końca walki (D-140 dostaje o tym zdanie). „Zawsze → Kopnij w łapę” na górze grupy walki daje więc jeden kop na walkę.
   - Rachunek jednego ciosu (dziś → po kopie w łapę):

     | Osłona | Wilk (7) | Lis (8) | Niedźwiedź (12) |
     |---|---|---|---|
     | żadna | 7 → 5 | 8 → 6 | 12 → 8 |
     | tarcza 2 | 5 → 3 | 6 → 4 | 10 → 6 |
     | najmocniejsza tarcza, 6 | 1 → 1 | 2 → 1 | 6 → 2 |
     | „Odskocz” (5) | 2 → 1 | 3 → 1 | 7 → 3 |
     | „Odskocz” i tarcza 2 | 0 → 0 | 1 → 1 | 5 → 1 |

     Zera w ostatnim wierszu są już dziś, bez tej gałęzi. Zwykły cios wilka nie spada do zera w żadnym wierszu, w którym nie spada dziś.
   - Rachunek całej walki, zaczyna stworzenie, postać bez gałęzi-liczb, w pierwszej turze kopie w łapę (stracone zdrowie, dziś → po zmianie):

     | Broń | Wilk | Lis | Niedźwiedź |
     |---|---|---|---|
     | patyk | 21 → 22 | 48 → 44 | 144 → 108 |
     | kamienny nóż | 21 → 22 | 40 → 38 | 108 → 84 |
     | tłuk | 14 → 17 | 24 → 26 | 72 → 60 |
     | włócznia | 14 → 17 | 24 → 26 | 60 → 52 |

     „Żar” i „Szron” bez gałęzi tych rachunków nie psują: rzucony obok kopa żaden z nich nie obniża straty na niedźwiedziu z tłukiem poniżej 60, bo sam zabiera turę. Rozwinięty „Szron” obniża ją więcej niż kop, rozwinięty „Żar” tyle samo, a każdy z nich najlepiej razem z kopem (niedźwiedź i tłuk, najlepsza kolejność):

     | Niedźwiedź, tłuk (dziś 72) | Bez kopa | Z kopem |
     |---|---|---|
     | bez czaru | 72 | 60 |
     | „Żar” albo „Szron” bez gałęzi | 72 | 60 |
     | „Żar” z „Mocniejszym żarem” i „Dłuższym żarem” (5 punktów; 5 obrażeń, 6 tur) | 60 | 52 |
     | „Szron” z „Dłuższym szronem” (3 punkty; 6 tur) | 48 | 44 |


#### task.md:158-161 — To do, point 4, the practice, the words and the place

   - Rozwija „Kopanie”; wprawę daje wykonany kop (D-150, D-191). Nie zużywa broni i nie daje wprawy „Unikowi przed ciosem”.
   - Akapit walki: „Mag kopie w łapę: niedźwiedź 70/70”, a następne ciosy piszą swoje mniejsze liczby jak dziś (D-147).
   - Słowo stanu czynności w danych: „Kopie w łapę”; z niego powstaje akapit walki. „Teraz” mówi w walce dalej „Walczy z niedźwiedziem” (D-147). Opis czynności: „W walce kopie stworzenie w łapę, bez obrażeń, tak że do końca walki bije ono słabiej.”
   - Miejsce w wyborze: grupa „Żywność i walka”, zaraz za „Kopnij”. Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszej napaści dowolnego stworzenia.

#### task.md:185-185 — To do, point 6, „Kopanie”

   | Kopanie | 10, 30, 60, 105, **170, 260** | 6 / 9 | 67 % | 60 |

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
