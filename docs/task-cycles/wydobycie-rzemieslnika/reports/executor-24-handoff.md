# Handoff — executor of slice 24

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 24 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-24/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-24-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where you edit:** only files under ``. An absolute path that begins `src` or `.../tests` is the main checkout and is never written.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 24 — the mark „things of ore do not count here”, and the balance instrument that obeys it

- **Goal:** The data of a map can carry an optional mark that says things made of a material taken by extraction do not count there; it can only be set and has no „false”. It stands on Las — wataha (`forestPack`), Las — matecznik (`forestLair`), Las — jar (`forestRavine`) and Martwa strefa (`deadZone`). A rung takes it from the map that opens it, as it takes `measuredBy`, and the type of a rung’s data forbids it. The game reads it nowhere; the balance instrument alone does. First failing test: over the composed maps, exactly these four, their rungs and no other carry it. On a map whose data carry the mark the instrument removes every material taken by extraction and every thing whose recipe holds one, directly or through other pieces, before any ingredient is opened: from the take list, from the gear, with an enchantment of such a thing, and from the chest brought out as stock with its pieces, which closes the roundabout way over a map of the mage that stands before. It holds for whatever archetype measures the map. In the comparison with the opener (D-448) the things go on both sides where either map carries the mark. Where only the opened map carries it, the opener is played again without things of ore: today `withOpenerOf` in `progression.mjs` takes the opener’s earlier result, which would hold them. The stock itself is not brought out anew. Where no program names such a thing, every result, every shared count and every saved result stays as it is. The test for a thing of ore reads the marks of the data; one new file, `balance/ore-things.mjs`, holds it and the filter. Next failing test: on trial maps, a mage’s program with a thing of ore gets it on a map without the mark and not on one with it; then the roundabout way; then the opener played again.
- **Change:** `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/maps.ts` · `tests/sim/ore-mark.test.mjs` · `balance/ore-things.mjs` · `balance/character.mjs` · `balance/craftwork.mjs` · `balance/progression.mjs` · `tests/balance/ore-mark.test.mjs` · `guidelines/coding-balance-instrument.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:6846-6867` D-438 · `foundations/decisions.md:6905-6920` D-464 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:99-99` To do, item 8, Znak · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:76-84` 4. The mark · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `foundations/decisions.md:6869-6888` D-448 · `foundations/decisions.md:15182-15195` D-982 · `foundations/invariants.md:1517-1525` balance-instrument-repeatability · `foundations/invariants.md:1507-1515` balance-instrument-file-writes · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:98-100` To do, item 8 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:135-135` Acceptance criteria, Rzeczy z rudy · `tests/balance/progression-fixture.mjs` · `.claude/skills/loop2-balance/SKILL.md:252-411` What a reference program names · `foundations/invariants.md:1497-1505` instrument-game-agreement · Foundation entries, rows 6 and 7
- **Model:** strongest — an instrument every later map is judged by
- **Risk:** none
- **Checks:** `npm test -- tests/sim/ore-mark.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/balance/ore-mark.test.mjs` · `npm test -- tests/balance/progression-character.test.mjs` · `npm test -- tests/balance/craftwork.test.mjs` · `npm test -- tests/balance/progression.test.mjs`
- **Depends on:** Slice 20 · Foundation entries, rows 6 and 7

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-438 — fifth paragraph: the exception of things of ore, in the words the task gives — D-438
- Foundation entries, row 7 — D-982 — ore maps give the mage marked materials alone, their supplier, the marked maps — D-982

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-448: foundations/decisions.md:6850-6869
- D-438: foundations/decisions.md:6827-6848
- D-464: foundations/decisions.md:6886-6901
- D-982: foundations/decisions.md:15033-15050
- balance-instrument-repeatability: foundations/invariants.md:1517-1525
- balance-instrument-file-writes: foundations/invariants.md:1507-1515
- instrument-game-agreement: foundations/invariants.md:1497-1505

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
