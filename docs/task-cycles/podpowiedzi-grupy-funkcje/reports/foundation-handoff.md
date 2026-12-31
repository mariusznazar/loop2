# Handoff — agent of the plan's Foundation entries

You act under the delegation of the user who started the task cycle; your answers are never the human's approval.

- Worktree: the task's worktree (work from its root). Base of your work: 089ac980dfa8f15078fb590a7928995da9896a1a (branch task/podpowiedzi-grupy-funkcje).
- Stage: write the entries of the plan's *Foundation entries* (the foundation step of the planned route). Boundary: entries only, no product code and no tests; commit them and return.
- Method: .the-way/task-cycle/change/SKILL.md (`make-change`) and .the-way/task-cycle/skill/foundation_step.md, each read whole; the SKILL.md of an element when you write an entry of it, at the path foundation_step.md gives.
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md — its *Settlements to record* (7 rows), and the questions and To do points they cite.
- Plan: .runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md — section *Foundation entries* (lines 7-19).
- New decisions are numbered from D-1190 to D-1199, no other numbers.
- Fact for your writing: four lines `decision:` in tests/view quote the sentence of D-482 that a step or a window moves nothing; the foundation check compares such quotes with the entry's words. The slices of the plan (1 and 4) update the quotes that change.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/foundation-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file. Give each entry its row number of the plan.
- Working directory for your copies: .runs/foundation/
- Do not read cycle.md or other agents' files of the record directory.
- Limits of this computer: another session runs beside this one; run no full gate and no browser.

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
