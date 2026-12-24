# Handoff: reviewer of Slice 5

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only: change no tracked file, commit nothing.
A skill a method names by name alone is read as a file.
Range to review: f889894b..e837992c (Slice 5 alone). The plan's *Risk* marks a trust boundary for it: check crafted input there.
The author's report: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-5-report.md`.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-5-report.md`. Your directory for working copies: `.runs/review-5/`.
The first line of your report is `PASS e837992c` or `FAIL e837992c`.

## The executor's selection (section of the plan, entries, passages)

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 5 — „Wielka odnowa” mends the weapon and the shield in the hands down to half of their wear

- **Goal:** Kinds: the action `greatRenewal`, the branch `greatRenewing`, „Wielka odnowa”, one rank for 3 points from level 4, at the end of tier 4 of „Rzucanie czaru Odnowa”, whose thresholds gain 220 and 325. The definition goes into `branches-without-number.ts`, the refusal and the effect into `branch-actions.ts`, both made by Slice 4. Values: 40 game minutes, 30 nature energy taken with the effect in the last minute; each of the two things worn beyond half of the blows of its own piece ends at that half, rounded down (17 of 20 gives 10, 12 of 15 gives 7), the other stays; no stick, no tool, no clothing, nothing in the backpack. Reasons in order „nic do naprawy”, „zużycie poniżej połowy”, „brak energii natury: {ma} z {trzeba}”. „Głębsza odnowa” and „Szybka odnowa” do not change it; one finished action is one practice of the tree. The failing test to start from: a shield with 17 of 20 and a spear with 12 of 15 end at 10 and 7 after one action; then each weapon kept in pieces, each refusal, one of the two alone, an attack that interrupts it and leaves the energy, Martwa strefa where it is closed. Until Slice 13 the action borrows an icon that the data already name, since an icon file no action uses breaks the credits. It leaves red the tests that list content by hand, those named in the *Change* of Slices 13 and 17 to 23 and the list of test files that Slice 25 completes; these slices repair them, and in the *Checks* below such a red is no failure of this slice.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/branches-without-number.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/run.ts` · `src/browser/sim/branch-actions.ts` · `tests/sim/great-renewal.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/testing.md:197-215` Trust boundaries, the table of the places of the map · `.runs/task-cycles/galezie-nie-liczbowe/task.md:28-32` To do, point 1, the rules of the branches · `.runs/task-cycles/galezie-nie-liczbowe/task.md:38-38` To do, point 1, „Wielka odnowa” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:188-188` To do, point 6, „Rzucanie czaru Odnowa” · `.runs/task-cycles/galezie-nie-liczbowe/task.md:216-225` To do, point 13 · `.runs/task-cycles/galezie-nie-liczbowe/task.md:316-320` To do, point 16 · Foundation entries, rows 3 and 4 · `src/browser/sim/mending.ts` · `src/browser/sim/wear.ts` · `foundations/decisions.md:14780-14796` D-451 · `foundations/decisions.md:15030-15085` D-481
- **Model:** same — it crosses ten files of closed lists and exact rules of refusal, and a failed slice costs a second dispatch
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`, which reads the programs of a saved game
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/great-renewal.test.mjs tests/sim/sense-renew.test.mjs tests/sim/dismantle.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · `python -B tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, rows 4, 13 and 19

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — Dwa nowe progi w każdym z siedmiu drzew i rząd 4 ich nowych gałęzi, liczby z punktów 1 i 6 *To do*. — D-495, D-496
- Settlements to record, row 8 — Nowe gałęzie siedmiu drzew kosztują po 3 punkty i dają to, co opisuje tabela punktu 1 *To do*. — D-772
- Settlements to record, row 10 — „Wielka odnowa” to jedna długa czynność, która naprawia naraz broń i tarczę, a ubrań nie; napaść ją przerywa i praca przepada. Przyjęte: wybór człowieka. — D-773
- Settlements to record, row 13 — „Wielka odnowa” trwa 40 minut, kosztuje 30 energii natury i zostawia rzeczy zużytą połowę ciosów jej egzemplarza; rzeczy zużytej w połowie albo mniej nie rusza; naprawia tylko to, co w rękach, bez patyka. — D-773
- Settlements to record, row 16 — „Wielka odnowa” i zaklinanie mają każda własną granicę, która działa także na mapie bez napaści; sam czas ani przerwanie napaścią nią nie są. — D-773
- Settlements to record, row 17 — „Rozbierz — ognisko” rozwija „Wytwarzanie ogniska”, „Kopnij w łapę” „Kopanie”, „Rzuć” „Walkę bronią jednoręczną”, „Wielka odnowa” „Rzucanie czaru Odnowa”, a „Przywołaj” „Rzucanie czaru Wyczucie”, nie „Zbieranie małych przedmiotów”. — D-479, D-150

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-772 „What do the branches that are no number give in the seven trees, and at what prices?”, as D-498 — D-772
- Foundation entries, row 4 — 4. D-773 „What does „Wielka odnowa” mend, and at what price?”, with the limit of its own that enchanting has too, and its practice — D-773
- Foundation entries, row 13 — 13. D-495, two thresholds in seven trees; D-496, tier 4 of seven branches — D-495
- Foundation entries, row 19 — 19. D-144, D-145, D-451: the pointers to D-774 and D-773; D-144 has 13 words left for two tasks, so its pointer may stand in *Relations* alone — D-144

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-451: `foundations/decisions.md:14971-14990`
- D-481: `foundations/decisions.md:15223-15281`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:28-32 — To do, point 1, the rules of the branches

