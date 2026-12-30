# Handoff — executor of slice 8

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 6215d0a32a857dbc75e9670beeed492ff7232a16
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-8-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- simulation: `foundations/part_map.md:37-56`
- D-992: `foundations/decisions.md:10221-10240`
- program-closed-lists: `foundations/invariants.md:363-373`
- new-mechanic-entries: `foundations/invariants.md:1617-1626`
- walk-target: `foundations/invariants.md:285-295`
- walk-feasibility: `foundations/invariants.md:374-384`
- Foundation entries, row 1 -> D-1090: `foundations/decisions.md:6971-6987`
- Foundation entries, row 21 -> D-290: `foundations/decisions.md:12014-12047`
- Foundation entries, row 22 -> D-1095: `foundations/decisions.md:10241-10255`
- Foundation entries, row 23 -> D-988: `foundations/decisions.md:12395-12413`

## Your section of the plan

### Slice 8 — the condition „Sytość wędrowców” and the action „Idź — wędrowcy”

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. The condition `fedSatietyBelow` „Sytość wędrowców” stands in the group „Ciało” right after „Sytość”, takes the directions „poniżej” and „co najmniej”, a number from 0 to 100 that starts at 50, with the step and the unit of „Sytość”, and compares the lowest satiety of those fed. On a map without them it holds in neither direction. „poniżej” suggests opening the group „Żywność”, „co najmniej” suggests nothing. It has no icon and may not stand in a camp program. It is revealed with the first minute on a map with those fed, the kind of event slice 5 declared; slice 9 makes it happen. A wrong value in a saved program is refused by `program-check.ts` as at „Sytość”. Test written first, failing, in `tests/sim/fed-condition.test.mjs`: both directions at 49, 50 and two unequal satieties, and neither on a map without them. The tests of the current document, listed at the head of the plan, stay failing until slice 24, and the current document is not touched here, since the merge of main rebuilds it. The mechanic's file `src/browser/sim/fed.ts` of slice 7 is read first; both parts call it. The action `walkToWanderers` „Idź — wędrowcy” stands in the group „Ruch” right after „Idź — piec”, with the status „Idzie do wędrowców”, revealed as the condition is, on the green plate `move`, with the icon `walk-to-wanderers` that slice 14 draws. It works as „Idź — piec”: a step towards their tile from the first minute on, over tiles not revealed too, with the same time, its shortening by „Długi krok” coming in slice 10; on a map without them it is refused „nie ma tu wędrowców”, on their tile „już przy wędrowcach”. It uses up nothing, has no noun in `action-nouns.ts`, may not stand in a camp program, and gets its movement in slice 18. The step of its activity is read from a save by the present code, since its row gives no minutes. The same test file holds, written first: from the entrance to a tile not revealed, and both refusals. Tests left failing: `tests/sim/data.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/rule-pick-data.test.mjs`, `tests/sim/condition-directions.test.mjs`, `tests/sim/rule-conditions.test.mjs` until slice 10; `tests/view/program-editor.test.mjs`, `tests/view/rule-picks.test.mjs`, `tests/view/action-suggestion.test.mjs` until slice 15; `tests/view/icons.test.mjs` until slice 16; `tests/view/action-coverage.test.mjs` until slice 18; `tests/view/rule-pick-view.test.mjs` until slice 23. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/rule-conditions.ts` · `tests/sim/fed-condition.test.mjs` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/action-nouns.ts` · `src/browser/sim/action-price.ts` · `src/browser/sim/activity-start.ts`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-55` simulation · `guidelines/coding-content-data.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:39-39` To do, item 5 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:40-40` To do, item 6 · `tests/sim/furnace-conditions.test.mjs` · `foundations/decisions.md:10123-10140` D-992 · `foundations/invariants.md:363-372` program-closed-lists · `foundations/invariants.md:1617-1625` new-mechanic-entries · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:34-34` To do, item 3 · `src/browser/sim/walk-targets.ts` · `tests/sim/furnace-walk.test.mjs` · `foundations/invariants.md:285-294` walk-target · `foundations/invariants.md:374-383` walk-feasibility · Foundation entries, rows 1, 21, 22 and 23
- **Model:** same — a new kind asks six files at once
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`, which reads the programs of a saved game
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/sim/fed-condition.test.mjs` · `node --test --test-concurrency=2 tests/sim/conditions.test.mjs tests/sim/camp-programs.test.mjs tests/sim/condition-contradictions.test.mjs tests/sim/walk-target.test.mjs tests/sim/walk-feasibility.test.mjs tests/sim/actions.test.mjs` · `python -B -m unittest tests.invariants.test_new_mechanic_entries` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Foundation entries, rows 1, 21, 22 and 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Karmieni stoją na jednym stałym polu mapy, widocznym od wejścia, i karmi się ich na tym polu. — D-1090

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new, D-1090: those fed on a map stand on one fixed tile of it, seen from the entry without revealing the tile; each has a satiety of its own that starts full and falls as the character's
- Foundation entries, row 21 — D-290 — the groups of the two actions and of the condition — D-290
- Foundation entries, row 22 — D-376 — the range, the unit and the default of „Sytość wędrowców” — D-1095
- Foundation entries, row 23 — D-988 — what „Sytość wędrowców” suggests in each direction — D-988

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:39-39 (To do, item 5)

5. **Warunek „Sytość wędrowców”** w grupie „Ciało”, zaraz po „Sytość”: poniżej albo co najmniej N, od 0 do 100, na początku 50. Czyta najniższą sytość wśród wędrowców, a na mapie bez wędrowców nie zachodzi w żadnym kierunku. W nowej regule „poniżej” otwiera grupę „Żywność”, a „co najmniej” nic nie podpowiada.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:40-40 (To do, item 6)

6. **Obóz.** „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców” nie wchodzą do programu obozowego.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:34-34 (To do, item 3)

3. **„Idź — wędrowcy”** w grupie „Ruch”, zaraz po „Idź — piec”. Prowadzi na ich pole od pierwszej minuty, także przez pola nieodsłonięte, i rządzi się tymi samymi zasadami co „Idź — piec”; w oknie końca liczy się do „W drodze”. Gdy się nie da, reguła mówi „nie ma tu wędrowców” albo „już przy wędrowcach”.

## Working copies

Your directory for working copies is `.runs/executor-8/`.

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
