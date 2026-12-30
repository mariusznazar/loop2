# Handoff — executor of slice 1

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 449ea741db6e06071ab8e990c68cabc5b68a2732
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-1-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- simulation: `foundations/part_map.md:37-56`
- D-425: `foundations/decisions.md:898-916`
- content-identifiers: `foundations/invariants.md:236-246`
- function-and-file-size: `foundations/invariants.md:1487-1496`

## Your section of the plan

### Slice 1 — two moves out of files near their limit, with no change of the game

- **Goal:** No behaviour changes. `src/browser/sim/data/actions.ts` holds about 781 code lines of the 800 of D-425 and `src/browser/sim/data/maps.ts` about 788. The three neighbouring rows `lightFurnace`, `feedFurnace` and `rekindleFurnace` go to the new file `src/browser/sim/data/action-rows-furnace.ts` and are spread into `ACTIONS` at the same place, as `item-rows-dishes.ts` is into the items; the order of the keys stays, since the pick reads it. The two checks of a composed map, `checkAsked` and `checkFurnace`, go to the new file `src/browser/sim/data/map-checks.ts`, which `maps.ts` calls; the naming of a rung stays in `maps.ts` (D-465). No re-export and no import back. Proof: `JSON.stringify` of `ACTIONS` with the list of its keys, and of `MAPS`, printed before and after the move by a throwaway script under `.runs/`, are byte for byte the same. The table of data files of `guidelines/coding-content-data.md` gets the two rows. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/action-rows-furnace.ts` · `src/browser/sim/data/map-checks.ts` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-55` simulation · `src/browser/sim/data/item-rows-dishes.ts` · `foundations/decisions.md:898-915` D-425 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:1487-1495` function-and-file-size
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/content-identifiers.test.mjs tests/balance/fingerprint.test.mjs` · `python -B -m unittest tests.invariants.test_new_mechanic_entries` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B -m unittest tests.quality.test_guideline_tables` · the two printed data compared before and after
- **Depends on:** none

## Passages of the task

none named

## Working copies

Your directory for working copies is `.runs/executor-1/`.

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