1. Każde z siedmiu drzew dostaje jedną gałąź, która nie jest liczbą, na końcu swojego rzędu w danych (`BRANCHES` w `src/browser/sim/data/skills.ts`): gałęzie drzewa stoją tam według rzędów i trzyma to test (`tests/sim/tiers.test.mjs`), więc w ognisku, walce bronią, Wyczuciu i Odnowie nowa gałąź staje przed gałęzią rzędu 5 albo 6. Definicje siedmiu gałęzi stoją w nowym pliku danych, bo w `skills.ts` nie ma na nie miejsca (punkt 18). Każda ma jeden stopień, cenę 3 i rząd od poziomu 4 (Q8 a):

   | Drzewo | Gałąź | Co daje | Opis na ekranie |
   |---|---|---|---|
   | „Wytwarzanie ogniska” | „Rozbiórka” | czynność „Rozbierz — ognisko” (punkt 2) | „Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki” |

#### task.md:38-38 — To do, point 1, „Wielka odnowa”

   | „Rzucanie czaru Odnowa” | „Wielka odnowa” | czynność „Wielka odnowa” (punkt 13) | „Jeden długi czar naprawia naraz broń i tarczę, najwyżej do połowy zużycia” |

#### task.md:188-188 — To do, point 6, „Rzucanie czaru Odnowa”

   | Rzucanie czaru Odnowa | 5, 15, 35, 80, 140, **220, 325** | 7 / 11 | 64 % | 35 |

#### task.md:216-225 — To do, point 13

13. „Wielka odnowa” (Q1 a, granica: Q12 a) — zwykła czynność postaci, czar bez celu do wyboru:
   - Naprawia naraz broń w ręce głównej i tarczę w drugiej ręce. Trwa **40 minut gry** i kosztuje **30 energii natury**. Wystarczy, że jedna z tych dwóch rzeczy tego potrzebuje; druga zostaje wtedy bez zmiany.
   - Granica: naprawiona rzecz ma na końcu **zużytą połowę ciosów, które znosi jej egzemplarz, w dół**. Tarcza na 20 ciosów, która zniosła 17, ma po niej 10, a włócznia na 15 z 12 zużytymi ma 7. Rzeczy zużytej w połowie albo mniej czar nie rusza, więc powtarzanie go niczego nie dodaje.
   - Czego nie naprawia: ubrań (łata je rzemieślnik), narzędzi i rzeczy z pasa, rzeczy w plecaku i w skrzynce (D-451) ani patyka. Bronią jest tu każda broń, którą gra trzyma w egzemplarzach: tłuk, kamienny nóż, nóż z kła i włócznia. Zaklęta rzecz naprawia się jak każda inna.
   - Powody odmowy, w tej kolejności: „nic do naprawy” (jest dziś; w rękach nie ma ani takiej broni, ani tarczy), „zużycie poniżej połowy” (nowy; żadna z nich nie zużyła więcej niż połowę), „brak energii natury: {ma} z {trzeba}” (jest dziś).
   - Przerwanie: punkt 16.
   - „Głębsza odnowa” i „Szybka odnowa” jej nie zmieniają: dotyczą „Odnów”.
   - Rozwija „Rzucanie czaru Odnowa”: jedna skończona czynność to jedna wprawa, także gdy naprawiła dwie rzeczy (D-193).
   - Słowo stanu czynności w danych: „Odnawia broń i tarczę”; „Teraz” pokazuje zdanie reguły, jak przy każdej zwykłej czynności. Opis czynności: „Długi czar, który naprawia naraz broń i tarczę w rękach postaci, ale tylko do połowy zużycia.”
   - Miejsce w wyborze czynności: grupa „Czary”, zaraz za „Odnów”. Kolejność grupy razem z zadaniem 8: „Otul”, „Wyczuj”, „Przywołaj”, „Odnów”, „Wielka odnowa”, a po niej cztery czynności „Zaklnij”. Cena stoi przy nazwie: „Wielka odnowa (30 energii natury)” (D-363). Do Wiedzy wchodzi razem ze swoim drzewem (D-195).

#### task.md:316-320 — To do, point 16

16. Długa czynność, którą przerywa napaść — wspólny wzór dla „Wielkiej odnowy” i dla zaklinania (zadanie 8):
   - Skutek przychodzi w całości w ostatniej minucie. W trakcie nie ma części skutku ani pamięci o postępie.
   - Cena — energia natury i wszystko, co czynność zużywa — odchodzi razem ze skutkiem, w tej samej minucie. Na początku gra sprawdza tylko, czy postać ją ma.
   - Napaść przerywa czynność: przepada czas, a cena zostaje u postaci (D-71, D-140). Po walce program wybiera od nowa, a czynność zaczyna się od zera.
   - Ciało przez cały czas stygnie i głodnieje. Czterdzieści minut to 24 punkty sytości, a na mapie z mrozem dłużej, niż postać bez ubrania i bez ognia wytrzyma bez marznięcia (33 minuty w Lesie — głębiej, 23 na Pustkowiu). Spokojne miejsce to więc czas po walce i ciepło.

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
