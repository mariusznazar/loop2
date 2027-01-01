# Handoff — review of the reconciliation with the target branch

You act under the delegation of the person who asked for this cycle; questions go to the orchestrator.

- Worktree: the task's worktree (task/krajobrazy-krain).
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the merge. Read-only.
- The merge: commit 8351689ce, parents e4e5ff523 (the task branch) and origin/main 4cd1e2ac5. The question: do the two sides still hold together.
- The frozen task: `.runs/task-cycles/krajobrazy-krain/task.md`. Report of the merge: `reports/merge-report.md` under the record directory.
- Foundation entries the merge brought in or changed near the parts the change touches (`foundations/decisions.md`): D-128 D-164 D-165 D-166 D-21 D-22 D-312 D-350 D-363 . Read those that bear on the scene and the journey, and the task's D-1490, D-1491.
- Your directory for working copies: `.runs/review-merge/`.
- Report: `.runs/task-cycles/krajobrazy-krain/reports/review-merge-report.md` (input of the cycle's scripts, write it as a file). `cycle.md` and other files of the record directory are not yours to read.
- Constraints: no full test set, no full gate (CI runs them). Only test files concerned, `--test-concurrency=2`, at least 5 GB of memory free; larger batches, `tests/quality` and `npm ci` in the background through `python .runs/heavy/heavy.py -- <command>`. No browser needed.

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
