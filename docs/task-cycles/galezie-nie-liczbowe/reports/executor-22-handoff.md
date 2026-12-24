# Handoff: executor of Slice 22

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: 066221b5. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-22-report.md`
Your directory for working copies: `.runs/executor-22/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 22 — the tests of Postać, of Wiedza and of the band of a discovery know the new content

- **Goal:** The tests of this slice hold content by hand and went red with Slices 4 to 16; each gains the new things in its own way, by hand from the task and never read from the data under test, and no assertion is weakened. A test that is green already stays as it is. A red that shows a fault of the code, not of a list, is reported and not hidden. Here: seven branches with a price, no value and no step tiles; the costs of the trees 14, 10, 12, 9, 9, 12 and 11; the band that names the condition of the first attack. Added after Slice 14: the badge test of `tests/view/scene-picture.test.mjs` („for each action”) gives „Przywołaj” no resource and crashes; give it its target.
- **Change:** `tests/view/spell-trees.test.mjs` · `tests/view/character-skills.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/knowledge-lines.test.mjs` · `tests/view/discovery-band.test.mjs` · `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/coding-browser-module.md` · `.runs/task-cycles/galezie-nie-liczbowe/task.md:28-38` To do, point 1 · `.runs/task-cycles/galezie-nie-liczbowe/task.md:171-171` To do, point 5, discovery · `.runs/task-cycles/galezie-nie-liczbowe/task.md:178-188` To do, point 6 · `.runs/task-cycles/galezie-nie-liczbowe/task.md:190-190` To do, point 7 · `foundations/decisions.md:8472-8540` D-199 · `foundations/decisions.md:5143-5166` D-416
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/spell-trees.test.mjs tests/view/character-skills.test.mjs tests/view/knowledge-trees.test.mjs tests/view/knowledge-lines.test.mjs tests/view/discovery-band.test.mjs` (before each run at least 5 GB of free memory) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 21 · Foundation entries, row 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Nowe gałęzie siedmiu drzew kosztują po 3 punkty i dają to, co opisuje tabela punktu 1 *To do*. — D-772

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-772 „What do the branches that are no number give in the seven trees, and at what prices?”, as D-498 — D-772

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-199: `foundations/decisions.md:8541-8610`
- D-416: `foundations/decisions.md:5143-5167`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:28-38 — To do, point 1

1. Każde z siedmiu drzew dostaje jedną gałąź, która nie jest liczbą, na końcu swojego rzędu w danych (`BRANCHES` w `src/browser/sim/data/skills.ts`): gałęzie drzewa stoją tam według rzędów i trzyma to test (`tests/sim/tiers.test.mjs`), więc w ognisku, walce bronią, Wyczuciu i Odnowie nowa gałąź staje przed gałęzią rzędu 5 albo 6. Definicje siedmiu gałęzi stoją w nowym pliku danych, bo w `skills.ts` nie ma na nie miejsca (punkt 18). Każda ma jeden stopień, cenę 3 i rząd od poziomu 4 (Q8 a):

   | Drzewo | Gałąź | Co daje | Opis na ekranie |
   |---|---|---|---|
   | „Wytwarzanie ogniska” | „Rozbiórka” | czynność „Rozbierz — ognisko” (punkt 2) | „Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki” |
   | „Jedzenie” | „Ciepły posiłek” | zmiana reguły stygnięcia (punkt 3) | „Posiłek zjedzony przy płonącym ognisku na godzinę spowalnia stygnięcie” |
   | „Kopanie” | „Kop w łapę” | czynność walki „Kopnij w łapę” (punkt 4) | „Kop bez obrażeń, po którym stworzenie do końca walki bije słabiej” |
   | „Unik przed ciosem” | „Czujność” | warunek programu „Napaść możliwa za mniej niż” (punkt 5) | „Program może pytać, czy zbliża się pora napaści” |
   | „Walka bronią jednoręczną” | „Rzut bronią” | czynność walki „Rzuć — {broń}” (punkt 14) | „Zrobioną bronią da się rzucić: rani dużo mocniej i przepada” |
   | „Rzucanie czaru Wyczucie” | „Przywołanie” | czynność „Przywołaj — {jedzenie}” (punkt 15) | „Jedzenie ze znanego kafelka w pobliżu przylatuje do plecaka” |
   | „Rzucanie czaru Odnowa” | „Wielka odnowa” | czynność „Wielka odnowa” (punkt 13) | „Jeden długi czar naprawia naraz broń i tarczę, najwyżej do połowy zużycia” |

#### task.md:171-171 — To do, point 5, discovery

   - Miejsce w wyborze warunków: grupa „Inne”, na końcu, po „Przeciwnik ma poniżej”. Opis: „Spełniony, gdy do chwili, od której stworzenie może napaść, zostało mniej minut, niż podano.” Odkrywa się razem z drzewem „Unik przed ciosem”, czyli przy pierwszej napaści dowolnego stworzenia, a pasek odkrycia nazywa go jak każdy nowy warunek (D-195).

#### task.md:178-188 — To do, point 6

6. Progi siedmiu drzew (Q8 a), dwa nowe na końcu każdego; każdy odstęp jest większy od poprzedniego (D-191). Koszt drzewa liczy nową gałąź za 3:

   | Drzewo | Progi | Punkty / koszt drzewa | Udział | Wprawa na poziom 4 |
   |---|---|---|---|---|
   | Wytwarzanie ogniska | 20, 55, 110, 190, 300, 450, 650, **900, 1200** | 9 / 14 | 64 % | 110 |
   | Jedzenie | 15, 40, 80, 140, 230, **360, 540** | 7 / 10 | 70 % | 80 |
   | Walka bronią jednoręczną | 15, 40, 100, 300, 550, 870, **1270, 1760** | 8 / 12 | 67 % | 100 |
   | Kopanie | 10, 30, 60, 105, **170, 260** | 6 / 9 | 67 % | 60 |
   | Unik przed ciosem | 4, 15, 35, 65, **110, 175** | 6 / 9 | 67 % | 35 |
   | Rzucanie czaru Wyczucie | 10, 30, 70, 130, 220, 340, **500, 710** | 8 / 12 | 67 % | 70 |
   | Rzucanie czaru Odnowa | 5, 15, 35, 80, 140, **220, 325** | 7 / 11 | 64 % | 35 |

#### task.md:190-190 — To do, point 7

7. Ekrany. Ekran Postać pokazuje nową gałąź z ceną, bez „teraz → po kupnie” (D-199), a Wiedza z opisem, ceną i „od poziomu 4”, bez kafelków stopni (D-416), jak dziś „Obchód”. Obie decyzje mówią to już ogólnie, o gałęzi, której dane nie dają liczby (zrobiło to zadanie 5), więc cykl ich nie zmienia, a gałęzie tego zadania pokazują się tak same. Na mapie, która wygasza umiejętność, jej nowa gałąź nie działa (D-120); dziś dotyczy to „Rzucania czaru Wyczucie” i „Rzucania czaru Odnowa” w Martwej strefie, więc „Przywołaj” i „Wielka odnowa” tam nie działają, a „Rzuć” działa.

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
- Every path you edit lies under this worktree: the main checkout `src` and `.../tests` are not yours.
- Make no junction and no link to `node_modules`. A working copy under `.runs/` has none of its own and `npm run build` fails there; compile it with the parent worktree's `tsc -p tsconfig.browser.json`.
