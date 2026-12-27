# Handoff — executor of slice 30

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 30 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-30/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-30-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where you edit:** only files under ``. An absolute path that begins `src` or `.../tests` is the main checkout and is never written.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 30 — the tests of the simulation hold both maps

- **Goal:** The tests of the simulation that write out every map hold „Zbocze — żleb” (`slopeGully`, opened by Zbocze, right after `forestWolfTrail2`, slice 20) and its harder rung „Zbocze — żleb II” (`slopeGully2`, right after it, slice 29), with the numbers the tuning left. `tests/sim/data.test.mjs` holds the first already and gets the rung. The test of the items that do not go in holds ore and pickaxe for both, with the pickaxe in the hand going in, and stone, cord and whetstone going in. Where slice 29 dropped the rung, they hold „Zbocze — żleb” alone. Every number a test holds comes from the data of the map; where such a test fails for another reason, the fault is reported and not written into the expectation. From slice 29: `tests/sim/rules.test.mjs` (about line 191) fails because `src/browser/view/credits.ts` names "ore" (the icon of ore, slice 21), and `tests/sim/former-names.test.mjs` objects to the same; this slice makes both pass, with the smallest change the rule of each test allows, and says in its report why that change keeps the rule.
- **Change:** `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/map-run-tiles.test.mjs` · `tests/sim/order-data.test.mjs` · `tests/sim/kept-out-items.test.mjs` · `tests/sim/rules.test.mjs` · `src/browser/view/credits.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `foundations/decisions.md:6937-6952` D-466 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:74-93` To do, item 7 · `tests/sim/data.test.mjs:113-272` the regions, the order and the openers · `tests/sim/data.test.mjs:498-621` the rungs and the order maps · `tests/sim/data.test.mjs:2589-2618` the solving conditions
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/map-run-tiles.test.mjs` · `npm test -- tests/sim/order-data.test.mjs` · `npm test -- tests/sim/kept-out-items.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 20 and 29

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-466: foundations/decisions.md:6918-6933

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

## Working copies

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
