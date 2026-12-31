# Handoff — the return step

The person who requested this cycle has delegated intermediate choices to the orchestrator. You are a fresh agent that takes the return step (step 11 of `implement-task`).

- Read whole: `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`; your method for changing files is `.the-way/task-cycle/change/SKILL.md`.
- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso, head fe072a83d. Do not push.
- Base of the task: 41339c38bb9069d641334a831165bf981af6c45c. The branch holds a merge of `main` (74400c7b9), which is not the task's change.
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md`. Plan: `docs/task-cycles/tusze-i-mieso/plan.md` (rows of *Settlements to record* stand in its section *Foundation entries*). No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/return-report.md`.
- Your directory for working copies: `.runs/return-step/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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


## Named by earlier agents and not yet corrected

Read `docs/task-cycles/tusze-i-mieso/reports/fix-whole-report.md` (*Defects left uncorrected*) and `docs/task-cycles/tusze-i-mieso/reports/review-fix-whole-report.md` (the two new Minor): the places there that state what the change altered (room counted in pieces) are yours as such places; do not leave them because a review graded them Minor. The reference programs' comment at `tests/sim/reference-programs.mjs:2708` is among them.

## Checks

At least 5 GB of memory free before a test run; tests in 2 processes; wait by a loop; larger batches in the background through `python <the shared queue script of the main checkout> -- <command>`; no full gate. Run each test file you touch, the foundation check, `python -B .the-way/instruction-files/check_instructions.py`, ESLint and Prettier on the changed files. The directory `.runs/proof/` is in use by the orchestrator: leave it alone.
