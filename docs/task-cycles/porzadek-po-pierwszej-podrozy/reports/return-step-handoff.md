# Handoff — return step

The person who requested this cycle delegated intermediate choices to the orchestrator.
- Worktree: the task's worktree (task branch, head 74cc2f4ac, base 62b15e56e). No one else writes in it now.
- Method: .the-way/task-cycle/change/SKILL.md, and read whole .the-way/task-cycle/skill/foundation_step.md and .the-way/task-cycle/skill/return_step.md. Your stage: the return step.
- Frozen task: .runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md (read whole). Plan: .runs/task-cycles/porzadek-po-pierwszej-podrozy/plan.md.
- Reports you may read: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/executor-1-report.md (it names D-830 and D-835 as places that name the map run alone), executor-2-report.md, executor-3-report.md, foundation-report.md, review-whole-report.md and review-whole-second-fix-report.md (its Minor finding on D-128's *Rejected* is a Minor of a fix review: it goes to the request's list, not yours to fix; *Rejected* and *Rationale* stay as they are).
- Your report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/return-step-report.md (write it even if your tool warns about report files).
- Do not read cycle.md or other files of the record directory except those named here.
- Commit by path on the task branch, do not push. Decision numbers, if any new one were needed: D-1610 to D-1619.
- Machine rules: tests only by file, 2 processes, through `python .runs/heavy/heavy.py -- <command>` for batches; no whole directories. The repository is public: no private or absolute path in any committed file.
- Other sessions work beside: one changes journey-scene backgrounds and lands' data, one maps and dishes.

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

