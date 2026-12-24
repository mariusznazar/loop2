# Handoff: executor of Slice 18

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: 708be8c2. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-18-report.md`
Your directory for working copies: `.runs/executor-18/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 18 — the tests of the game's data know the new content, and a target added in a test is one of „Rzuć” and „Przywołaj”

- **Goal:** The tests of this slice hold content by hand and went red with Slices 4 to 16; each gains the new things in its own way, by hand from the task and never read from the data under test, and no assertion is weakened. A test that is green already stays as it is. A red that shows a fault of the code, not of a list, is reported and not hidden. Here: the rows of the actions with their groups, words and times, of the condition with its range and unit, the pairs of verb and target, the revealing events. In `tests/sim/action-targets.test.mjs` a made-up weapon kept in pieces and a made-up food of the map, laid over the data, become targets of „Rzuć” and „Przywołaj”, as the present case for „Ucisk”.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/action-targets.test.mjs` · `tests/sim/conditions.test.mjs` · `tests/sim/understanding-order.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `.runs/task-cycles/galezie-nie-liczbowe/task.md:28-38` To do, point 1 · `.runs/task-cycles/galezie-nie-liczbowe/task.md:46-48` To do, point 2, the words and the places · `.runs/task-cycles/galezie-nie-liczbowe/task.md:165-171` To do, point 5 · `.runs/task-cycles/galezie-nie-liczbowe/task.md:224-225` To do, point 13, the words · `.runs/task-cycles/galezie-nie-liczbowe/task.md:275-277` To do, point 14, the words · `.runs/task-cycles/galezie-nie-liczbowe/task.md:285-287` To do, point 15, the words · `foundations/decisions.md:9861-9881` D-443 · `foundations/decisions.md:11533-11566` D-290
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/action-targets.test.mjs tests/sim/conditions.test.mjs tests/sim/understanding-order.test.mjs` (before each run at least 5 GB of free memory) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17 · Foundation entries, rows 22 and 27

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 22 — 22. D-290, the groups; D-306, the notes at targets; D-363, the price of „Rzuć” — D-290
- Foundation entries, row 27 — 27. D-443, *Verification* alone — D-443

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-443: `foundations/decisions.md:10026-10047`
- D-290: `foundations/decisions.md:11702-11738`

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

#### task.md:46-48 — To do, point 2, the words and the places

   - Słowo stanu czynności w danych: „Rozbiera ognisko”; „Teraz” pokazuje zdanie reguły, jak przy każdej zwykłej czynności. Opis czynności: „Rozbiera na kafelku postaci ognisko, które się nie pali, i odzyskuje część patyków.”
   - Miejsce w wyborze czynności: grupa „Ogień”, na końcu, za „Zasil”.
   - Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszym zebranym patyku (D-195), jak „Obchód” ze „Zbieraniem małych przedmiotów”.

#### task.md:165-171 — To do, point 5

5. „Czujność” (Q7 a) — gałąź otwiera warunek programu, pierwszy taki w grze:
   - Warunek „Napaść możliwa za mniej niż {n} min” bierze liczbę: od 1 do 240 minut co 1, na początku 40. 240 to najdłuższa cisza po walce w danych map (Zbocze), a 40 minut trwa „Obchód”.
   - Co liczy: minuty gry do pierwszej minuty, w której mapa może wylosować napaść. Każda mapa z napaściami daje po starcie i po każdej walce czas ciszy (`cooldownMinutes`), a po ucieczce „Podmuchem” połowę. Warunek jest spełniony, gdy tych minut zostało mniej niż {n}, i zostaje spełniony, aż dojdzie do walki. Przy {n} = 1 znaczy „napaść jest możliwa już teraz”.
   - Czego nie mówi: kiedy napaść przyjdzie. Po ciszy mapa losuje ją co minutę, a warunek losu nie czyta i niczego nie losuje wcześniej, więc ziarno przebiegu daje te same napaści co dziś (D-22).
   - Nigdy nie jest spełniony w walce ani na mapie bez napaści. Gdy mapa ma kilka stworzeń, liczy się najkrótsza cisza.
   - Przykład w Lesie — głębiej (cisza 180 minut): „Napaść możliwa za mniej niż 40 min → Zbierz — Patyk”, a pod nią „Zawsze → Obchód — Patyk”. Postać robi obchody, póki żaden nie może zostać przerwany, a potem zbiera krótko.
   - Miejsce w wyborze warunków: grupa „Inne”, na końcu, po „Przeciwnik ma poniżej”. Opis: „Spełniony, gdy do chwili, od której stworzenie może napaść, zostało mniej minut, niż podano.” Odkrywa się razem z drzewem „Unik przed ciosem”, czyli przy pierwszej napaści dowolnego stworzenia, a pasek odkrycia nazywa go jak każdy nowy warunek (D-195).

#### task.md:224-225 — To do, point 13, the words

   - Słowo stanu czynności w danych: „Odnawia broń i tarczę”; „Teraz” pokazuje zdanie reguły, jak przy każdej zwykłej czynności. Opis czynności: „Długi czar, który naprawia naraz broń i tarczę w rękach postaci, ale tylko do połowy zużycia.”
   - Miejsce w wyborze czynności: grupa „Czary”, zaraz za „Odnów”. Kolejność grupy razem z zadaniem 8: „Otul”, „Wyczuj”, „Przywołaj”, „Odnów”, „Wielka odnowa”, a po niej cztery czynności „Zaklnij”. Cena stoi przy nazwie: „Wielka odnowa (30 energii natury)” (D-363). Do Wiedzy wchodzi razem ze swoim drzewem (D-195).

#### task.md:275-277 — To do, point 14, the words

   - Akapit walki: „Mag rzuca kamiennym nożem: niedźwiedź 46/70” (D-147, Q15), tak samo „tłukiem”, „nożem z kła” i „włócznią”. Narzędnik nazwy pochodzi z tego samego miejsca w danych przedmiotu, z którego bierze go zwykły cios „Mag uderza włócznią”; druga lista nie powstaje. Gdy broń wychodzi z plecaka, jej nazwa pada dwa razy: „Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca kamiennym nożem: niedźwiedź 46/70”. Test sprawdza każdą z czterech broni. Słowo stanu czynności w danych: „Rzuca”, jak „Uderza” przy „Uderz”: akapit dokłada do niego narzędnik broni (`characterTurnWords` w `src/browser/view/combat-line.ts`), dziś tylko przy zwykłym ciosie; „Teraz” mówi w walce dalej „Walczy z niedźwiedziem” (D-147). Osobnego wpisu o stracie nie ma, a „{Przedmiot} pękł” się nie pisze, bo broń nie pękła (D-340).
   - Opis czynności: „W walce rzuca w stworzenie zrobioną bronią, która rani dużo mocniej niż cios i przepada.” Pytanie o cel: „Czym rzucić?”. Cena stoi przy celu: „Rzuć — Kamienny nóż (1 kamienny nóż)” (D-363), więc karta w Wiedzy nie ma wiersza „Zużywa”, tylko „Czas: tura”, jak przy każdej czynności, której cenę daje cel (D-416). Uwagi o plecaku pod celem nie ma, jak przy „Uderz” (D-306).
   - Miejsce w wyborze: grupa „Żywność i walka”, zaraz za „Uderz”. Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszej napaści dowolnego stworzenia. Drzewo mają oba archetypy, więc rzuca też rzemieślnik.

#### task.md:285-287 — To do, point 15, the words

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
