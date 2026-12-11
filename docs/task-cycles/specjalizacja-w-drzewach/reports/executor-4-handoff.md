# Handoff: executor of slice 4

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-4/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-4-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 4 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step (D-492 to D-498, the term `tier`) and slices 1-3 (tiers and thresholds, the five cheaper-spell branches, six more branches outside combat; head `4addb7e3`).
- „Parowanie” and „Podcięcie” are in D-498, their tiers in D-496; D-144 gives the one waiting reduction with its source. A new test of them quotes D-498 or D-144.
- `tests/sim/tiers.test.mjs` is in your Change: its table of tiers gains your two branches.
- Your Change alters what a user sees: walk it, and run the product for the walk as `.the-way/task-cycle/change/walkthrough.md` gives. A new character knows no tree, so compose a game state with the practice you need, as `.claude/skills/loop2-play/SKILL.md`, section „Compose a game state”, gives.

## Your section of the plan (word for word)

### Slice 4 — „Parowanie” and „Podcięcie”, the weakening after a hit

- **Goal:** „Parowanie” (Walka) and „Podcięcie” (Kopanie) stand in the data as To do 1 gives (ids
  `parry`, `legSweep`), with a new kind of effect `weakening` that names its action; their previews
  decline „obrażenie mniej”, „obrażenia mniej”, „obrażeń mniej” by the value. „Uderz” with a bought
  „Parowanie” and „Kopnij” with a bought „Podcięcie” set the weakening of the creature's next blow, by
  the amount for each rank. The fight holds one waiting reduction together with whether „Odskocz” set
  it: an action that sets a reduction later replaces the waiting one with its source; only a reduction
  of „Odskocz” gives practice of „Unik przed ciosem” when the blow takes it. „Uderz” and „Kopnij” with no
  rank of their branch set nothing and leave the waiting one. Nothing of it enters the saved state.
  Written first: the new `tests/sim/weakening.test.mjs`. Follow the count of branches of „Kopanie” in
  `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs`. Walk in the running
  game: the two branches on Postać and Wiedza, and a fight in which the creature's blow is weaker after
  a hit.
  The table of tiers in `tests/sim/tiers.test.mjs` gains your branches.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/combat.ts` ·
  `src/browser/sim/combat-spells.ts` · `tests/sim/weakening.test.mjs` ·
  `tests/view/knowledge-lines.test.mjs` · `tests/view/knowledge-screen.test.mjs` ·
  `tests/sim/tiers.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:50-55` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:92-92` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:94-94` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:219-219` Context ·
  Foundation entries, row 5 · Foundation entries, row 6 · `foundations/decisions.md:7264-7321` D-144 ·
  `foundations/decisions.md:7467-7486` D-150 · `foundations/decisions.md:7974-8036` D-379 ·
  `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/weakening.test.mjs` first · `npm test -- tests/sim/weakening.test.mjs` ·
  `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` ·
  `npm test -- tests/sim/shield.test.mjs` · `npm test -- tests/sim/skills.test.mjs` ·
  `npm test -- tests/view/knowledge-lines.test.mjs` · `npm test -- tests/view/knowledge-screen.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, row 5 · Foundation entries, row 6

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Treść czternastu pogłębionych drzew i rzędy „Wytwarzania prostych narzędzi” — progi, rzędy, gałęzie, stopnie, ceny i skutki, z czterema nowymi rodzajami skutku — jak w punkcie 1 *To do*, a liczby „Kontry” i „Zwinnego odskoku” takie, jakie dobierze cykl według punktu 14. — entries: D-379, D-495, D-496, D-497, D-498
- row 14 — „Uderz” z kupionym „Parowaniem” i „Kopnij” z kupionym „Podcięciem” ustawiają osłabienie następnego ciosu stworzenia, które nie daje wprawy Uniku, a „Odskocz” z kupioną „Kontrą” zadaje też stworzeniu obrażenia. — entry: D-144
- row 16 — „Kontra” działa tylko u postaci bez tarczy w drugiej ręce: z tarczą „Odskocz” nie zadaje obrażeń, a gracz wybiera między tarczą a „Kontrą”. — entry: D-144

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-144: `foundations/decisions.md:7272-7331`
- D-150: `foundations/decisions.md:7477-7496`
- D-379: `foundations/decisions.md:7992-8054`
- D-495: `foundations/decisions.md:8173-8191`
- D-496: `foundations/decisions.md:8192-8207`
- D-497: `foundations/decisions.md:8208-8224`
- D-498: `foundations/decisions.md:8225-8239`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 5: D-379, D-495, D-496, D-497, D-498 (D-379 split: effects and prices of today's and six new branches; curves; tier levels; cheaper spells; „Parowanie”, „Podcięcie”, „Kontra”)
- Foundation entries, row 6: D-144 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:50-55`

   - **Walka bronią jednoręczną** — progi 15, 40, 100, 300; 550, 870 → 6 punktów, drzewo 9 → 67 %.
     - od poziomu 1: „Mocniejszy cios” (dziś) — ceny 1, 1, 1, 1 — +2 obrażenia ciosu bronią.
     - od poziomu 5 (300 wprawy): „Parowanie” (nowa) — ceny 2, 3 — po ciosie bronią następny cios stworzenia zadaje 2 obrażenia mniej na stopień; opis „Cios bronią osłabia następny cios stworzenia”; podgląd „0 → 2 obrażenia mniej”; rodzaj skutku „osłabienie po trafieniu”.
   - **Kopanie** — progi 10, 30; 60, 105 → 4 punkty, drzewo 6 → 67 %.
     - od poziomu 1: „Cięższy kop” (dziś) — ceny 1, 1 — +1 obrażenie kopnięcia.
     - od poziomu 4 (60 wprawy): „Podcięcie” (nowa) — ceny 2, 2 — po kopnięciu następny cios stworzenia zadaje 2 obrażenia mniej na stopień; opis „Kopnięcie osłabia następny cios stworzenia”; podgląd „0 → 2 obrażenia mniej”; rodzaj skutku „osłabienie po trafieniu”.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:92-92`

     - „osłabienie po trafieniu”: „Uderz” z kupionym „Parowaniem” i „Kopnij” z kupionym „Podcięciem” ustawiają osłabienie następnego ciosu stworzenia o liczbę gałęzi za każdy stopień, tak jak „Odskocz” ustawia swoje (D-144); takie osłabienie nie daje wprawy „Unik przed ciosem”, którą dziś daje każdy cios stworzenia zmniejszony czekającym osłabieniem (*Context*), więc kod odróżnia je od osłabienia ustawionego przez „Odskocz” (11.3 a). Walka trzyma jedno czekające osłabienie (D-144: „sets one pending reduction […]. Another dodge refreshes that reduction”): czynność, która ustawia osłabienie później, zastępuje czekające razem z jego źródłem, więc „Odskocz” po „Uderz” z „Parowaniem” daje przy następnym ciosie wprawę Uniku, a „Uderz” z „Parowaniem” po „Odskocz” jej nie daje i zostawia swoje, mniejsze osłabienie. „Uderz” i „Kopnij” bez kupionego stopnia swojej gałęzi osłabienia nie ustawiają i czekającego nie ruszają.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:94-94`

     - Podglądy nowych gałęzi walki odmieniają jednostkę po wartości, jak każda jednostka, która się odmienia (D-199): „Kontra” bierze formy obrażeń, które gra już ma (`DAMAGE_UNIT` w `src/browser/sim/data/skills.ts`), a „Parowanie” i „Podcięcie” — trzy formy z „mniej” („1 obrażenie mniej”, „2 obrażenia mniej”, „5 obrażeń mniej”). Linię „Zwinnego odskoku”, którą trzyma `tests/view/character-skills.test.mjs` („Zwinny odskok 0/2 — Większa redukcja obrażeń kolejnego ciosu · teraz 5 obrażeń → po kupnie 6 obrażeń · cena 1”), zmieniają liczba stopni i cena tej gałęzi — przy punkcie wyjścia „0/1” i „cena 2” — a „teraz → po kupnie” tylko podstawa albo krok jego podglądu. Testy, które dają postaci dwa stopnie „Zwinnego odskoku” (`tests/sim/combat-spells.test.mjs`, `tests/sim/shield.test.mjs`, `tests/sim/skills.test.mjs`), cykl zmienia razem z liczbą stopni tej gałęzi.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:219-219`

- Wprawę „Unik przed ciosem” daje dziś każdy cios stworzenia zmniejszony czekającym osłabieniem, niezależnie od tego, co je ustawiło: `const dodged = Math.min(fight.pendingReduction, creature.strikeDamage) > 0;` i `practice: dodged ? practiced(fight.practice, "dodge") : fight.practice` (`src/browser/sim/combat.ts`, przy 432adf8d); cios zeruje czekające osłabienie, ale unik stworzenia i tura, którą stworzenie traci przez „Zawieruchę”, zostawiają je czekające, więc przed jednym ciosem mogą stanąć dwie czynności, które ustawiają osłabienie — wtedy działa reguła jednego osłabienia z punktu 1 *To do*. Stworzenia mają dziś ciosy po 7, 8 i 12 obrażeń i 24, 36 i 70 zdrowia, a wilk przy zdrowiu poniżej 8 odskakuje zamiast uderzyć (`src/browser/sim/data/creatures.ts`); postać zaczyna ze 100 zdrowia (`src/browser/sim/data/balance.ts`).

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
