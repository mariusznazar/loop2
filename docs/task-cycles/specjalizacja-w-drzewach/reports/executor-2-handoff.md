# Handoff: executor of slice 2

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-2/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-2-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 2 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step (D-492 to D-498, the term `tier`) and slice 1 (commit `1bc8455a`): every branch in `src/browser/sim/data/skills.ts` has the field `tier`, `tierReached(skills, id)` stands in `src/browser/sim/skills.ts`, `buyBranch` refuses a tier not reached, and the thresholds are the new ones.
- The five new branches are in D-497; their tiers in D-496. A new test of a cheaper spell quotes D-497.
- Your Change alters what a user sees: walk it, and run the product for the walk as `.the-way/task-cycle/change/walkthrough.md` gives. A new character knows no tree, so compose a game state with the practice you need, as `.claude/skills/loop2-play/SKILL.md`, section „Compose a game state”, gives.

## Your section of the plan (word for word)

### Slice 2 — the five branches that make a spell cheaper

- **Goal:** „Tańszy płomyk”, „Tańsza iskra”, „Tańszy podmuch”, „Tańsza zawierucha” and „Tańsze
  wyczucie” stand in the data with the tier, prices, amount, description and preview To do 1 gives, each
  in its tree after the branches of its tier (ids `cheaperFlame`, `cheaperSpark`, `cheaperGust`,
  `cheaperGale`, `cheaperSense`). They have a new kind of effect `spellEnergy` that names the actions it
  makes cheaper; each rank lowers the nature energy of those actions by its amount, never below 0.
  „Tańsza otulina” keeps its own kind `wrapEnergy` (Choice „cheaper spells”). „Tańszy płomyk” lowers
  „Zapal — {rzecz}” and „Zapal — ognisko”, also at a character with „Czysty płomień”; the bare „Zapal”
  still costs 0. One function prices every spell, `energyPrice` of `src/browser/sim/program.ts`, so the
  rule panel, the pick of a target and the fight follow it. A branch that acts on the action of another
  branch („Tańsza zawierucha”) is bought without that branch and then gives nothing (To do 2). Written
  first: the new `tests/sim/cheaper-spells.test.mjs`. Follow the lists of branches in
  `tests/sim/spells-data.test.mjs` and `tests/view/spell-trees.test.mjs`. Walk in the running game: the
  new branches on Postać and Wiedza, and the price of a cheaper spell where the screen of a map run or
  the window of a rule shows it.
  Comments the foundation step left stale: the one in `src/browser/sim/data/skills.ts` saying the spell branches stand „in the order of D-379” (the new spell branches are in D-497), and the one in `src/browser/sim/program.ts` saying no other spell is changed by a branch.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` ·
  `tests/sim/cheaper-spells.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/view/spell-trees.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:29-29` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:46-49` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:71-82` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:89-90` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-95` To do ·
  Foundation entries, row 5 · `foundations/decisions.md:6856-6902` D-63 · `foundations/decisions.md:7604-7653` D-177 ·
  `foundations/decisions.md:7974-8036` D-379 · `foundations/invariants.md:958-967` nature-energy-range ·
  `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/cheaper-spells.test.mjs` first ·
  `npm test -- tests/sim/cheaper-spells.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` ·
  `npm test -- tests/sim/spells-actions.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` ·
  `npm test -- tests/sim/body.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, row 5

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Treść czternastu pogłębionych drzew i rzędy „Wytwarzania prostych narzędzi” — progi, rzędy, gałęzie, stopnie, ceny i skutki, z czterema nowymi rodzajami skutku — jak w punkcie 1 *To do*, a liczby „Kontry” i „Zwinnego odskoku” takie, jakie dobierze cykl według punktu 14. — entries: D-379, D-495, D-496, D-497, D-498

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-63: `foundations/decisions.md:6864-6910`
- D-177: `foundations/decisions.md:7614-7663`
- D-379: `foundations/decisions.md:7992-8054`
- D-495: `foundations/decisions.md:8173-8191`
- D-496: `foundations/decisions.md:8192-8207`
- D-497: `foundations/decisions.md:8208-8224`
- D-498: `foundations/decisions.md:8225-8239`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 5: D-379, D-495, D-496, D-497, D-498 (D-379 split: effects and prices of today's and six new branches; curves; tier levels; cheaper spells; „Parowanie”, „Podcięcie”, „Kontra”)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:29-29`

1. Czternaście drzew gry — wszystkie poza „Wytwarzaniem prostych narzędzi” (Q4) — dostaje nowe progi wprawy po dzisiejszych, rzędy i nowe gałęzie-liczby (Q1, Q3), tak że punkty ze wszystkich poziomów kupują od 63 do 71 % drzewa, około dwóch trzecich (Q2), a skutki i ceny dzisiejszych gałęzi zostają, jakie są (Q5), poza „Zwinnym odskokiem”, którego liczby, razem z liczbami „Kontry”, dobiera cykl według punktu 14. Treść drzew, przyjęta przez człowieka (Q11: 11.1 a, 11.2 b, 11.3 a), stoi niżej. Jak czytać: „progi” to wprawa, przy której postać dostaje poziom i punkt, najpierw dzisiejsze, po średniku nowe; „od poziomu n (x wprawy)” to rząd gałęzi i wprawa, od której postać ma ten poziom (poziom to liczba przekroczonych progów + 1); ceny to ceny kolejnych stopni; „(dziś)” oznacza gałąź, która jest w grze, ze skutkiem i cenami bez zmiany, a „dziś od poziomu n” — poziom, od którego dziś starcza na nią punktów; „opis” i „podgląd” nowej gałęzi to jej opis z danych i jej linia „teraz → po kupnie” (D-199).

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:46-49`

   - **Rzucanie czaru Płomyk** — progi 2, 6, 14; 30, 60 → 5 punktów, drzewo 8 → 63 %.
     - od poziomu 1: „Szybka ręka” (dziś) — ceny 1, 1, 1 — −1 min każdego „Zapal”.
     - od poziomu 4 (14 wprawy): „Czysty płomień” (dziś) — cena 3.
     - od poziomu 5 (30 wprawy): „Tańszy płomyk” (nowa) — ceny 1, 1 — −3 energii natury „Zapal — ognisko” i każdego „Zapal — {rzecz}” na stopień (10 → 7 → 4); opis „Zapalanie kosztuje mniej energii natury”; podgląd „10 energii natury → 7 energii natury”; rodzaj skutku „tańszy czar”.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:71-82`

   - **Rzucanie czaru Iskra** — progi 10, 30, 70; 130, 220 → 5 punktów, drzewo 8 → 63 %.
     - od poziomu 1: „Mocniejsza iskra” (dziś) — ceny 1, 1, 1 — +2 obrażenia Iskrą.
     - od poziomu 4 (70 wprawy): „Tańsza iskra” (nowa) — ceny 1, 1 — −3 energii natury „Iskra” na stopień (10 → 7 → 4); opis „Iskra kosztuje mniej energii natury”; podgląd „10 energii natury → 7 energii natury”; rodzaj skutku „tańszy czar”.
     - od poziomu 5 (130 wprawy): „Rozbłysk” (dziś, dziś od poziomu 4) — cena 3.
   - **Rzucanie czaru Podmuch** — progi 5, 15, 30; 55, 90 → 5 punktów, drzewo 8 → 63 %.
     - od poziomu 1: „Tańszy podmuch” (nowa) — ceny 1, 1 — −5 energii natury „Podmuch” na stopień (20 → 15 → 10); opis „Podmuch kosztuje mniej energii natury”; podgląd „20 energii natury → 15 energii natury”; rodzaj skutku „tańszy czar”.
     - od poziomu 5 (55 wprawy): „Zawierucha” (dziś, dziś od poziomu 4) — cena 3.
     - od poziomu 6 (90 wprawy): „Tańsza zawierucha” (nowa) — ceny 1, 2 — −5 energii natury „Zawierucha” na stopień (30 → 25 → 20); opis „Zawierucha kosztuje mniej energii natury”; podgląd „30 energii natury → 25 energii natury”; rodzaj skutku „tańszy czar”.
   - **Rzucanie czaru Wyczucie** — progi 10, 30, 70; 130, 220, 340 → 6 punktów, drzewo 9 → 67 %.
     - od poziomu 1: „Dalsze wyczucie” (dziś) — ceny 1, 2 — +1 krok promienia.
     - od poziomu 3 (30 wprawy): „Szersze wyczucie” (dziś, dziś od poziomu 2) — ceny 1, 2 — +1 pole odsłonięte naraz.
     - od poziomu 6 (220 wprawy): „Tańsze wyczucie” (nowa) — ceny 1, 2 — −3 energii natury „Wyczuj” na stopień (10 → 7 → 4); opis „Wyczucie kosztuje mniej energii natury”; podgląd „10 energii natury → 7 energii natury”; rodzaj skutku „tańszy czar”.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:89-90`

   - Nowe rodzaje skutku gałęzi w symulacji — reszta nowych gałęzi używa skutków, które gra już ma:
     - „tańszy czar”: każdy stopień obniża energię natury, którą kosztuje czar, o liczbę gałęzi, nigdy poniżej 0, tak jak dziś „Tańsza otulina” obniża „Otul”; gałęzie „Tańszy płomyk”, „Tańsza iskra”, „Tańszy podmuch”, „Tańsza zawierucha” i „Tańsze wyczucie”. „Tańszy płomyk” obniża też „Zapal — ognisko” postaci z „Czystym płomieniem”: D-63 daje jej „the nature energy of ordinary lighting”, czyli cenę bez „Czystego płomienia”, a ta jest już obniżona (cenę liczy jedna funkcja, `energyPrice` w `src/browser/sim/program.ts`); „Zapal” bez celu dalej kosztuje 0.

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
