# Handoff: review of the return step — zasada-psucia-kodu

The person who requested this cycle delegated intermediate choices to the orchestrator. Never
label an answer as that person's approval. You did not make this change. Read-only on the branch.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

- Worktree (your root): `the task's worktree`. Range: `8538673b7..8a700b9c5`.
- Method: `.the-way/task-cycle/review/SKILL.md`. Review against the task and the entries the return step corrects.
- Frozen task: `.runs/task-cycles/zasada-psucia-kodu/task.md`.
- The return step's report: `.runs/task-cycles/zasada-psucia-kodu/reports/return-author-report.md`; what the step is: `.the-way/task-cycle/skill/return_step.md`.
- Read D-94, D-244, D-179 in `foundations/decisions.md` and `guidelines/testing.md`, section "Mutation testing".
- Your directory for working copies: `.runs/review-return/`. Report: `.runs/task-cycles/zasada-psucia-kodu/reports/review-return-report.md` (input of the cycle's scripts).

## This computer (binding)

Check at least 5 GB of memory free before a test run; tests in 2 processes; larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; never `--free 10`; no full gate locally.
