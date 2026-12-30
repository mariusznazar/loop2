# Handoff — executor of slice 22

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 5036b7849462a90f44b936def674e463c3d93485
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-22-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- Foundation entries, row 18 -> D-1094: `foundations/decisions.md:12999-13013`
- Foundation entries, row 19 -> D-368: `foundations/decisions.md:13693-13717`
- Foundation entries, row 30 -> D-466: `foundations/decisions.md:6885-6905`

## Your section of the plan

### Slice 22 — the tests of the catalogue and of the strips hold „Las — rozstaje”

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The tests of the catalogue and of the lines of a map hold „Las — rozstaje” (`forestCrossroads`) in the region Las, opened by „Las — głębiej”: its row with the two requirements, its goals, terrain, reward and what may not be brought; and the strips of the regions in `tests/view/region-strips.test.mjs`. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. D-466 is quoted by a test of this slice (`tests/view/map-lines.test.mjs`, near line 83): correct the quote.
- **Change:** `tests/view/catalog-lines.test.mjs` · `tests/view/map-catalog.test.mjs` · `tests/view/map-lines.test.mjs` · `tests/view/region-strips.test.mjs`
- **Read:** `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/testing.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/styleguide-browser-view.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29` To do, item 1 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:42-47` To do, item 8 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:49-49` To do, item 10 · `tests/view/region-strips.test.mjs:1-140` the head and the maps it writes out · Foundation entries, rows 18, 19 and 30
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/catalog-lines.test.mjs tests/view/map-catalog.test.mjs tests/view/map-lines.test.mjs tests/view/region-strips.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 12 · Slice 19 · Foundation entries, rows 18, 19 and 30

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 18 — D-327 — the page of a map names the reward, how many there are to feed and their tile — D-1094
- Foundation entries, row 19 — D-368 — the text of the new requirement in the row of a map — D-368
- Foundation entries, row 30 — D-466 — the place of „Las — rozstaje” in the sentence that lists the maps of Las — D-466

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29 (To do, item 1)

1. **Mapa „Las — rozstaje”.** Region „Las”, rodzaj miejsca „las” (`forest`), własny układ krajobrazu, 5 na 5 pól, −5 °C, 5 minut na przejście na sąsiednie pole, wejście losowane, bez napaści. Otwiera ją „Las — głębiej”, a ona sama niczego nie otwiera. Szczebli nie dostaje.
   - Zasoby: jagody (gęstość 0,7, po 8 na polu, odnowienie 40 minut), patyki (0,5, 8, 40), mech (0,4, 6, 60).
   - Popołudnie, lekki śnieg; żadna mapa rodzaju „las” nie ma dziś tej pary.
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

Your directory for working copies is `.runs/executor-22/`.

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
