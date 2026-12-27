# Handoff — executor of slice 27

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 27 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-27/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-27-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where you edit:** only files under ``. An absolute path that begins `src` or `.../tests` is the main checkout and is never written.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 27 — „Zbocze — żleb” is tuned

- **Goal:** The numbers of `slopeGully`, and its program, are set so that the map can be solved (D-438), is harder than Zbocze (D-448) and every comparison of *Acceptance criteria* for it holds. The script is `.runs/task-cycles/wydobycie-rzemieslnika/trial/compare.mjs`, the results `.runs/task-cycles/wydobycie-rzemieslnika/trial/results.md`; both lie in the cycle’s record, which no commit takes until the request. The script uses the functions of the built game and of the instrument, builds the character as `progression` does for the map, adds „Ostrzenie” and what a comparison asks above that, and sets the numbers of a single piece itself; the results say what was added. Each comparison plays the same seeds, 1–1000, cut at 4000 game minutes; „wins” is at least 4 solved in 100 more, and under that the comparison is repeated on 1–4000 where 2 in 100 suffice. The pickaxe is of a maker of level 4 unless the criterion says otherwise. The comparisons: sharpening against none (makers of level 1 and 4, full „Wytrzymałe narzędzia”, each branch of „Wydobycie” alone in full, „Bogata żyła” with full „Wytrzymałe narzędzia”); sharpening against new pickaxes in as many places of the backpack, also with „Rozłupanie” on both sides; 3 stones with a whetstone made there win over 3 stones without, and the whetstone made there with no stone loses to the best stock of stones; the best stock of stones does not win over one whetstone brought. In the first the program that sharpens and the one that does not make no new pickaxe. Other sets of branches and the reference program are told without a condition. The target, on a start, is 14 to 50 solved in 100 by `progression` for the best program; outside it the cycle goes on and tells it. The price and the uses of the pickaxe and of the whetstone may move within the task’s rules; a changed number changes its text and its test in this slice, and any other test it breaks is named in the report. Every setting tried stands in the results. Where none works the slice returns with the settings and their results, and the cycle stops with a question. The human’s rules for heavy work hold: every run goes through `python .runs/heavy/heavy.py -- <command>`, in the background, with at least 5 GB of memory free and at most 2 worker processes; no full gate. The seeds are split into independent groups run in parallel, at most 2 processes at once, and the script is first checked on a few runs. The texts of the map follow its numbers. From slice 26: the measured share depends strongly on the seeds of the maps before the gully (45 % on seeds 1–100, 21.7 % with 60 seeds everywhere, the stock then not gathered in full): settings are compared only with those seeds equal, and the share is judged on the seeds the measurement of the instrument uses by default.
- **Change:** `src/browser/sim/data/map-rows-ore.ts` · `src/browser/sim/data/items.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/ore-maps.test.mjs` · `tests/sim/data.test.mjs` · `.runs/task-cycles/wydobycie-rzemieslnika/trial/compare.mjs` · `.runs/task-cycles/wydobycie-rzemieslnika/trial/results.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `foundations/decisions.md:6846-6867` D-438 · `foundations/decisions.md:6869-6888` D-448 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:104-107` To do, item 11 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:128-134` Acceptance criteria, the comparisons · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:129-131` 9. The cycle’s own measurements · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:261-355` Context · `.claude/skills/loop2-balance/SKILL.md:530-594` Adding a rung of the ladder and checking it · `balance/engine.mjs` · `tests/sim/data.test.mjs:1160-1303` the items of the data
- **Model:** strongest — a search over numbers judged by many conditions at once
- **Risk:** none
- **Checks:** `npm test -- tests/sim/ore-maps.test.mjs` · `npm test -- tests/sim/data.test.mjs` · the script on seeds 1–20, then the comparisons · `npm run --silent balance -- progression --maps slopeGully --tuning-seeds 1-100 --jobs 2 --saved .runs/pomiary/saved`, the solved share and „Harder than the opener”
- **Depends on:** Slices 20, 21, 25 and 26

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-438: foundations/decisions.md:6827-6848
- D-448: foundations/decisions.md:6850-6869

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
