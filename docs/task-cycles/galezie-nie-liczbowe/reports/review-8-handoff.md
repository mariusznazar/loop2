# Handoff: reviewer of Slice 8

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only: change no tracked file, commit nothing.
A skill a method names by name alone is read as a file.
Range to review: bc729a2d..291379f0 (Slice 8 alone). The plan's *Risk* marks a trust boundary for it: check crafted input there.
The author's report: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-8-report.md`.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-8-report.md`. Your directory for working copies: `.runs/review-8/`.
The first line of your report is `PASS 291379f0` or `FAIL 291379f0`.

## The executor's selection (section of the plan, entries, passages)

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 8 — „Rzuć — {broń}” throws a made weapon for three times its damage and loses it

- **Goal:** Kinds: the action of combat `throwWeapon` with an item as its target, marked as kept piece by piece by the mark of Slice 3, the branch `weaponThrow`, „Rzut bronią”, one rank for 3 points from level 4, at the end of tier 4 of „Walka bronią jednoręczną”, whose thresholds gain 1270 and 1760. It does three times the damage of its own piece, the multiplier in the action's data, with no „Mocniejszy cios”, no „Parowanie” and no loss for wear. The piece leaves the hand and is nowhere after it, whatever comes of the fight. An empty main hand takes the weapon from the backpack in the same turn, the piece that came there first, and the next rule can do so again. Reasons as at „Uderz”: „w ręku: {rzecz}”, „brakuje 1 × {rzecz}”, outside combat „tylko w walce”; this refusal stays in `combatRefusal` of `program.ts`, the effect stands in `branch-actions.ts`. Its price is one piece of the target. One throw is one practice of its tree. The record of the last fight admits the new verb with its item. The failing test to start from: a thrown stone knife takes three times its damage from the bear and is gone from hand and backpack; then all four weapons, the stick refused as a target, two throws in a row from the backpack, the weapon in the hand that refuses another, „Mocniejszy cios” and „Parowanie” without effect, a piece almost worn out, and the rows of the task's table for two maces and three knives. Until Slice 13 the action borrows an icon that the data already name, since an icon file no action uses breaks the credits. It leaves red the tests that list content by hand, those named in the *Change* of Slices 13 and 17 to 23 and the list of test files that Slice 25 completes; these slices repair them, and in the *Checks* below such a red is no failure of this slice. Added after Slice 6: the sentence „nie znasz miejsca, gdzie leży {rzecz}” stands twice, in `walkTo` of `program.ts` and in `summonRefusal` of `branch-actions.ts`; give it one place both may import without a cycle of imports, and name that file in your report.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/branches-without-number.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/branch-actions.ts` · `tests/sim/throw.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/testing.md:197-215` Trust boundaries, the table of the places of the map · `.runs/task-cycles/galezie-nie-liczbowe/task.md:28-32` To do, point 1, the rules of the branches · `.runs/task-cycles/galezie-nie-liczbowe/task.md:36-36` To do, point 1, „Rzut bronią” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:184-184` To do, point 6, „Walka bronią jednoręczną” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:240-258` To do, point 14, the rules and the table · `.runs/task-cycles/galezie-nie-liczbowe/task.md:275-277` To do, point 14, the words, the price and the place · Foundation entries, row 5 · `foundations/decisions.md:14881-14896` D-457
- **Model:** same — it crosses the engine of combat, the gear and the strict load, where a fault is silent
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` and `src/browser/sim/program-check.ts`
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/throw.test.mjs tests/sim/paw-kick.test.mjs tests/sim/gear-combat.test.mjs tests/sim/pieces-run.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · `python -B tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Foundation entries, rows 5, 13, 15 and 19

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — Dwa nowe progi w każdym z siedmiu drzew i rząd 4 ich nowych gałęzi, liczby z punktów 1 i 6 *To do*. — D-495, D-496
- Settlements to record, row 11 — „Rzuć — {broń}” rzuca zrobioną bronią, nigdy patykiem; broń rani dużo mocniej niż cios i przepada. Przyjęte: wybór człowieka. — D-774
- Settlements to record, row 14 — Rzut zadaje trzy razy obrażenia egzemplarza, bez „Mocniejszego ciosu” i „Parowania”; leci broń z ręki, a do pustej ręki przechodzi z plecaka w tej samej turze. — D-774
- Settlements to record, row 17 — „Rozbierz — ognisko” rozwija „Wytwarzanie ogniska”, „Kopnij w łapę” „Kopanie”, „Rzuć” „Walkę bronią jednoręczną”, „Wielka odnowa” „Rzucanie czaru Odnowa”, a „Przywołaj” „Rzucanie czaru Wyczucie”, nie „Zbieranie małych przedmiotów”. — D-479, D-150

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — 5. D-774 „What does „Rzuć” do with a weapon?” — D-774
- Foundation entries, row 13 — 13. D-495, two thresholds in seven trees; D-496, tier 4 of seven branches — D-495
- Foundation entries, row 15 — 15. D-479, „Rozbierz — ognisko”; D-150, „Kopnij w łapę” and „Rzuć” — D-479
- Foundation entries, row 19 — 19. D-144, D-145, D-451: the pointers to D-774 and D-773; D-144 has 13 words left for two tasks, so its pointer may stand in *Relations* alone — D-144

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-457: `foundations/decisions.md:15074-15090`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:28-32 — To do, point 1, the rules of the branches

1. Każde z siedmiu drzew dostaje jedną gałąź, która nie jest liczbą, na końcu swojego rzędu w danych (`BRANCHES` w `src/browser/sim/data/skills.ts`): gałęzie drzewa stoją tam według rzędów i trzyma to test (`tests/sim/tiers.test.mjs`), więc w ognisku, walce bronią, Wyczuciu i Odnowie nowa gałąź staje przed gałęzią rzędu 5 albo 6. Definicje siedmiu gałęzi stoją w nowym pliku danych, bo w `skills.ts` nie ma na nie miejsca (punkt 18). Każda ma jeden stopień, cenę 3 i rząd od poziomu 4 (Q8 a):

   | Drzewo | Gałąź | Co daje | Opis na ekranie |
   |---|---|---|---|
   | „Wytwarzanie ogniska” | „Rozbiórka” | czynność „Rozbierz — ognisko” (punkt 2) | „Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki” |

#### task.md:36-36 — To do, point 1, „Rzut bronią”

   | „Walka bronią jednoręczną” | „Rzut bronią” | czynność walki „Rzuć — {broń}” (punkt 14) | „Zrobioną bronią da się rzucić: rani dużo mocniej i przepada” |

#### task.md:184-184 — To do, point 6, „Walka bronią jednoręczną”

   | Walka bronią jednoręczną | 15, 40, 100, 300, 550, 870, **1270, 1760** | 8 / 12 | 67 % | 100 |

#### task.md:240-258 — To do, point 14, the rules and the table

14. „Rzuć — {broń}” (Q2 a) — czynność walki z celem:
   - Cele: każda broń, którą gra trzyma w egzemplarzach — tłuk, kamienny nóż, nóż z kła, włócznia. Patykiem rzucić się nie da: wynika to z tej samej reguły, bo patyk gra liczy w sztukach. Nowego znaku w danych przedmiotów nie trzeba, ale lista celów czynności bierze dziś jedną własność z wiersza przedmiotu (`itemTargets` w `src/browser/sim/action-targets.ts`), a własność broni ma i patyk; dla „Rzuć” dochodzi tam drugi warunek, trzymanie w egzemplarzach (`keptPieceByPiece` w `src/browser/sim/pieces.ts`). „Przywołaj” bierze za cel surowiec, jak „Wyczuj”, więc jego lista to surowce, których rzecz jest jedzeniem.
   - Zadaje **trzy razy tyle obrażeń, ile ma egzemplarz**, który leci. Mnożnik stoi w danych czynności. „Mocniejszy cios” i „Parowanie” się nie liczą, bo dotyczą „Uderz”. Zużycie egzemplarza nie osłabia rzutu.
   - Broń przepada zawsze, także gdy stworzenie po rzucie dalej walczy albo odchodzi: nie wraca do plecaka, nie leży na kafelku i nie ma jej w skrzynce. Zaklęta przepada razem z zaklęciem.
   - Skąd leci: z ręki głównej, a gdy ręka jest pusta, broń przechodzi do niej z plecaka w tej samej turze, jak przy „Uderz” (D-457), najpierw egzemplarz, który trafił tam pierwszy (D-474). Po rzucie ręka jest pusta, więc następna reguła „Rzuć” albo „Uderz” sięga po następną broń bez „Załóż”.
   - Powody odmowy jak przy „Uderz”: „w ręku: {rzecz}” i „brakuje 1 × {rzecz}”, a poza walką „tylko w walce”. Bez broni do rzucenia program bierze następną regułę. Gdy gracz nie zna jeszcze żadnej broni do rzucenia, komórka czynności w wyborze stoi wyszarzona z „nie znasz jeszcze celu” (D-289); sam patyk się tu nie liczy.
   - Przykład grupy „Walka”: „Zawsze → Rzuć — Kamienny nóż”, pod nią „Zawsze → Uderz — Tłuk”, a tłuk w plecaku. Postać rzuca noże, póki je ma, a potem wyciąga tłuk. Po walce tłuk zostaje w ręce i w następnej rzut odpadłby z powodem „w ręku: tłuk”, bo broń z plecaka przechodzi tylko do pustej ręki. Dlatego poza walką stoi reguła „Zawsze → Załóż — Kamienny nóż” (1 minuta, D-458): chowa tłuk do plecaka i bierze nóż. Gdy nóż jest już w ręce albo noży zabrakło, program ją pomija.
   - Rozwija „Walka bronią jednoręczną”; jeden rzut to jedna wprawa (D-150, D-193).
   - Rachunek całej walki z bronią początkującego rzemieślnika: zaczyna stworzenie, postać bez gałęzi-liczb i bez tarczy, obrażenia ze środka przedziałów (stracone zdrowie):

     | Postać rzuca, a potem bije tłukiem | Wilk (24) | Lis (36) | Niedźwiedź (70) |
     |---|---|---|---|
     | niczym (sam tłuk) | 14 | 24 | 72 |
     | 1 kamienny nóż | 7 | 16 | 60 |
     | 2 kamienne noże | 7 | 16 | 48 |
     | 3 kamienne noże | 7 | 16 | 36 |
     | 2 noże z kła | 7 | 16 | 36 |
     | 1 tłuk | 7 | 8 | 48 |
     | 2 tłuki albo 2 włócznie | 7 | 8 | 24 |

#### task.md:275-277 — To do, point 14, the words, the price and the place

   - Akapit walki: „Mag rzuca kamiennym nożem: niedźwiedź 46/70” (D-147, Q15), tak samo „tłukiem”, „nożem z kła” i „włócznią”. Narzędnik nazwy pochodzi z tego samego miejsca w danych przedmiotu, z którego bierze go zwykły cios „Mag uderza włócznią”; druga lista nie powstaje. Gdy broń wychodzi z plecaka, jej nazwa pada dwa razy: „Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca kamiennym nożem: niedźwiedź 46/70”. Test sprawdza każdą z czterech broni. Słowo stanu czynności w danych: „Rzuca”, jak „Uderza” przy „Uderz”: akapit dokłada do niego narzędnik broni (`characterTurnWords` w `src/browser/view/combat-line.ts`), dziś tylko przy zwykłym ciosie; „Teraz” mówi w walce dalej „Walczy z niedźwiedziem” (D-147). Osobnego wpisu o stracie nie ma, a „{Przedmiot} pękł” się nie pisze, bo broń nie pękła (D-340).
   - Opis czynności: „W walce rzuca w stworzenie zrobioną bronią, która rani dużo mocniej niż cios i przepada.” Pytanie o cel: „Czym rzucić?”. Cena stoi przy celu: „Rzuć — Kamienny nóż (1 kamienny nóż)” (D-363), więc karta w Wiedzy nie ma wiersza „Zużywa”, tylko „Czas: tura”, jak przy każdej czynności, której cenę daje cel (D-416). Uwagi o plecaku pod celem nie ma, jak przy „Uderz” (D-306).
   - Miejsce w wyborze: grupa „Żywność i walka”, zaraz za „Uderz”. Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszej napaści dowolnego stworzenia. Drzewo mają oba archetypy, więc rzuca też rzemieślnik.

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
- If you link `node_modules` into a working copy, remove the link itself (`rmdir`) before any removal of that copy; a removal that follows the link deletes the dependencies of the task worktree.
