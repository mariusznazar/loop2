# Handoff — executor of slice 9

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 7fcd024a02c37fcc1a64b15c67b7629a35f2c511
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-9-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- simulation: `foundations/part_map.md:37-56`
- D-120: `foundations/decisions.md:9246-9279`
- D-126: `foundations/decisions.md:10023-10050`
- action-in-progress: `foundations/invariants.md:187-197`
- new-mechanic-entries: `foundations/invariants.md:1617-1626`
- D-249: `foundations/decisions.md:11325-11352`
- D-998: `foundations/decisions.md:9711-9723`
- Foundation entries, row 2 -> D-1091: `foundations/decisions.md:7854-7870`
- Foundation entries, row 8 -> D-1093: `foundations/decisions.md:9739-9753`
- Foundation entries, row 21 -> D-290: `foundations/decisions.md:12014-12047`
- Foundation entries, row 24 -> D-363: `foundations/decisions.md:12351-12375`
- Foundation entries, row 25 -> D-380: `foundations/decisions.md:10122-10152`

## Your section of the plan

### Slice 9 — „Nakarm” gives a portion to the hungriest, and the first minute on the map reveals

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The action `feed` „Nakarm — {jedzenie}” stands in the group „Żywność” right after „Ugotuj w garnku”, with the question of its target in the words of its neighbours, 5 minutes, targets every item with the property `food`, the dishes included, the brown plate of fire and food, and the icon `feed` that slice 14 draws. Any character may feed. It is refused first with „nie ma tu wędrowców” off their tile or on a map without them, then with the missing portion in the words of „Zjedz”. The portion leaves the backpack at the end; an attack in between breaks the action and nothing is lost. At the end it goes to the one whose satiety is then the lowest, at a tie to the first in the data: the satiety grows by the number of the item's data, to at most 100, with no addition of a branch; a dish works on them as on a character: it replaces the one that works, a soup slows their hunger, any other dish gives its satiety alone yet replaces and shows its minutes. The price is one piece of the food, the noun „Nakarmienie”. No camp program may hold it. `landing.ts` calls `fed.ts` for the effect; its end reveals nothing of its own, which `revealing-events.ts` says in one line beside `eat`. The first minute on a map with those fed reveals „Idź — wędrowcy”, „Nakarm” and „Sytość wędrowców” at once, before the character reaches them, for every archetype, in a map run played by hand; a loop reveals nothing. Test written first, failing, in `tests/sim/feed.test.mjs`: the choice at the landing and not at the start, the tie, the cap, each kind of dish, the order of the reasons, the attack, a mage who feeds, and the three discoveries of the first minute, none in a loop. The mechanic's file `src/browser/sim/fed.ts` of slice 7 is read first. The tests of the current document, listed at the head of the plan, stay failing until slice 24, and the current document is not touched here, since the merge of main rebuilds it. Tests left failing: those slice 8 names, until the slices it names, and `tests/view/doing-movements.test.mjs`, `tests/view/scene-picture.test.mjs` until slice 18. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/action-nouns.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/action-price.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/revealing-events.ts` · `src/browser/sim/fed.ts` · `tests/sim/feed.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-55` simulation · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:35-38` To do, item 4 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:40-40` To do, item 6 · `src/browser/sim/cooking.ts:60-140` the refusals of a cooking · `foundations/decisions.md:9189-9221` D-120 · `foundations/decisions.md:9933-9959` D-126 · `foundations/invariants.md:187-196` action-in-progress · `foundations/invariants.md:1617-1625` new-mechanic-entries · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:57-57` To do, item 12 · `foundations/decisions.md:11197-11223` D-249 · `foundations/decisions.md:9649-9660` D-998 · Foundation entries, rows 2, 8, 21, 24 and 25
- **Model:** same — the rules of the feeding
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`, which reads the programs of a saved game
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/sim/feed.test.mjs` · `node --test --test-concurrency=2 tests/sim/actions.test.mjs tests/sim/action-in-progress.test.mjs tests/sim/dish-effect.test.mjs tests/sim/camp-programs.test.mjs` · `python -B -m unittest tests.invariants.test_new_mechanic_entries` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8 · Foundation entries, rows 2, 8, 21, 24 and 25

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — „Nakarm” podaje jedną porcję najbardziej głodnemu, a potrawa działa na karmionego jak na postać. — D-1091
- Settlements to record, row 8 — Pierwsza minuta na mapie z karmionymi odsłania „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców”, niezależnie od postaci. — D-1093

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — new, D-1091: „Nakarm” gives one portion to the one of lowest satiety, and a dish works on the fed as on a character
- Foundation entries, row 8 — D-121 — what the first minute on a map with those fed reveals — D-1093
- Foundation entries, row 21 — D-290 — the groups of the two actions and of the condition — D-290
- Foundation entries, row 24 — D-363 — the price of „Nakarm” is one piece of its food — D-363
- Foundation entries, row 25 — D-380 — at „Nakarm” the missing wanderers stand before the missing portion — D-380

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:35-38 (To do, item 4)

4. **„Nakarm — {jedzenie}”** w grupie „Żywność”, po „Ugotuj w garnku”, a gdy jest już „Opraw” z zadania 6, zaraz po nim. Celem jest każda rzecz, którą da się zjeść, także potrawa. Trwa 5 minut i podaje jedną porcję z plecaka temu, kto ma w chwili podania najniższą sytość, a przy równej pierwszemu w kolejności z danych.
   - Działa tylko na polu wędrowców i z porcją w plecaku; gdy brakuje obu, reguła podaje najpierw brak wędrowców na polu. Porcja schodzi na końcu, a napaść przerywa karmienie bez jej straty.
   - Porcja daje wędrowcowi sytość z danych gry, najwyżej do 100, bez premii z gałęzi postaci. Potrawa działa na niego jak na postać: ostatnio zjedzona zastępuje poprzednią, a zupa spowalnia mu głód. Wywar i grzyby z jagodami dają mu samą sytość, ale też zastępują zupę, a ich minuty widać przy wędrowcu.
   - Karmić może każda postać. Każda podana porcja rozwija „Jedzenie”, o 1. Mapę rozwiązuje więc każda postać, a karta wysyłania nikogo nie odsyła do kucharza.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:40-40 (To do, item 6)

6. **Obóz.** „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców” nie wchodzą do programu obozowego.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:57-57 (To do, item 12)

12. **Odkrycia.** Pierwsza minuta na mapie z wędrowcami odsłania „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców”, tak jak mapa z piecem odsłania piec.

## Working copies

Your directory for working copies is `.runs/executor-9/`.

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
