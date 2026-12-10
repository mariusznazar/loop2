# Handoff: reading of the neighbouring decisions

You are a reviewer in a correction of a task cycle of the-way on the product loop2. You made none of the change and did not write its reviews. The person who requested this cycle has delegated its intermediate choices to the orchestrator.

- Worktree: the task's worktree, branch `task/warunki-i-laczniki-regul`, head 1c39bdd2; the task's base is 2db16d16. The request is open: https://github.com/mariusznazar/loop2/pull/211. Dependencies are installed; Ruff is `.runs/quality-venv/Scripts/ruff.exe`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`. The cycle's reports lie beside it in `reports/`.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`). Another agent changes the worktree while you work: read the change at its fixed commit — make your own worktree of 1c39bdd2 under your directory, as "Working copies" below gives, and read and run there, or read by `git show`.
- What you do: the review of the whole change (`reports/review-whole-report.md`, *Unread material*) read these decisions that bear on the change only by their binding sentences, and the human asks that a fresh reviewer read them whole: D-40, D-279, D-93, D-131, D-206, D-308, D-310, D-342, D-396, D-401 of `foundations/decisions.md`, each with its *Rationale*, *Rejected* and *Verification*. Judge the change 2db16d16..1c39bdd2 against them. The tasks that come next in the queue write new lines of the chronicle, the combat paragraph, the screen Postać and the colour roles, so a clash with the reasoning of these entries is what matters.
- Checks: never run `npm test` without a file nor the full `progression` measurement.
- Your directory for working copies: `.runs/review-reading/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/review-reading-report.md`, written as a file, with **Unread material** and **Searches not found or unclear**; its first line is the one the method gives. Return that line, a one-line check result and the report's path.
- `cycle.md` is not yours to read.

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
