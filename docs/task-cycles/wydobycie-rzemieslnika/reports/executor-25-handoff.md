# Handoff — executor of slice 25

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 25 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-25/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-25-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where you edit:** only files under ``. An absolute path that begins `src` or `.../tests` is the main checkout and is never written.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 25 — ore for the mage’s stock comes from the maps with ore

- **Goal:** In a measurement with an archetype other than the craftsman the raw list of a program is split into the marked materials it needs, itself or as ingredients, and the rest. The rest goes through today’s stock with today’s sources, so a list with no marked material asks for exactly the runs of today. The marked materials go through the same stock function a second time as the whole list, with the extraction sources alone as candidates: a map that stands before the measured one in the data, is measured with an archetype other than the mage, lays such a material of the list at a density above 0 and can be solved by that archetype; its runs are those of that archetype with its best program and practice; it may be supplied by another map of the craftsman, the supplier its own measurement had, one level deep. The join takes from those runs the marked materials alone, up to the count of the list; everything else they brought is dropped. The stock is complete where both parts are, its runs are the sum, and the report names the maps of both parts. A part that is not complete leaves the stock incomplete, and the thing that lacks its ore is not made. In a measurement with the craftsman nothing changes. The split and the join are one new file, `balance/extraction-stock.mjs`, before and after `stockSteps`, which does not change. Known limit, kept: a map of the mage that is itself a candidate and whose best program takes a thing of ore brings its stock out without it, and what a fill must reach leaves the marked materials out. On a marked map slice 24 has removed these things before the split. First failing test: on trial maps a mage’s program with a made-up thing of ore gets it from ore the craftsman’s runs brought out, and its chest holds no berry of those runs.
- **Change:** `balance/extraction-stock.mjs` · `balance/progression.mjs` · `balance/progression-text.mjs` · `tests/balance/extraction-stock.test.mjs` · `guidelines/coding-balance-instrument.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `guidelines/testing.md` · `foundations/decisions.md:15084-15105` D-477 · `foundations/decisions.md:15197-15214` D-952 · `foundations/decisions.md:15182-15195` D-982 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:61-74` 3. Which part of an ore map gives the mage’s stock · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:135-135` Acceptance criteria, Rzeczy z rudy · `balance/stock.mjs` · `balance/craftwork.mjs` · `balance/character.mjs:96-180` stockList, namedList, rawNamedList · `tests/balance/progression-fixture.mjs` · `foundations/invariants.md:1497-1505` instrument-game-agreement · `foundations/invariants.md:1517-1525` balance-instrument-repeatability · Foundation entries, rows 7 and 8
- **Model:** strongest — two runs of a stock joined without moving a present count
- **Risk:** none
- **Checks:** `npm test -- tests/balance/extraction-stock.test.mjs` · `npm test -- tests/balance/progression-archetype.test.mjs` · `npm test -- tests/balance/progression-feed.test.mjs` · `npm test -- tests/balance/progression.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 24 · Foundation entries, rows 7 and 8

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-982 — ore maps give the mage marked materials alone, their supplier, the marked maps — D-982
- Foundation entries, row 8 — D-477 — the extracted part brought out apart and joined — D-477

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-477: foundations/decisions.md:14935-14956
- D-952: foundations/decisions.md:15052-15069
- D-982: foundations/decisions.md:15033-15050
- instrument-game-agreement: foundations/invariants.md:1497-1505
- balance-instrument-repeatability: foundations/invariants.md:1517-1525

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
