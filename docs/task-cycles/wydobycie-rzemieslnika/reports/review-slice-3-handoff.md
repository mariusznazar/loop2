# Handoff — reviewer of slice 3

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/review/SKILL.md`; you review a slice you did not make.
- **Stage and boundary:** review the range 60d9f476..53e63d9e (slice 3 of the plan); read-only, no commit.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/review-slice-3/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/review-slice-3-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.

## What you get beside the slice

- The executor's report: `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-3-report.md`.
- The risk the slice carries: a trust boundary, the refusal of the saved game; check crafted input at it.

## The slice's section of the plan, word for word

### Slice 3 — the tests of the strict load and of the generators at version 33

- **Goal:** The tests that write out the version or the fields of a saved map run, `tests/sim/saved-game.test.mjs` and `tests/sim/simulation-randomness.test.mjs`, hold version 33 and `extractionRandom`, the field slice 2 brought. New cases: a document whose `extractionRandom` is absent or no unsigned 32-bit number is refused as `shape`; two map runs of one seed start it alike, and it differs from the state of every other generator. From slice 2 and its review: `tests/sim/saved-game.test.mjs` does not fail after slice 2 although it still calls version 32 current (about lines 276-277) and its `DOCUMENT_OF_VERSION` has no entry for 32; both follow version 33. No failing test points there.
- **Change:** `tests/sim/saved-game.test.mjs` · `tests/sim/simulation-randomness.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `foundations/invariants.md:1077-1085` save-version · `foundations/invariants.md:165-174` map-run-repeatability
- **Model:** same — raised by the orchestrator at the plan's review: its reading stands near the size limit and it shapes data or saved state that later slices build on
- **Risk:** trust boundary — the refusal of the saved game
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/simulation-randomness.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- save-version: foundations/invariants.md:1077-1085
- map-run-repeatability: foundations/invariants.md:165-174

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
