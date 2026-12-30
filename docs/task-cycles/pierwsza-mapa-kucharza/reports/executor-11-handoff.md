# Handoff — executor of slice 11

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base d8ddfd0dc1db87cb3ef10809c419fd7b68552509
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-11-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- simulation: `foundations/part_map.md:37-56`
- browser-view: `foundations/part_map.md:3-36`
- D-249: `foundations/decisions.md:11325-11352`
- D-1000: `foundations/decisions.md:12897-12911`
- loop-run-knowledge: `foundations/invariants.md:1207-1216`
- solved-map-manual-run: `foundations/invariants.md:1087-1096`
- Foundation entries, row 4 -> D-136: `foundations/decisions.md:6619-6652`
- Foundation entries, row 5 -> D-1006: `foundations/decisions.md:9694-9710`
- Foundation entries, row 12 -> D-24: `foundations/decisions.md:6315-6356`
- Foundation entries, row 14 -> D-118: `foundations/decisions.md:9175-9209`
- Foundation entries, row 16 -> D-133: `foundations/decisions.md:6543-6584`

## Your section of the plan

### Slice 11 — the goal of the fed and the recipe a map gives, in the rules of the game

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The solving condition in the data of a map may hold `fedStreak`, a number of game minutes in a row in which none of the fed is hungry, right after `streak` in the order of the requirements; `solvingRequirements` gives its count from the map run and whether it is met, and the map run ends when every requirement is met in the same minute, as today. A map that asks for it without `fed` in its data, or for a number that is no whole number above 0, is refused in `map-checks.ts`, and so are a tile of the fed that does not lie on its map and an empty list of them; a rung composes it as the other kinds. The bar in the header of the map run comes from the name and the count of the requirement in `src/browser/view/status-row.ts`, „Najedzeni wędrowcy” with the count, the number asked and „min” in the form of the streak's bar. No map asks for it until slice 19. Tests written first, failing: `tests/sim/fed-goal.test.mjs` on a composed map, each requirement met alone and both together, and the refused data, and the bar of the header in `tests/view/fed-header.test.mjs`. No running product can show it before slice 19, so slice 26 walks it. The data of a map may name in `teaches` a dish whose recipe it gives; `map-checks.ts` refuses an item that is no dish or that something else already reveals. The completion of such a map played by hand brings the dish into the Understanding of the account whenever the Understanding lacks it, which is the first completion, and again after „Odkrycia” were reset with the solved maps kept; it enters the discoveries of that minute as a thing of its own, so that the end window can tell it apart, and no field of the save is added. Nothing but the dish enters with it: the cook and the cooking are met as today. A completion in a loop and work at the camp give nothing, nor does a map run that ends unsolved. After it the dish is cooked, taken along, eaten and picked as the two others. The dish named in the data of a map counts in what a full Understanding holds. Test written first, failing, in `tests/sim/map-recipe.test.mjs`: a composed or patched map with `teaches`, solved by hand once and twice, by a loop, unsolved, and after the reset. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. The numbers of the bar „Najedzeni wędrowcy” take the form of the numbers of the streak's bar (D-133), which has no „min”; where this Goal or another says „min” in that bar, D-133 holds.
- **Change:** `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/map-checks.ts` · `src/browser/sim/solving.ts` · `src/browser/view/status-row.ts` · `tests/sim/fed-goal.test.mjs` · `src/browser/sim/game.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/completed-understanding.ts` · `tests/sim/map-recipe.test.mjs` · `tests/view/fed-header.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-55` simulation · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:42-47` To do, item 8 · `src/browser/sim/data/maps.ts:60-160` composeRung and the solving condition of a rung · `tests/view/furnace-status.test.mjs:1-60` the pattern · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:49-49` To do, item 10 · `tests/sim/completion-fixture.mjs` · `src/browser/sim/reset-scope.ts:1-60` what a reset of the discoveries empties · `foundations/decisions.md:11197-11223` D-249 · `foundations/decisions.md:12756-12769` D-1000 · `foundations/invariants.md:1207-1215` loop-run-knowledge · `foundations/invariants.md:1087-1095` solved-map-manual-run · `src/browser/sim/understanding.ts:1-90` what the Understanding holds · Foundation entries, rows 4, 5, 12, 14 and 16
- **Model:** same — the goal of a map changes
- **Risk:** none
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/sim/fed-goal.test.mjs tests/sim/map-recipe.test.mjs` · `node --test --test-concurrency=2 tests/sim/completion.test.mjs tests/sim/extracted-here-data.test.mjs tests/view/status-row.test.mjs tests/view/run-header.test.mjs tests/sim/completed-understanding.test.mjs tests/sim/reset-scope.test.mjs tests/sim/loop.test.mjs tests/sim/mushrooms-with-berries.test.mjs` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 5 · Slice 7 · Foundation entries, rows 4, 5, 12, 14 and 16

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Gdy ktoś z karmionych zgłodnieje, licznik celu spada do zera, a przejście trwa dalej; karmiony nie traci zdrowia ani nie odchodzi. — D-136
- Settlements to record, row 6 — Przepis, który daje mapa, widać na jej stronie, zanim gracz ją rozwiąże. — D-1006

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-136 — the new kind of condition, and that a hungry one only sets its count to zero while the map run goes on — D-136
- Foundation entries, row 5 — D-1006 — a map of the cook gives a recipe at its completion by hand, and its page shows the recipe before the map is solved — D-1006
- Foundation entries, row 12 — D-24 — a map's data may hold those fed with their tile, and the dish whose recipe it gives — D-24
- Foundation entries, row 14 — D-118 — the giving of a recipe by a map among what reveals — D-118
- Foundation entries, row 16 — D-133 — the bar of the new requirement right after the streak — D-133

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:42-47 (To do, item 8)

8. **Cel mapy.** Nowy rodzaj celu, zapisany w danych mapy: liczba minut z rzędu, przez które żaden wędrowiec nie jest głodny. Na tej mapie to 240 minut, obok passy postaci też 240 minut.
   - Licznik rośnie o 1 w każdej minucie, po której każdy wędrowiec ma co najmniej 30 sytości, także w walce, a w minucie, po której ktoś ma mniej, spada do zera.
   - Zeruje go też każda zmiana programu, która zeruje passę postaci. Utrata zdrowia przez postać zeruje tylko passę, a głód wędrowca tylko ten licznik.
   - Cel ma pasek w nagłówku przejścia i w sekcji „Cel” na stronie mapy, zaraz po passie, oraz własny napis w wierszu mapy w katalogu; strona mapy mówi, ilu wędrowców jest do nakarmienia.
   - Okno końca ręcznego przejścia pokazuje pod paskiem najdłuższej passy drugi pasek: najdłuższy ciąg minut, przez które wędrowcy byli najedzeni.
   - Zdania mapy w danych wymieniają oba wymagania, passę i najedzonych wędrowców.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:49-49 (To do, item 10)

10. **Przepis.** Dane mapy nazywają potrawę, której przepis daje. Pierwsze ręczne rozwiązanie wnosi ją do wiedzy całego konta, a okno końca mówi, że gracz poznał przepis, osobnym zdaniem „Poznano przepis: grzyby z jagodami.”; „Odkryto: …” tej potrawy wtedy nie powtarza. Razem z przepisem wchodzi sama potrawa: gotowanie i kucharza poznaje się jak dotąd. Pętla ani praca w obozie przepisu nie dają. Strona mapy pokazuje nagrodę od początku, np. „Nagroda: przepis na …”, a po poznaniu przepisu dopisuje „poznany”.

## Working copies

Your directory for working copies is `.runs/executor-11/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.
