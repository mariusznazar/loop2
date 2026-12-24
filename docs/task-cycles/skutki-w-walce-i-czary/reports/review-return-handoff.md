# Handoff — the review of the return step

You review the return step of a task cycle of the-way, read-only, as an agent that did not make it. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (read from its root): `.runs/worktrees/skutki-w-walce-i-czary-wpisy`, detached at 0487d48f, with `node_modules` installed. Other agents work in other worktrees of the task.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole. Range: `d2d1184b..0487d48f`.
- The return step: `.the-way/task-cycle/skill/return_step.md`; its report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/return-report.md`. Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md` (*Settlements to record*). The entries under review are those the report's table lists.
- The report says no break of the code was run to show that the named tests catch it: judge whether each removed part of a *Verification* pair is held by the test the clause names.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-return-report.md`, written as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/review-return/`.
- Memory: Node tests with at most 3 processes; no full gate, no `progression`.

## Working copies (copied word for word)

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
