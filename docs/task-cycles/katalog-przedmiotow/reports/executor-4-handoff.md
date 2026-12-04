# Handoff — executor of slice 4 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `7c0d9e39`; the head now: `7c0d9e39c9b82019471b9e619a04bf45e3153c2c`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 4 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 4 — The tests of the simulation and the reference programs name the three verbs with their targets (second part)

- **Goal:** As in Slice 3, every program these files build with `eat`, `feedCampfire` or `lightItem` names its target — „Zjedz — Jagoda”, „Zasil — Patyk”, „Zapal — Patyk” — and each case checks what it checked; `tests/sim/craft-and-tend.test.mjs` prices „Zjedz” by its target, as Slice 1 made it. The reference programs of `tests/sim/reference-programs.mjs` keep their rules, each of the three with the item it acted on before as its target, so that the balance instrument measures the same programs; the tests of `tests/balance/` that read them pass again. A file that needed no change is reported. Five more test files read `tests/sim/reference-programs.mjs` and fail since Slice 1 until it names the targets; this slice makes them pass again: `tests/sim/dead-zone-program.test.mjs`, `tests/sim/first-map-balance.test.mjs`, `tests/sim/new-account-first-pass.test.mjs`, `tests/sim/weapon-wear-runs.test.mjs` and `tests/view/maps-record.test.mjs`. They are no files of *Change*. `tests/sim/acceptance.test.mjs`, which Slice 1 left failing until Slice 3, fails only through `tests/sim/reference-programs.mjs` too; this slice makes it pass again.
- **Change:** `tests/sim/loop.test.mjs` · `tests/sim/trip.test.mjs` · `tests/sim/run-record.test.mjs` · `tests/sim/judging.test.mjs` · `tests/sim/judging-record.test.mjs` · `tests/sim/content-revision.test.mjs` · `tests/sim/craft-and-tend.test.mjs` · `tests/sim/reference-programs.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:44-44` To do · Foundation entries, row 2 · `foundations/decisions.md:8689-8710` D-443 · `foundations/decisions.md:10695-10711` D-363 · `foundations/decisions.md:12952-12966` D-427 · `foundations/invariants.md:1438-1447` instrument-game-agreement · `foundations/part_map.md:34-65` simulation · `foundations/part_map.md:128-138` balance-tools · `tests/sim/loop.test.mjs:1-60`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/sim/trip.test.mjs` · `npm test -- tests/sim/run-record.test.mjs` · `npm test -- tests/sim/judging.test.mjs` · `npm test -- tests/sim/judging-record.test.mjs` · `npm test -- tests/sim/content-revision.test.mjs` · `npm test -- tests/sim/craft-and-tend.test.mjs` · `npm test -- tests/sim/first-map-balance.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/balance/engine.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/sim/dead-zone-program.test.mjs` · `npm test -- tests/sim/new-account-first-pass.test.mjs` · `npm test -- tests/sim/weapon-wear-runs.test.mjs` · `npm test -- tests/view/maps-record.test.mjs` · `npm test -- tests/sim/acceptance.test.mjs`
- **Depends on:** Slice 3

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Noszona odzież spowalnia wychładzanie ciała.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 2. D-380, D-310, D-363 — „Zjedz”, „Zasil” and „Zapal” with a target: their refusals in the words of Choice C3 (in place of „brak opału: patyk” and the former labels, also in D-310's examples and *Verification*) and their price from the target as Choice C2 gives it (in place of the clause of D-363 that names the first item the data marks for a use, and its *Verification* „1 jagoda” for eating, the first food of the data) | decision (changed) | *Decisions in play* (task 198, 199); task point 5; Choices C1, C2, C3 | Slice 1 |
  - written as: D-380, D-310, D-363

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:44-44` To do

5. Trzy dawne czynności — „Zjedz — jagoda”, „Zasil — ognisko” i „Zapal — patyk” — stają się czasownikami z celem, którego cele wynikają z właściwości przedmiotów w danych gry (D-443): jedzenia, opału i rzeczy do zapalenia, tak że każde nowe jedzenie, opał i rzecz do zapalenia jest celem samą zmianą danych; razem z nimi zmieniają się decyzje, które je nazywają (*Decisions in play*). „Szybki posiłek” i „Szybka ręka” działają na przepisaną czynność z każdym jej celem (pytanie Q4). „Zapal — ognisko” zostaje osobnym rodzajem, bo ognisko nie jest przedmiotem (`src/browser/sim/data/campfire.ts`: „The campfire is no item of the backpack.”), tak jak „Idź — ognisko” obok „Idź — {rzecz}”. Cel pisze się tak, jak wybór celu pisze go dziś, wielką literą (`src/browser/view/item-target-pick.ts`, `targetName`), np. „Zjedz — Jagoda”, „Zasil — Szczapa”. Odmowa przepisanej czynności idzie za wzorem czasownika z celem z D-380: powód stanu przed brakiem („tu nie płonie ognisko”), a brak celu w plecaku — „brakuje 1 × {rzecz}” zamiast „brak opału: patyk”. Skutki „Oszczędnego dorzucania” i „Mocniejszego zwoju” działają już na każdy opał i każdy przedmiot leczący (`src/browser/sim/run.ts`, dorzucanie; `src/browser/sim/skills.ts`, `healingOf`), ale ich opisy nazywają patyk i opatrunek — „Dłuższe palenie po dorzuceniu patyka” z podglądem od 20 minut patyka i „Opatrunek leczy więcej.” (`src/browser/sim/data/skills.ts`) — więc cykl poprawia te opisy i podgląd tak, żeby mówiły prawdę przy szczapach i okładzie. Zestaw zwykłych czynności się zmienia, więc wersja zapisanego stanu gry rośnie (`guidelines/coding-saved-game.md`; D-206), a programy wzorcowe przyrządu balansu (`tests/sim/reference-programs.mjs`) i programy testów cykl przepisuje na nowe czynności w kodzie. Wciąganie programów z poprzedniego zapisu (D-401) przekłada dawną czynność na nową z tym samym przedmiotem jako celem — „Zjedz — jagoda” na „Zjedz — Jagoda”, „Zasil — ognisko” na „Zasil — Patyk”, „Zapal — patyk” na „Zapal — Patyk” — i dopiero potem sprawdza program sprawdzeniem edytora, jak dziś (pytanie Q9): tabelę przekładu w czytniku programów (`src/browser/sim/previous-programs.ts`) wnosi zadanie 9 z wierszem „Uderz — patyk”, a to zadanie dopisuje do niej swoje trzy wiersze, z testami; zmieniają się D-401 i zdanie sprawdzenia D-443 (*Decisions in play*).

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-443: `foundations/decisions.md:8840-8866`
- D-363: `foundations/decisions.md:10862-10877`
- D-427: `foundations/decisions.md:13141-13154`
- instrument-game-agreement: `foundations/invariants.md:1438-1446`
- simulation: `foundations/part_map.md:34-65`
- balance-tools: `foundations/part_map.md:128-138`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-balance-instrument.md` (whole)
- `tests/sim/loop.test.mjs:1-60`

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-4/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-4-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
