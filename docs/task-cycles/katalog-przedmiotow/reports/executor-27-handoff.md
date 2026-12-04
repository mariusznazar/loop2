# Handoff — executor of slice 27 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `d48391f7`; the head now: `d48391f70b649215e1f63d876dfab9b1c752393f`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 27 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 27 — The branches „Oszczędne dorzucanie” and „Mocniejszy zwój” speak of every fuel and every healing

- **Goal:** The words of the two branches tell the truth with firewood and the poultice (Choice C20), as D-379 says their effects (Foundation entries row 6): „Oszczędne dorzucanie” reads „Dłuższe palenie każdego dorzuconego opału” and its preview counts the minutes it adds, from 0 („min dodatkowego palenia”, base 0, step 5), and „Mocniejszy zwój” reads „Leczenie przedmiotem leczy więcej.” and its preview counts the health it adds, from 0 („dodatkowego zdrowia”, base 0, step 5), as the previews of „Mocne wiązanie” and „Sprawne ręce” count from 0; neither names one item. The tests that quote the former words follow, and each case checks what it checked.
- **Change:** `src/browser/sim/data/skills.ts` · `tests/view/character-skills.test.mjs` · `tests/sim/tending.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:44-44` To do · Foundation entries, row 6 · `foundations/decisions.md:7784-7835` D-379 · `foundations/decisions.md:7657-7695` D-199 · `foundations/part_map.md:3-65` browser-view, simulation · `tests/view/character-skills.test.mjs:240-340`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/sim/tending.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 26

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Odzież zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych i znika z miejsca wyposażenia, a licznik trwa z przejścia na przejście i jest liczbą sztuki.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 6. D-379 — „Szybki posiłek” on „Zjedz” with every food and „Szybka ręka” on „Zapal — ognisko” and „Zapal” with every thing to light; „Mocniejszy zwój” +5 health from every item that heals; its *Verification* naming the spear among the items of „Mocne wiązanie” and the new items of the tree among those of „Sprawne ręce” | decision (changed) | Settlements row 9; *Decisions in play* (task 202); Choice C15 | Slices 1, 27 |
  - written as: D-379

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:44-44` To do

5. Trzy dawne czynności — „Zjedz — jagoda”, „Zasil — ognisko” i „Zapal — patyk” — stają się czasownikami z celem, którego cele wynikają z właściwości przedmiotów w danych gry (D-443): jedzenia, opału i rzeczy do zapalenia, tak że każde nowe jedzenie, opał i rzecz do zapalenia jest celem samą zmianą danych; razem z nimi zmieniają się decyzje, które je nazywają (*Decisions in play*). „Szybki posiłek” i „Szybka ręka” działają na przepisaną czynność z każdym jej celem (pytanie Q4). „Zapal — ognisko” zostaje osobnym rodzajem, bo ognisko nie jest przedmiotem (`src/browser/sim/data/campfire.ts`: „The campfire is no item of the backpack.”), tak jak „Idź — ognisko” obok „Idź — {rzecz}”. Cel pisze się tak, jak wybór celu pisze go dziś, wielką literą (`src/browser/view/item-target-pick.ts`, `targetName`), np. „Zjedz — Jagoda”, „Zasil — Szczapa”. Odmowa przepisanej czynności idzie za wzorem czasownika z celem z D-380: powód stanu przed brakiem („tu nie płonie ognisko”), a brak celu w plecaku — „brakuje 1 × {rzecz}” zamiast „brak opału: patyk”. Skutki „Oszczędnego dorzucania” i „Mocniejszego zwoju” działają już na każdy opał i każdy przedmiot leczący (`src/browser/sim/run.ts`, dorzucanie; `src/browser/sim/skills.ts`, `healingOf`), ale ich opisy nazywają patyk i opatrunek — „Dłuższe palenie po dorzuceniu patyka” z podglądem od 20 minut patyka i „Opatrunek leczy więcej.” (`src/browser/sim/data/skills.ts`) — więc cykl poprawia te opisy i podgląd tak, żeby mówiły prawdę przy szczapach i okładzie. Zestaw zwykłych czynności się zmienia, więc wersja zapisanego stanu gry rośnie (`guidelines/coding-saved-game.md`; D-206), a programy wzorcowe przyrządu balansu (`tests/sim/reference-programs.mjs`) i programy testów cykl przepisuje na nowe czynności w kodzie. Wciąganie programów z poprzedniego zapisu (D-401) przekłada dawną czynność na nową z tym samym przedmiotem jako celem — „Zjedz — jagoda” na „Zjedz — Jagoda”, „Zasil — ognisko” na „Zasil — Patyk”, „Zapal — patyk” na „Zapal — Patyk” — i dopiero potem sprawdza program sprawdzeniem edytora, jak dziś (pytanie Q9): tabelę przekładu w czytniku programów (`src/browser/sim/previous-programs.ts`) wnosi zadanie 9 z wierszem „Uderz — patyk”, a to zadanie dopisuje do niej swoje trzy wiersze, z testami; zmieniają się D-401 i zdanie sprawdzenia D-443 (*Decisions in play*).

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-379: `foundations/decisions.md:7875-7937`
- D-199: `foundations/decisions.md:7748-7785`
- browser-view: `foundations/part_map.md:3-32`
- simulation: `foundations/part_map.md:34-65`

Files:

- `guidelines/styleguide-browser-view.md` (whole)
- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-content-data.md` (whole)
- `tests/view/character-skills.test.mjs:240-340`

## State at the dispatch

- The catalog's items, the loot, clothing and the shield are in the game since slices 14 to 26.
- View tests that fail since earlier slices added items (`gear-editor`, `gear-rule-panel`, `program-editor`, `repair-pick`) and tests of the simulation (`gear-state`, `gear-wear`, `gear-combat-wear`, `combat`, `pressure`, `actions`) belong to later slices; report any of them that fails for you with its result on your base.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-27/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-27-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
