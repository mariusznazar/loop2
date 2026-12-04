# Handoff — executor of slice 15 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `215ba013`; the head now: `215ba013d7b413aa0f568993d769a3528e6f77ba`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 15 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 15 — Mushrooms and herbs lie on Las — wataha, Zbocze and Las — jar

- **Goal:** The maps `forestPack` (Las — wataha), `slope` (Zbocze) and `forestRavine` (Las — jar) each hold mushrooms and herbs, appended at the end of their lists of resources (Choice C18), each with a density, a stock per tile and minutes to renew one piece that this slice chooses and its report names; no other map changes — Skraj lasu, Las, Las — głębiej and Las — matecznik keep their resources (D-398, D-388), and the rungs keep what their openers have. A test checks, from the data, that the three maps hold both resources and the other maps none, without expecting their numbers (D-449); the layout of each seed of the three maps changes, which D-449 allows, and the tests of map-run layout, repeatability and first exploration still pass. The card of each of the three maps shows the two resources as it shows the others, and the mage stays where it stands at „Zbierz” with them (Foundation entries row 8).
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/catalog-maps.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:43-43` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:68-73` Questions to settle · `.runs/task-cycles/katalog-przedmiotow/task.md:166-167` Context · Foundation entries, row 8 · `foundations/decisions.md:6269-6283` D-449 · `foundations/decisions.md:6185-6201` D-398 · `foundations/decisions.md:6152-6170` D-388 · `foundations/decisions.md:6284-6300` D-464 · `foundations/decisions.md:10954-10978` D-333 · `foundations/invariants.md:397-407` map-run-layout · `foundations/invariants.md:165-175` map-run-repeatability · `foundations/invariants.md:1348-1367` first-map-stock, first-map-balance · `foundations/invariants.md:1388-1397` first-exploration-discovery · `foundations/part_map.md:34-65` simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/catalog-maps.test.mjs` (written first) · `npm test -- tests/sim/layout.test.mjs` · `npm test -- tests/sim/map-card.test.mjs` · `npm test -- tests/invariants/test_map_run_layout.py` · `npm test -- tests/invariants/test_map_run_repeatability.py` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/view/map-lines.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py`
- **Depends on:** Slice 14

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać — na kafelku jej miejsca i w liczbach nad wyborem zajętego miejsca — a wiersz wyposażenia na ekranie przejścia wymienia tylko rękę i kieszenie.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 8. D-290, D-318 — „Zapal” and „Zasil” in the group Ogień after „Zapal — ognisko”, „Zjedz” first in Żywność i walka; the mage to the campfire at „Zasil” with every fuel, standing where it stands at „Zapal” and „Zjedz” with an item as the target and at „Zbierz” and „Obchód” with mushrooms or herbs as with fibre; D-290's *Verification* naming the knives and the spear among the targets of „Uderz” | decision (changed) | *Decisions in play* (task 200, 209); Choices C1, C5, C18 | Slices 1, 11, 28 |
  - written as: D-290, D-318

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:43-43` To do

4. Grzyby i zioła leżą — oba — na każdej z trzech map, których surowców nie nazywa żadna decyzja: Las — wataha, Zbocze i Las — jar (pytanie Q2); Las — matecznik ich nie dostaje; surowce Skraju lasu, Lasu i Lasu — głębiej zostają bez zmian (D-398, D-388), a gęstość, zapas na kafelku i czas odnowienia nowych surowców ustala cykl (D-449).

### `.runs/task-cycles/katalog-przedmiotow/task.md:68-73` Questions to settle

- Q2. Skąd gracz bierze nowe przedmioty, które się zbiera — na których mapach leżą?
  - Answer: droga a — tylko na mapach, których surowców nie nazywa żadna decyzja: Las — wataha, Zbocze i Las — jar; Skraj lasu zostaje bez zmian w każdej drodze. Koszt, który pytanie podało: „gracz spotyka nowe przedmioty zbierane dopiero od watahy i Zbocza; przedmioty wytwarzane z patyków, jagód, mchu, włókna i kamienia są dostępne wcześniej”; koszt cofnięcia mały. Część faktów rozstrzyga cytat z fundamentu: surowce Skraju lasu, Lasu i Lasu — głębiej są wymaganiami gry, surowce map dodanych później nie są — D-398: „Its resources are sticks, with density 1, a stock of 12 per tile and one piece renewed in 30 game minutes, and berries, with density 1, a stock of 8 per tile and one piece renewed in 40 game minutes, and it has no moss and no fiber. These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect.”; D-388: „The resources of both maps, each with its density, its stock per tile and the game minutes to renew one piece, are: sticks 0.7, 12 and 30; berries 0.5, 8 and 40; moss 0.4, 6 and 60; fiber 0.4, 6 and 60. These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect.”; D-449, *Verification*, „complies”: „the resources of a new map set by the change as its check needs them, with no decision or invariant naming them and no test expecting them”.
  - Not chosen:
    - b) także na Lesie i Lesie — głębiej, ze zmianą D-388 — „zmiana D-388 i testów, które oczekują jej liczb, oraz ponowne sprawdzenie, że stopnie dalej stoją w kolejności rosnącej trudności (D-448)”; koszt cofnięcia średni.
    - c) bez nowych surowców na mapach — „zbieranie zostaje przy tych samych pięciu surowcach, więc nowe przedmioty nie dają powodu, żeby iść na inną mapę po surowiec”; koszt cofnięcia mały.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, pakiet rundy, część 2, pozycja 18 (`katalog-przedmiotow.md`, tura 17): „18 a”; cytaty: `foundations/decisions.md` przy 71cb1f1c (sha256 d200a20685e0), D-398 i D-388 pierwszy akapit, D-449 *Verification*.

### `.runs/task-cycles/katalog-przedmiotow/task.md:166-167` Context

- Niezmiennik `first-map-balance` pilnuje Skraju lasu własnym testem w `npm test`, programami, które test nazywa; Skraj lasu nie ma mchu ani włókna (D-398).
- Stopień drabiny nie może wnieść surowca, którego nie ma mapa, która go otwiera (`src/browser/sim/data/maps.ts`, błąd „gives the resource … which its opener lacks”), więc nowy surowiec leży na mapie zapisanej w całości, a stopnie go dziedziczą.

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-449: `foundations/decisions.md:6269-6282`
- D-398: `foundations/decisions.md:6185-6200`
- D-388: `foundations/decisions.md:6152-6169`
- D-464: `foundations/decisions.md:6284-6299`
- D-333: `foundations/decisions.md:11125-11148`
- map-run-layout: `foundations/invariants.md:397-406`
- map-run-repeatability: `foundations/invariants.md:165-174`
- first-map-stock: `foundations/invariants.md:1348-1356`
- first-map-balance: `foundations/invariants.md:1358-1366`
- first-exploration-discovery: `foundations/invariants.md:1388-1396`
- simulation: `foundations/part_map.md:34-65`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-content-data.md` (whole)

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-15/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-15-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
