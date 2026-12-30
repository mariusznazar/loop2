# Handoff — executor of slice 20

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 7d4c31e8b4c8cf94641455c441602c20fc15728a
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-20-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- balance-tools: `foundations/part_map.md:138-149`
- D-438: `foundations/decisions.md:6792-6814`
- instrument-game-agreement: `foundations/invariants.md:1497-1506`
- balance-instrument-file-writes: `foundations/invariants.md:1507-1516`
- Foundation entries, row 9 -> D-982: `foundations/decisions.md:15454-15474`
- Foundation entries, row 37 -> D-1098: `foundations/decisions.md:15560-15574`

## Your section of the plan

### Slice 20 — the instrument gives the cook a lantern and no stone for a flint

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The balance instrument measures `forestCrossroads` with the cook, named by its row, and therefore `forestDeep` with the cook too. The cook gets the lantern (`lantern`) made from what the earlier maps gave: the mage makes it, so `existsOnMap` of `balance/craftwork.mjs`, which today throws for a thing of the mage when no map meets the mage, takes the archetype a new account starts with as always met. A stone for the flint is given only to an archetype that lights with a flint, no longer to every one without nature energy, so the cook gets none. The craftsman gets what it gets today. What a map measured with the cook alone brings enters no stock of the mage or the craftsman, the food and the practice included, and the cook takes the practice of `forestDeep` from its own measurement there (D-438). `trace` shows the satiety of the fed, their count and the events of the feeding. Written first, failing: a cook's stock with a lantern and no stone, a craftsman's stock unchanged, and a mage and a craftsman whose stock is the same with and without the new map, in the tests of *Change*; those of them that hold the present set of measured archetypes take the cook. `balance/progression.mjs` (796 of 800 code lines) and `balance/cli.mjs` (779) are not touched. Tests left failing: `tests/balance/extraction-stock.test.mjs`, until slice 25, where the programs of the cook come. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. main, merged since the plan was written, lets a met cook leave a first lantern in the chest (`src/browser/sim/first-tools.ts`), and the lantern is a tool of 20 uses: the instrument gives the cook its lantern as the game now does, and where D-1098 then says something else, the report says so for the return step.
- **Change:** `balance/craftwork.mjs` · `balance/counted-programs.mjs` · `balance/character.mjs` · `balance/trace.mjs` · `tests/balance/craftwork.test.mjs` · `tests/balance/craftsman-start.test.mjs` · `tests/balance/measured-archetype.test.mjs` · `tests/balance/trace.test.mjs` · `guidelines/coding-balance-instrument.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:137-147` balance-tools · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:66-70` To do, item 15 · `balance/engine.mjs` · `foundations/decisions.md:6776-6797` D-438 · `.claude/skills/loop2-balance/SKILL.md:263-456` What a reference program names · `foundations/invariants.md:1497-1505` instrument-game-agreement · `foundations/invariants.md:1507-1515` balance-instrument-file-writes · Foundation entries, rows 9 and 37
- **Model:** same — what one map gives another decides every measurement
- **Risk:** none
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/balance/craftwork.test.mjs tests/balance/craftsman-start.test.mjs tests/balance/measured-archetype.test.mjs` · `node --test --test-concurrency=2 tests/balance/trace.test.mjs tests/balance/agreement.test.mjs tests/balance/engine.test.mjs tests/balance/progression-archetype.test.mjs` · `python -B -m unittest tests.invariants.test_balance_instrument_repeatability tests.invariants.test_balance_instrument_file_writes` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 19 · Foundation entries, rows 9 and 37

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 9 — Mapa mierzona tylko kucharzem nie daje zapasu mapom mierzonym innym archetypem. — D-982

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-982 — a map measured with the cook alone gives no stock to maps measured with another archetype — D-982
- Foundation entries, row 37 — D-477 — the lantern of the measured cook, made from what earlier maps gave, with no stone for the flint — D-1098

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:66-70 (To do, item 15)

15. **Przyrząd do pomiaru balansu mierzy tę mapę kucharzem.**
    - Kucharz dostaje latarenkę zrobioną z tego, co dały wcześniejsze mapy, a nie dostaje kamienia na krzesiwo.
    - Powstaje program wzorcowy kucharza na tę mapę i taki, który pozwala zmierzyć nim „Las — głębiej”, bo z nią porównuje się nową mapę. Ten drugi musi „Las — głębiej” rozwiązywać, razem z dwiema napaściami wilka, bo z tej mapy kucharz mierzony na nowej bierze praktykę (D-438).
    - Wyniki dotychczasowych map się nie zmieniają, więc nowa mapa nie daje zapasu mapom mierzonym magiem ani rzemieślnikiem.
    - Skill `loop2-balance` mówi o nowej mapie i o mierzeniu kucharzem.

## Working copies

Your directory for working copies is `.runs/executor-20/`.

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
