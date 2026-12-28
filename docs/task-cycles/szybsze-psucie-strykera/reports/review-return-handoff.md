# Handoff — review of the return step

You made none of this change. Method: `.the-way/task-cycle/review/SKILL.md` (read it whole). Variant: review of the range the return step committed.

- Worktree: .runs/worktrees/szybsze-psucie-strykera, range 8e5230b5..6bb1ac9c
- Frozen task: `.runs/task-cycles/szybsze-psucie-strykera/task.md`
- Review against the task and the entries the return step writes or corrects (the fact `stryker-mutant-first-failure`, D-94). Author report: `reports/return-report.md`.
- The author of the step read D-73, D-206, D-413 and D-950 with long lines cut: read whole those of them that bear on your range.
- Before any test run or build check at least 5 GB of memory is free; larger batches only through `python .runs/heavy/heavy.py -- <command>` in the background; no full local gate. Never change a file in another worktree.
- Working copies: `.runs/review-return/` of the worktree.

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


- Report: `.runs/task-cycles/szybsze-psucie-strykera/reports/review-return-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. `cycle.md` and other files of the record directory not named here are not yours to read. Questions come back to the orchestrator.
