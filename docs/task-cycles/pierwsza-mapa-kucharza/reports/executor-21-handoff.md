# Handoff — executor of slice 21

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base edb20cf11b8aed8069e7f5b2b8b3f7862c6f268b
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-21-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- Foundation entries, row 3 -> D-1092: `foundations/decisions.md:10859-10873`
- Foundation entries, row 30 -> D-466: `foundations/decisions.md:6885-6905`

## Your section of the plan

### Slice 21 — the tests of the simulation that list the maps hold „Las — rozstaje”

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The tests that write out every map by hand hold `forestCrossroads`: its place in the order right after `slope3`, its opener `forestDeep`, region, kind and layout, its resources with their stock, its solving condition with both requirements, what it keeps out, the identifier in the register of former names, and `fed` and `teaches` where fields are listed. The table of files in `guidelines/coding-simulation-module.md` gets the row of `src/browser/sim/fed.ts`. The numbers are those of slice 19; slice 25 corrects them where the measurement moves one. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. D-466 is quoted near `tests/sim/data.test.mjs:186`: correct the quote. The foundation check then still reports the second quotation, `tests/view/map-lines.test.mjs:83`, which slice 22 repairs.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/map-run-tiles.test.mjs` · `tests/sim/map-landscapes.test.mjs` · `tests/sim/order-data.test.mjs` · `tests/sim/kept-out-items.test.mjs` · `tests/sim/catalog-maps.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29` To do, item 1 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:48-48` To do, item 9 · `tests/sim/data.test.mjs:122-345` the regions, the order and the openers · `tests/sim/data.test.mjs:514-700` rungs and solving conditions · Foundation entries, rows 3 and 30
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/content-identifiers.test.mjs tests/sim/former-names.test.mjs tests/sim/map-run-tiles.test.mjs tests/sim/map-landscapes.test.mjs tests/sim/order-data.test.mjs tests/sim/kept-out-items.test.mjs tests/sim/catalog-maps.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10 · Slice 19 · Foundation entries, rows 3 and 30

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Na mapę, która prosi o karmienie, nie wchodzi ze skrzynki żadne jedzenie. — D-1092

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — new, D-1092: no food from the chest enters a map that asks for feeding
- Foundation entries, row 30 — D-466 — the place of „Las — rozstaje” in the sentence that lists the maps of Las — D-466

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29 (To do, item 1)

1. **Mapa „Las — rozstaje”.** Region „Las”, rodzaj miejsca „las” (`forest`), własny układ krajobrazu, 5 na 5 pól, −5 °C, 5 minut na przejście na sąsiednie pole, wejście losowane, bez napaści. Otwiera ją „Las — głębiej”, a ona sama niczego nie otwiera. Szczebli nie dostaje.
   - Zasoby: jagody (gęstość 0,7, po 8 na polu, odnowienie 40 minut), patyki (0,5, 8, 40), mech (0,4, 6, 60).
   - Popołudnie, lekki śnieg; żadna mapa rodzaju „las” nie ma dziś tej pary.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:48-48 (To do, item 9)

9. **Tylko jedzenie z mapy.** Na tę mapę nie wchodzi ze skrzynki żadne jedzenie: jagoda, suszona jagoda, grzyb, zupa jagodowa, gorący wywar z mchu ani nowa potrawa. Służy do tego istniejąca lista rzeczy, które nie wchodzą na mapę. Patyki, mech i latarenka wchodzą. Test pilnuje, że na liście stoi każda rzecz z danych gry, którą da się zjeść. Listę o tusze i mięso, razem z testem, który pilnuje także tusz, uzupełnia zadanie 6. Strona mapy wymienia te rzeczy istniejącym zdaniem „Na tę mapę nie wniesiesz: …”.

## Working copies

Your directory for working copies is `.runs/executor-21/`.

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
