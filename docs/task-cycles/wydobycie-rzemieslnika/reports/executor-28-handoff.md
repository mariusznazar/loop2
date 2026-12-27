# Handoff — executor of slice 28

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 28 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-28/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-28-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where you edit:** only files under ``. An absolute path that begins `src` or `.../tests` is the main checkout and is never written.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 28 — the trial of prices on a working „odkrywka”

- **Goal:** The price of the pickaxe and the number of sharpenings of the whetstone are tried on a second map with ore that stands in the memory of the cycle’s script alone and never in the game. Its data and program stand in `.runs/task-cycles/wydobycie-rzemieslnika/trial/working-pit.mjs`: the numbers of „Zbocze — żleb” with 7 °C, 7 ore, and stone on 0.5 of the tiles by 15; it keeps out ore, pickaxe, whetstone and stone; the program walks for the stone itself, two at a time by the first trial. The character is a craftsman with the practice and the clothing the maps before give, with „Ostrzenie”, and with „Rozłupanie” in the comparison with it, built by the script with the functions of the instrument. The trial passes when at once (a) sharpening wins over none and over new pickaxes in as many places of the backpack, for a character without branches of „Wydobycie” and for one with „Rozłupanie” on both sides, and (b) a whetstone made there does not win over walking for a stone. „Wins”: seeds 1–1000 cut at 4000 game minutes, at least 4 in 100 more; under that, seeds 1–4000 and 2 in 100. Where it does not pass, first the time or the price of the pickaxe changes, then the number of sharpenings, „Zbocze — żleb” is tuned again by the comparisons of slice 27, and the trial is repeated. Where no pair of numbers fits both maps, the gully decides and the results say so; the cycle does not wait. The human’s rules for heavy work hold: every run goes through `python .runs/heavy/heavy.py -- <command>`, in the background, with at least 5 GB of memory free and at most 2 worker processes; no full gate. The seeds are split into independent groups run in parallel, at most 2 processes at once, and the script is first checked on a few runs. A changed number changes its test here. The map, the program and the table go into the request, for task 15. From slice 27: the whetstone now holds 6 sharpenings, not 4 (the task lets the number move with the tuning and after this trial). `tests/sim/extraction-tools.test.mjs:60` and `tests/balance/craftwork.test.mjs:203` still expect 4 and fail: they follow the number this slice ends with. D-955 still says 4; it is corrected after this slice, not by it: name the final number in the report.
- **Change:** `.runs/task-cycles/wydobycie-rzemieslnika/trial/working-pit.mjs` · `.runs/task-cycles/wydobycie-rzemieslnika/trial/compare.mjs` · `.runs/task-cycles/wydobycie-rzemieslnika/trial/results.md` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/map-rows-ore.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/data.test.mjs` · `tests/sim/ore-maps.test.mjs` · `tests/sim/extraction-tools.test.mjs` · `tests/balance/craftwork.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:108-112` To do, item 12 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:128-134` Acceptance criteria, the comparisons · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:129-131` 9. The cycle’s own measurements · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:261-355` Context · `tests/sim/data.test.mjs:1160-1303` the items of the data
- **Model:** strongest — as slice 27
- **Risk:** none
- **Checks:** the script on seeds 1–20, then the trial · `npm test -- tests/sim/ore-maps.test.mjs` · `npm test -- tests/sim/data.test.mjs`
- **Depends on:** Slice 27

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-955: foundations/decisions.md:15804-15821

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
