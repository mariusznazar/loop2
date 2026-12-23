# Handoff — review of the return step

You are a fresh reviewer of one task cycle of the-way; you made none of the change. Worktree (run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/review/SKILL.md — read it whole. Read-only.
- Range: 34f0ec7a..de19ef78 (the return step), reviewed against the task (docs/task-cycles/wytwarzanie-rzemieslnika/task.md) and the entries the step writes or corrects.
- The author's report: docs/task-cycles/wytwarzanie-rzemieslnika/reports/return-report.md.
- The same review also covers the range 634d0a95..34f0ec7a, the change of the last slice (a list of a reference program, two CI
  fixes: a test case moved to the view tests, stryker.config.json), which had no review of its own; its report:
  docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-40-report.md. The choice of one stick and its measurement results are settled by the orchestrator;
  judge the code, the comment and the moved test.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-return-report.md (write it as a file). Working copies directory: .runs/review-return/
- A full balance measurement runs on this computer: no browser, no full test set, no balance run; test files one run at a time,
  only with at least 6 GB free. cycle.md is not yours to read.

## Working copies (copied from the cycle)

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

