# Handoff — executor of slice 7

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base cc1bc32eee2bd0e14c8a95b3316c2fec960e790f
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-7-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- simulation: `foundations/part_map.md:37-56`
- saved-game-reader: `foundations/invariants.md:1427-1436`
- streak-program-change: `foundations/invariants.md:877-886`
- catch-up-state: `foundations/invariants.md:1177-1186`
- map-run-repeatability: `foundations/invariants.md:165-175`
- simulation-import-cycles: `foundations/invariants.md:1607-1616`
- Foundation entries, row 1 -> D-1090: `foundations/decisions.md:6969-6985`
- Foundation entries, row 4 -> D-136: `foundations/decisions.md:6617-6650`
- Foundation entries, row 12 -> D-24: `foundations/decisions.md:6311-6352`
- Foundation entries, row 13 -> D-71: `foundations/decisions.md:6379-6409`
- Foundation entries, row 15 -> D-131: `foundations/decisions.md:6455-6486`

## Your section of the plan

### Slice 7 — a map may hold those to feed: their state, their minute, the count of the goal and the strict reader

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The data of a map may hold `fed`: one tile, and the people on it in their order, on `forestCrossroads` „Starzec” and „Dziewczynka”. Who they are stands in the new file `src/browser/sim/data/fed-people.ts`, for each the name in the nominative, the gender, the verb „zjadł” or „zjadła” and the adjective „głodny” or „głodna”, and the words of the whole group: „wędrowcy”, „nie ma tu wędrowców”, „już przy wędrowcach”. The new file `src/browser/sim/fed.ts` holds the mechanic. A map run on such a map holds `fed`: for each person the satiety, 100 at the start, and the working dish with its minutes left, none at the start, and the count `fedStreak`, 0; on a map without them it is null. The record of a map run holds `longestFedStreak`, 0 at the start, beside `longestStreak`. The run that `camp-pick.ts` builds for a pick at the camp holds null. A map whose tile of the fed does not lie on it is refused in slice 11, with the other checks of a map. The strict reader of the saved game takes the new fields under the present version 41, which slice 24 raises: `fed` null exactly where the map has none, one entry for each person of the data in its order, a satiety from 0 to 100, a dish as at a character, and two whole counts that are not negative, `fedStreak` not above the minutes of the map run and `longestFedStreak` not under it; a refusal, never an exception. The furnace is the pattern for all of it. No map of the game holds `fed` until slice 19, so the test composes a map of its own as the tests of the furnace do. Test written first, failing, in `tests/sim/fed.test.mjs`: the start of a map run with and without them; the refusals of the reader are held in slice 24. The tables of the guidelines get the rows of the two new files in slices 19 and 21. The tests of the current document, listed at the head of the plan, stay failing until slice 24, and the current document is not touched here, since the merge of main rebuilds it. In the step of a game minute in which the character's satiety falls, the satiety of each of the fed falls by the same amount, 0,6, to no less than 0: a working dish that slows satiety slows theirs too, and its minutes run down by one. They get no cold and lose no health, whoever is hungry stays, and the map run goes on. Hungry is below 30. After every minute, also one of a fight, `fedStreak` grows by 1 where every one of them has at least 30, and is 0 otherwise; the character's loss of health does not touch it, and a hungry one of them does not touch the streak. Every change or switch of the program that sets the streak to zero sets it to zero too, in the one function `nothingCounted` of `src/browser/sim/made-here.ts` that both places of `programs.ts` call. `longestFedStreak` keeps the longest. A minute after which one of them is newly hungry gives the event of it, once for each fall below 30, with the person. The rules stand in `src/browser/sim/fed.ts`, which `run.ts` calls in every branch of the minute, the fight's, that of a death, that with no landing and that with one; `minuteBeforePick` holds about 143 of 200 code lines and `run.ts` about 722 of 800. A loop and the catching up of time away play the same minutes, so they need no code. `fed.ts` also answers whether the character stands on their tile and what their lowest satiety is, which slices 8 and 9 read. The same test file holds, written first: 116 minutes from 100 to the edge of 30 and the next; the count through a fight, a loss of the character's health, a hunger, a change of the program, a switch and a change that keeps the streak; the event once; and the same end minute by minute and in a loop caught up. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/fed-people.ts` · `src/browser/sim/fed.ts` · `src/browser/sim/types.ts` · `src/browser/sim/run.ts` · `src/browser/sim/run-record.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/fed.test.mjs` · `src/browser/sim/made-here.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-55` simulation · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33` To do, item 2 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:42-47` To do, item 8 · `src/browser/sim/saved-game.ts:1460-1760` MAP_RUN_KEYS, furnace, plainMapRun and record · `src/browser/sim/saved-game.ts:960-1000` workingDish · `src/browser/sim/furnace.ts` · `src/browser/sim/data/furnace.ts` · `foundations/invariants.md:1427-1435` saved-game-reader · `tests/sim/made-here-reset.test.mjs` · `src/browser/sim/programs.ts:480-530` what a change resets · `src/browser/sim/programs.ts:655-709` what a switch resets · `src/browser/sim/body.ts:70-130` satietyFallOf · `foundations/invariants.md:877-885` streak-program-change · `foundations/invariants.md:1177-1185` catch-up-state · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:1607-1615` simulation-import-cycles · Foundation entries, rows 1, 4, 12, 13 and 15
- **Model:** same — the shape of the state and its strict reader
- **Risk:** trust boundary — the saved game, `src/browser/sim/saved-game.ts`
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/sim/fed.test.mjs` · `node --test --test-concurrency=2 tests/sim/run-record.test.mjs tests/sim/world.test.mjs tests/sim/camp-pick.test.mjs tests/sim/furnace.test.mjs tests/sim/streak.test.mjs tests/sim/streak-program-change.test.mjs tests/sim/made-here-reset.test.mjs tests/sim/catch-up.test.mjs tests/sim/map-run-repeatability.test.mjs tests/sim/body.test.mjs tests/sim/time.test.mjs` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Foundation entries, rows 1, 4, 12, 13 and 15

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Gdy ktoś z karmionych zgłodnieje, licznik celu spada do zera, a przejście trwa dalej; karmiony nie traci zdrowia ani nie odchodzi. — D-136
- Settlements to record, row 3 — Karmieni stoją na jednym stałym polu mapy, widocznym od wejścia, i karmi się ich na tym polu. — D-1090

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new, D-1090: those fed on a map stand on one fixed tile of it, seen from the entry without revealing the tile; each has a satiety of its own that starts full and falls as the character's
- Foundation entries, row 4 — D-136 — the new kind of condition, and that a hungry one only sets its count to zero while the map run goes on — D-136
- Foundation entries, row 12 — D-24 — a map's data may hold those fed with their tile, and the dish whose recipe it gives — D-24
- Foundation entries, row 13 — D-71 — the satiety of the fed falls in the step of the character's satiety — D-71
- Foundation entries, row 15 — D-131 — the new count falls to zero where a change of the program sets the streak to zero — D-131

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33 (To do, item 2)

2. **Wędrowcy.** Dwoje, na jednym stałym polu, środkowym, tym samym w każdym przejściu. Gracz widzi ich od wejścia, zanim odsłoni ich pole; samo pole i jego zasoby odsłania się jak każde inne.
   - Każdy ma własną sytość: zaczyna od 100 i traci tyle, co postać, w tym samym kroku minuty co ona. Głodny jest poniżej 30, jak postać. Zimno na nich nie działa.
   - To starszy mężczyzna z kosturem i dziewczynka w za dużym płaszczu; każde ma rysunek „najedzony” i „głodny”, a rysunek zmienia się z sytością każdego z osobna. Siedzą na pniu: on łysy, z długą białą brodą, w oliwkowym płaszczu, ona z warkoczem, w rdzawym płaszczu wyraźnie za dużym, z rękawami dłuższymi niż ręce. Głodne kuli się na pniu, a twarz mu blednie. Wzorem jest szkic `<main checkout>/.runs\project-refinement\pierwsza-mapa-kucharza\wedrowcy-wybrani.png`; siatki pikseli stoją obok w `wedrowcy.py` i `wedrowcy_wybrani.py`.
   - Gdy któreś zgłodnieje, nie traci zdrowia ani nie odchodzi: zeruje się tylko licznik celu z punktu 8, a po nakarmieniu liczy się od nowa.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:42-47 (To do, item 8)

8. **Cel mapy.** Nowy rodzaj celu, zapisany w danych mapy: liczba minut z rzędu, przez które żaden wędrowiec nie jest głodny. Na tej mapie to 240 minut, obok passy postaci też 240 minut.
   - Licznik rośnie o 1 w każdej minucie, po której każdy wędrowiec ma co najmniej 30 sytości, także w walce, a w minucie, po której ktoś ma mniej, spada do zera.
   - Zeruje go też każda zmiana programu, która zeruje passę postaci. Utrata zdrowia przez postać zeruje tylko passę, a głód wędrowca tylko ten licznik.
   - Cel ma pasek w nagłówku przejścia i w sekcji „Cel” na stronie mapy, zaraz po passie, oraz własny napis w wierszu mapy w katalogu; strona mapy mówi, ilu wędrowców jest do nakarmienia.
   - Okno końca ręcznego przejścia pokazuje pod paskiem najdłuższej passy drugi pasek: najdłuższy ciąg minut, przez które wędrowcy byli najedzeni.
   - Zdania mapy w danych wymieniają oba wymagania, passę i najedzonych wędrowców.

## Working copies

Your directory for working copies is `.runs/executor-7/`.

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
