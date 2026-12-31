# Handoff — executor of Slice 10

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 10 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-10-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-10/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 10 — a carcass comes into the backpack by the list „Wynieś”

- **Goal:** The wolf and the bear leave their carcass always, after the skin, the fang and the fur, and the fox leaves none. A carcass comes into the backpack only where the list „Wynieś” of the map run names it and the backpack holds fewer of it than the list says; the list is the one frozen at the start of the run, read the same in a manual run, in the earning loop, in the 12 seeds of the judging and in the balance instrument. For that the passing of a minute takes the list as an argument, by default the working entries of `tripPlan.bring` of the program it plays, which the loop, the judging and the instrument already hand over; the manual run hands over its frozen `bringPlan`. Where 5 places are missing the carcass is lost as any loot is; a carcass that the list does not name, or names in a number already held, is left without an event for the chronicle. A game that is past the first beaten wolf or bear gets the carcass, meat and dried meat at its load: a held thing whose only revelation is a beaten animal proves that the animal was beaten. No draw is added, so a run without a carcass on its list is the same as before from the same seed. Beside that, `random.ts` gets one more kind of draw, `dressing`, with a constant of its own and with no user before Slice 11: every existing stream keeps its numbers. How the chronicle says it is Slice 15; the walk is left to Slice 18, since the game shows it wholly only then: To do, 2 and 8.
- **Change:** `src/browser/sim/data/creatures.ts` · `src/browser/sim/loot.ts` · `src/browser/sim/run.ts` · `src/browser/sim/game.ts` · `src/browser/sim/completed-understanding.ts` · `src/browser/sim/random.ts` · `tests/sim/loot.test.mjs` · `tests/sim/completed-understanding.test.mjs` · `tests/sim/catalog-loot-weapons.test.mjs` · `tests/sim/random.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/trip.ts` · `src/browser/sim/judging.ts` · `src/browser/sim/gathering.ts` · `src/browser/sim/loop.ts:340-430` the step of the loop's minute · `balance/engine.mjs:340-380` stepMinute · `docs/task-cycles/tusze-i-mieso/task.md:31-36` To do, 2 · `docs/task-cycles/tusze-i-mieso/task.md:60-60` To do, 8 · `docs/task-cycles/tusze-i-mieso/task.md:67-72` Acceptance criteria · `foundations/decisions.md:8241-8277` D-480 · `foundations/decisions.md:11162-11181` D-179 · `foundations/decisions.md:16250-16275` D-439 · `foundations/decisions.md:6293-6342` D-22 · `foundations/decisions.md:6751-6764` D-388 · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:176-186` simulation-randomness · `foundations/invariants.md:1508-1516` instrument-game-agreement · `foundations/invariants.md:1278-1286` rule-state-from-pick · `foundations/invariants.md:1228-1236` understanding-order · `foundations/invariants.md:1188-1196` catch-up-state · `foundations/part_map.md:37-58` simulation · `foundations/glossary.md:187-192` beaten attack · `foundations/glossary.md:155-160` manual map run · `foundations/glossary.md:334-339` judging
- **Model:** same — one rule has to act alike in the manual run, the loop, the judging and the instrument
- **Risk:** none
- **Checks:** written first, failing: cases in `tests/sim/loot.test.mjs` of a carcass off the list, on it, on it in a number already held and with 4 free places, and of the same run in the manual game; the case of the new stream in `tests/sim/random.test.mjs`, which moves none of the others; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/loot.test.mjs`; `npm test -- tests/sim/completed-understanding.test.mjs`; `npm test -- tests/sim/catalog-loot-weapons.test.mjs`; `npm test -- tests/sim/discovery.test.mjs`; `npm test -- tests/sim/loop.test.mjs`; `npm test -- tests/sim/judging.test.mjs`; `npm test -- tests/sim/random.test.mjs`; `npm test -- tests/balance/agreement.test.mjs`; `npm test -- tests/balance/engine.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 4 and 9 · Foundation entries, rows 7 and 17

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Tusza wpada do plecaka, dopóki jest ich tam mniej, niż mówi lista „Wynieś”. — D-480
- Settlements to record, row 5 — Lis nie zostawia tuszy. — D-480
- Settlements to record, row 14 — Ocena programu, pętla i ręczne przejście czytają listę „Wynieś” od początku przejścia tak samo. — D-439

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — 7. D-480 — D-480 — D-480
- Foundation entries, row 17 — 17. D-439 — D-439 — D-439

## Rows of the plan's *Foundation entries* that your section names

| 7. D-480 | decision | projected entry of the task; Settlements to record, rows 4 and 5 | Slice 10 | entry: D-480
| 17. D-439 | decision | Settlements to record, row 14 | Slices 10, 18 | entry: D-439

## Passages of the task that your *Read* names

### task.md:31-36 To do, 2

2. **Tusze.** Nowe rzeczy „tusza wilka” i „tusza niedźwiedzia”, liczone w sztukach. Pokonany wilk albo niedźwiedź zostawia zawsze jedną. Lis nie zostawia żadnej, więc pierwsze mięso daje wilk na „Las — wataha” albo „Zbocze”, a nie „Las — głębiej”, gdzie napada lis.
   - Tusza wpada do plecaka tylko wtedy, gdy stoi na liście „Wynieś” tego przejścia, a w plecaku jest ich mniej, niż lista mówi. Dotyczy to każdej postaci, także kucharza.
   - Ta sama zasada działa w przejściu ręcznym, w pętli, w 12 próbach oceny programu i w przyrządzie do pomiaru: każde czyta listę „Wynieś” swojego programu, ustaloną na początku przejścia.
   - Skóra, kieł i futro wpadają jak dziś, przed tuszą.
   - Tusza z listy, na którą nie ma 5 wolnych miejsc, przepada. Gdy wśród straconych łupów jest tusza, kronika pisze „za mało miejsca w plecaku” zamiast „plecak pełny”. O tuszy, której lista nie chce, kronika milczy.
   - Tusze, mięso i suszone mięso nie wchodzą ze skrzynki na mapę, na której karmi się innych jedzeniem z miejsca („Las — rozstaje”), ani na mapę, która wymaga potrawy („Las — młodnik”, „Zbocze — hala”).
### task.md:60-60 To do, 8

8. **Odkrycia.** Pierwszy pokonany wilk odsłania tuszę wilka, pierwszy pokonany niedźwiedź tuszę niedźwiedzia, każdy z nich także mięso i suszone mięso, a spotkanie kucharza „Opraw” i drzewo „Oprawianie”. Dopóki gracz nie zna żadnej tuszy, „Opraw” stoi w wyborze wyszarzone z powodem „nie znasz jeszcze celu”. Kto ma to już za sobą, dostaje je przy wczytaniu zapisu.
### task.md:67-72 Acceptance criteria

### Acceptance criteria

- Przejście na mapie i pomiar programu wzorcowego bez tuszy na liście „Wynieś” dają z tego samego ziarna ten sam wynik co przed zmianą.
- Ocena programu z tuszą na liście „Wynieś” i regułą „Opraw” daje z danego ziarna ten sam przebieg co przejście tego programu z tego ziarna.
- Kucharz z jedną tuszą na liście „Wynieś”, który oprawia każdą na miejscu, w jednym przejściu zabiera tuszę także z następnego pokonanego wilka.
- Głodna postać w obozie, która ma w skrzynce tylko surowe mięso, regułę suszenia i palące się ognisko, suszy mięso i potem je zjada.

## Copied word for word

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
