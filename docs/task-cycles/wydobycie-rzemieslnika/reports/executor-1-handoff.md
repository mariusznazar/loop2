# Handoff — executor of slice 1

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 1 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-1/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-1-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Differences from your section's text:** do not run any `progression` measurement, neither before nor after, and make no `.runs/move-proof/` copy: the "before" file already stands in the record (`measurements/progression-base.txt`) and the orchestrator runs the "after" full measurement on your commit itself. Your checks are the focused tests and the size test.

## Your section of the plan, word for word

### Slice 1 — two moves out of full files, proven by a full measurement

- **Goal:** No behaviour changes. `program.ts` (799 lines of code) and `understanding.ts` (793) stand at the limit of 800 of D-425 and later slices add to both. `repairRefusal` and `repaired` move whole from `program.ts` to `mending.ts`, which already holds sharpening and patching. `sameRevelation` and `happened`, with the private helpers only they use (`eventOf`, `tileHoldings`, `meetings`, `usedByARecipe`, `backpackIsFull`, `craftingsOfAny`), move whole from `understanding.ts` to the new file `src/browser/sim/revealing-events.ts`; `discover` and `newlyRevealed` stay. No re-export; `landing.ts` and the tests that import a moved name take it from its new file; neither new home imports from the file it left. The table of `guidelines/coding-simulation-module.md` gets the new file. No measurement is made before the change: `measurements/progression-base.txt` in the cycle’s record directory `.runs/task-cycles/wydobycie-rzemieslnika/`, a copy of the kept full measurement `.runs/pomiary/full/progression-238c6ce5.txt`, serves as the one before, for this move and for the comparison of the mage’s maps at the end. The fingerprints of the base differ from its two lines, since `src/browser/sim/data/movements.ts` and `src/browser/sim/data/scene.ts` changed after it; nothing else in `src/browser/sim`, `balance` and the reference programs did, so the comparison is of the numbers and not of the fingerprints. After the move one full measurement is made, of a copy of this slice’s commit built in `.runs/move-proof/` of the worktree, in the background, with the result in `measurements/progression-move-full.txt` of the record; the next slice is written meanwhile. This slice counts as finished only when that result equals `progression-base.txt` in every number and every line above the two fingerprint lines; a difference is a fault of this slice. The slice’s agent starts the run and returns; its report names the command, the path of the result and `.runs/move-proof/` as what is left and why, and the orchestrator compares the two files and then removes that directory.
- **Change:** `src/browser/sim/program.ts` · `src/browser/sim/mending.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/revealing-events.ts` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `foundations/decisions.md:919-936` D-425 · `.claude/skills/loop2-balance/SKILL.md:460-529` The quick and the full measurement · `.claude/skills/loop2-balance/SKILL.md:595-624` Changes that need a measurement before the merge · `.claude/skills/loop2-balance/SKILL.md:671-723` Threads, Where results go
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/mending.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `python -B -m unittest tests.quality.test_function_and_file_size` in the background through `python .runs/heavy/heavy.py -- <command>`, in the background, with at least 5 GB of memory free and at most 2 worker processes · `npm run --silent balance -- progression --full --jobs 2 --out .runs/task-cycles/wydobycie-rzemieslnika/measurements/progression-move-full.txt` run in `.runs/move-proof/` after the change, through `python .runs/heavy/heavy.py -- <command>`, in the background, with at least 5 GB of memory free, then its comparison with `measurements/progression-base.txt`
- **Depends on:** none

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-425: foundations/decisions.md:919-936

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
