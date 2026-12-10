# Handoff: executor of slice 3

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-3/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-3-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 3 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step (D-492 to D-498, the term `tier`), slice 1 (`1bc8455a`: the field `tier` at every branch, `tierReached` in `src/browser/sim/skills.ts`, the new thresholds) and slice 2 (`42c51cdf`: the five cheaper-spell branches, `energyPrice`).
- `tests/sim/tiers.test.mjs` is in your Change: besides gaining your branches in its table of tiers, mend its broken quotations — run `python -B .the-way/elements/common/foundation_check.py` **after** staging or committing your files, since it reads only files git tracks, and read its lines for that file.
- The numbers of your six branches are in D-379's second paragraph; their tiers in D-496.
- Your Change alters what a user sees: walk it, and run the product for the walk as `.the-way/task-cycle/change/walkthrough.md` gives. A new character knows no tree, so compose a game state with the practice you need, as `.claude/skills/loop2-play/SKILL.md`, section „Compose a game state”, gives.
- Every scratch file you make stands in your directory `.runs/executor-3/`, never in a scratch directory of a session or in the main checkout. Write your report file yourself at the path above: it is the input of the cycle's scripts, which is the case a general note against report files leaves open.

## Your section of the plan (word for word)

### Slice 3 — the six other new branches outside combat

