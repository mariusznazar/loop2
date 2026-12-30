# Handoff — executor of slice 18

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 2ae1a741d9597cbb5dcf6dadeb43f351e39738af
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-18-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- Foundation entries, row 35 -> D-622: `foundations/decisions.md:15013-15035`
- Foundation entries, row 36 -> D-720: `foundations/decisions.md:15096-15126`

## Your section of the plan

### Slice 18 — the character goes to the wanderers and hands them a portion

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. During „Nakarm” (`feed`) the character stands at the wanderers, facing them, and hands over a portion in one of the movements the game has, chosen by looking at them on the page of drawings, with the food it gives in the hand where the movement can hold it; no new pose is drawn. `feed` stands with its play in the data of the movements and among the actions that take from the backpack, so the bag shows as at „Zjedz”. „Idź — wędrowcy” (`walkToWanderers`) runs as the other walks do and ends in place beside them. Under reduced motion the still picture shows the movement's image with everything held. The hand-written lists `tests/view/action-coverage.test.mjs`, `tests/view/doing-movements.test.mjs` and `tests/view/scene-picture.test.mjs` hold both. The play of `feed` stands in `movements-cooking.ts` where the size of `movements-doings.ts`, about 775 of 800 code lines, asks it. The rules of a layout in `tests/view/layout-rules.mjs` check that the place of `SCENE_FED` with the character beside it is clear on the layout of a map with those fed, as they check the furnace on its maps; no map has them before slice 19, so one made-up layout in that check shows that it refuses. Slice 26 walks it. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. `USES_BACKPACK` in `src/browser/view/scene-gathering.ts` lacks `feed`. `walkToWanderers` is missing from the list of walks in `src/browser/view/scene-actions.ts` (near line 84): until it is there, the styleguide sentence slice 13 wrote may not hold in the scene. Slice 17 already changed `scene-actions.ts` so that the character stands beside those fed. It left stale: the list of what stands on the scene near `guidelines/styleguide-browser-view.md:1308` and the header comment of `stage-things.ts` do not name those fed: add them.
- **Change:** `src/browser/sim/data/movements-cooking.ts` · `src/browser/sim/data/movements-doings.ts` · `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `tests/view/action-coverage.test.mjs` · `tests/view/doing-movements.test.mjs` · `tests/view/scene-picture.test.mjs` · `tests/view/layout-rules.mjs`
- **Read:** `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:58-64` To do, item 13 · `tests/view/scene-picture.test.mjs:470-530` an action of each kind · `src/browser/sim/data/movements.ts:1-40` how the plays are joined · `.claude/skills/loop2-scene-art/SKILL.md:241-363` Movements · `tests/view/cooking-scene.test.mjs` · Foundation entries, rows 35 and 36
- **Model:** same — a movement judged by eye
- **Risk:** none
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/view/doing-movements.test.mjs tests/view/action-coverage.test.mjs` · `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/cooking-scene.test.mjs tests/view/gathering-movements.test.mjs tests/view/scene-described-movement.test.mjs tests/view/scene-landscape.test.mjs tests/view/scene-furnace.test.mjs` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8 · Slice 9 · Slice 17 · Foundation entries, rows 35 and 36

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 35 — D-622 — the place of the fed, which the layout of a map with them keeps clear — D-622
- Foundation entries, row 36 — D-720 — the movements of the two actions — D-720

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:58-64 (To do, item 13)

13. **Ikony i ruch.** Własne rysunki w pikselach według zasad ikon w skillu `loop2-scene-art`, które wprowadza `a note of the author's backlog`, nie z game-icons.net. Gotowe siatki 16 × 16 z kolorami są w `ikony_mapa_kucharza_rysunki.json` obok tego opisu:
    - „Nakarm”: jedząca twarz, na brązowym polu „Ogień i jedzenie”;
    - „Idź — wędrowcy”: postać w zamieci ze strzałką, na zielonym polu „Ruch i zbieranie”;
    - wędrowcy na mapie: ta sama postać w zamieci, bez pola;
    - potrawa: cały grzyb i dwie jagody.
    - Warunek „Sytość wędrowców” nie ma ikony, jak inne warunki.
    - Przy karmieniu postać staje przy wędrowcach, zwrócona do nich, i podaje porcję; ruch może być jednym z istniejących.

## Working copies

Your directory for working copies is `.runs/executor-18/`.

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