- **Goal:** „Czujny krok”, „Zwinne palce”, „Szybkie dorzucanie”, „Pożywny posiłek”, „Trwała otulina”
  and „Szybka odnowa” stand in the data with the tier, prices, amount, description and preview To do 1
  gives (ids `waryStep`, `nimbleFingers`, `quickFeeding`, `nourishingMeal`, `enduringWrap`,
  `quickRenew`). Five use kinds of effect the game has (a shorter action, more minutes of Otulina), each
  shortened action lasting at least one game minute (D-374). „Pożywny posiłek” has a new kind of effect
  `nourishment`: „Zjedz” gives the satiety of the food's data raised by the branch's amount for each
  bought rank, still never above the starting satiety. After this slice every tree has its new branches
  but Walka, Kopanie and Unik (Slices 4 and 5). Written first: the new
  `tests/sim/deeper-branches.test.mjs`. Follow the lists and counts of branches in
  `tests/sim/spells-data.test.mjs`, `tests/view/spell-trees.test.mjs`,
  `tests/view/knowledge-lines.test.mjs`, `tests/view/knowledge-screen.test.mjs` and
  `tests/view/character-screen.test.mjs`. Walk in the running game: the new branches on Postać and
  Wiedza.
  `python -B .the-way/elements/common/foundation_check.py` reports broken quotations in `tests/sim/tiers.test.mjs` (slice 1's file): quotations that do not begin a sentence of D-495 or D-496, and one of D-494 that stands in no binding sentence. Mend them here, quoting words that begin a sentence of the entry; the test's table of tiers gains your branches.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/run.ts` ·
  `tests/sim/deeper-branches.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/view/spell-trees.test.mjs` ·
  `tests/view/knowledge-lines.test.mjs` · `tests/view/knowledge-screen.test.mjs` ·
  `tests/view/character-screen.test.mjs` ·
  `tests/sim/tiers.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:29-45` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:66-70` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:83-85` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:91-91` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-95` To do ·
  Foundation entries, row 5 · `foundations/decisions.md:6822-6851` D-387 · `foundations/decisions.md:7927-7942` D-374 ·
  `foundations/decisions.md:7974-8036` D-379 · `foundations/invariants.md:968-977` action-duration-minimum ·
  `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `tests/view/character-screen.test.mjs:1-60` · `tests/view/character-screen.test.mjs:720-760` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/deeper-branches.test.mjs` first ·
  `npm test -- tests/sim/deeper-branches.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` ·
  `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/eating-time.test.mjs` ·
  `npm test -- tests/sim/otulina.test.mjs` · `npm test -- tests/sim/sense-renew.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/view/knowledge-lines.test.mjs` ·
  `npm test -- tests/view/knowledge-screen.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, row 5

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Treść czternastu pogłębionych drzew i rzędy „Wytwarzania prostych narzędzi” — progi, rzędy, gałęzie, stopnie, ceny i skutki, z czterema nowymi rodzajami skutku — jak w punkcie 1 *To do*, a liczby „Kontry” i „Zwinnego odskoku” takie, jakie dobierze cykl według punktu 14. — entries: D-379, D-495, D-496, D-497, D-498

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-387: `foundations/decisions.md:6830-6859`
- D-374: `foundations/decisions.md:7945-7960`
- D-379: `foundations/decisions.md:7992-8054`
- D-495: `foundations/decisions.md:8173-8191`
- D-496: `foundations/decisions.md:8192-8207`
- D-497: `foundations/decisions.md:8208-8224`
- D-498: `foundations/decisions.md:8225-8239`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 5: D-379, D-495, D-496, D-497, D-498 (D-379 split: effects and prices of today's and six new branches; curves; tier levels; cheaper spells; „Parowanie”, „Podcięcie”, „Kontra”)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:29-45`

1. Czternaście drzew gry — wszystkie poza „Wytwarzaniem prostych narzędzi” (Q4) — dostaje nowe progi wprawy po dzisiejszych, rzędy i nowe gałęzie-liczby (Q1, Q3), tak że punkty ze wszystkich poziomów kupują od 63 do 71 % drzewa, około dwóch trzecich (Q2), a skutki i ceny dzisiejszych gałęzi zostają, jakie są (Q5), poza „Zwinnym odskokiem”, którego liczby, razem z liczbami „Kontry”, dobiera cykl według punktu 14. Treść drzew, przyjęta przez człowieka (Q11: 11.1 a, 11.2 b, 11.3 a), stoi niżej. Jak czytać: „progi” to wprawa, przy której postać dostaje poziom i punkt, najpierw dzisiejsze, po średniku nowe; „od poziomu n (x wprawy)” to rząd gałęzi i wprawa, od której postać ma ten poziom (poziom to liczba przekroczonych progów + 1); ceny to ceny kolejnych stopni; „(dziś)” oznacza gałąź, która jest w grze, ze skutkiem i cenami bez zmiany, a „dziś od poziomu n” — poziom, od którego dziś starcza na nią punktów; „opis” i „podgląd” nowej gałęzi to jej opis z danych i jej linia „teraz → po kupnie” (D-199).
   - **Eksploracja** — progi 15, 45, 100, 200; 340, 540, 820 → 7 punktów, drzewo kosztuje 11 → 64 %.
     - od poziomu 1: „Wprawny krok” (dziś) — ceny 1, 1, 1 — −3 min eksploracji na stopień.
     - od poziomu 2 (15 wprawy): „Długi krok” (dziś) — ceny 1, 1, 2 — −2 min każdego kroku między polami na stopień.
     - od poziomu 5 (200 wprawy): „Zwiad” (dziś, dziś od poziomu 4) — cena 3 — odkrywa też sąsiednie pola.
     - od poziomu 7 (540 wprawy): „Czujny krok” (nowa) — cena 1 — −4 min eksploracji; opis „Jeszcze krótsza eksploracja”; podgląd „0 → 4 min skrócenia”.
   - **Zbieranie małych przedmiotów** — progi 30, 80, 160, 280, 450; 680, 980 → 7 punktów, drzewo 11 → 64 %.
     - od poziomu 1: „Wprawne oko” (dziś) — ceny 1, 1, 1 — +5 punktów procentowych szansy zebrania.
     - od poziomu 4 (160 wprawy): „Pełna garść” (dziś) — cena 3 — 2 sztuki zamiast 1; „Obchód” (dziś) — cena 3.
     - od poziomu 6 (450 wprawy): „Zwinne palce” (nowa) — ceny 1, 1 — −2 min „Zbierz” na stopień (10 → 8 → 6 min); opis „Krótsze zbieranie”; podgląd „10 min → 8 min”.
   - **Wytwarzanie ogniska** — progi 20, 55, 110, 190; 300, 450, 650 → 7 punktów, drzewo 11 → 64 %.
     - od poziomu 1: „Oszczędne dorzucanie” (dziś) — ceny 1, 1, 2 — +5 min palenia każdej dorzuconej sztuki.
     - od poziomu 2 (20 wprawy): „Zgrabna konstrukcja” (dziś) — ceny 1, 2, 2 — −5 min wytwarzania ogniska.
     - od poziomu 6 (300 wprawy): „Szybkie dorzucanie” (nowa) — ceny 1, 1 — −2 min „Zasil” na stopień (5 → 3 → 1 min); opis „Krótsze dorzucanie do ogniska”; podgląd „5 min → 3 min”.
   - **Jedzenie** — progi 15, 40, 80; 140, 230 → 5 punktów, drzewo 7 → 71 %.
     - od poziomu 1: „Szybki posiłek” (dziś) — ceny 1, 1, 1 — −1 min „Zjedz”.
     - od poziomu 4 (80 wprawy): „Pożywny posiłek” (nowa) — ceny 2, 2 — +5 punktów procentowych sytości z każdego zjedzonego jedzenia na stopień (jagoda 25 → 30 → 35 %); opis „Jedzenie syci bardziej”; podgląd „0 → 5 % sytości więcej”; rodzaj skutku „pożywniejsze jedzenie” (niżej).

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:66-70`

   - **Rzucanie czaru Otulina** — progi 5, 15, 35; 80, 140, 220 → 6 punktów, drzewo 9 → 67 %.
     - od poziomu 1: „Dłuższa otulina” (dziś) — ceny 1, 1 — +20 min Otuliny.
     - od poziomu 2 (5 wprawy): „Tańsza otulina” (dziś) — ceny 1, 1 — −5 energii natury „Otul”.
     - od poziomu 4 (35 wprawy): „Druga skóra” (dziś) — cena 3.
     - od poziomu 6 (140 wprawy): „Trwała otulina” (nowa) — cena 2 — +30 min Otuliny; opis „Otulina trwa jeszcze dłużej”; podgląd „0 → 30 min dłużej”. Przy „Drugiej skórze”, przy której Otulina nie mija z czasem, nic nie daje — to wybór między dwiema drogami w drzewie.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:83-85`

   - **Rzucanie czaru Odnowa** — progi 5, 15, 35; 80, 140 → 5 punktów, drzewo 8 → 63 %.
     - od poziomu 1: „Głębsza odnowa” (dziś) — ceny 1, 1, 1 — +2 ciosy cofnięte.
     - od poziomu 5 (80 wprawy): „Szybka odnowa” (nowa) — ceny 2, 3 — −3 min „Odnów” na stopień (10 → 7 → 4 min); opis „Krótsze rzucanie Odnowy”; podgląd „10 min → 7 min”; skutek, który gra ma (skraca czynność, jak „Szybka ręka” skraca „Zapal”).

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:91-91`

     - „pożywniejsze jedzenie”: „Zjedz” daje sytość z danych jedzenia powiększoną o liczbę „Pożywnego posiłku” za każdy kupiony stopień (11.2 b).

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-95`

2. Każda gałąź każdego drzewa gry, także „Wytwarzania prostych narzędzi”, stoi w rzędzie, który ma poziom umiejętności „od poziomu {n}”; gra odmawia kupna stopnia gałęzi, której rząd stoi wyżej niż poziom umiejętności postaci, tak jak odmawia kupna bez punktów, a poziom bierze się z wprawy, nie z wydanych punktów, więc cofnięcie stopnia nigdy nie zamyka innej gałęzi (Q1). Przyrząd balansu kupuje postaci budowanej dla mapy gałęzie przez tę samą funkcję gry, więc reguła działa w pomiarze bez zmiany przyrządu. W danych gałęzie każdego drzewa stoją rzędami od najniższego, a w rzędzie w dzisiejszej kolejności, z nową gałęzią za dzisiejszymi; ekrany Postać i Wiedza i przyrząd czytają gałęzie w tej kolejności, a z dzisiejszych przesuwa się tylko „Ucisk” przed „Szybkie gojenie”, co nie zmienia zakupów przyrządu (żaden program wzorcowy nie potrzebuje dwóch gałęzi „Opatrywania”). Gałąź, która działa na czynność innej gałęzi tego drzewa — „Tańsza zawierucha” na „Zawieruchę”, „Trwała otulina” przy „Drugiej skórze” — da się kupić bez tamtej, jak każdą gałąź jej rzędu: „Kup” jest czynny, podgląd bierze się z danych, a kupiony stopień nic nie daje, dopóki postać nie ma tamtej gałęzi.

## Working copies (word for word from the cycle)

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
