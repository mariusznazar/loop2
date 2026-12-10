# Handoff: review of correction 1

You are the reviewer of a correction in a task cycle of the-way on the product loop2. You made none of it. The person who requested this cycle has delegated its intermediate choices to the orchestrator.

- Worktree (work from its root): the task's worktree. Dependencies are installed.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`).
- Range to review: 1c39bdd2..3754a801. Read-only.
- In place of a findings file: the human's remarks, `reports/correction-1-remarks.md` of the cycle's record, and, for commit 5e46c0a2, the fix of a blocking finding, `reports/review-reading-findings.md`.
- Report of the correction, with the fix and its return step: `reports/correction-1-report.md`. The orchestrator answered the agent's questions so: the tutorial hint over the group header stays unchanged, since D-482 gives that a hint moves nothing and covers what lies under it and the remarks carry no change of it — the request puts it before the human; the world-area width gets one sentence in the `loop2-play` skill and no change of the product; the undo stays as the remark scopes it. The return step was taken by the agent of the correction: check the entries it touched against the code too.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`.
- Trust boundary and the operation that cannot be undone stand as before (the correction should touch neither).
- Checks: never run `npm test` without a file nor the full `progression` measurement.
- Your directory for working copies: `.runs/review-correction-1/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/review-correction-1-report.md`, written as a file, with **Unread material** and **Searches not found or unclear**; its first line is the one the method gives. Return that line, a one-line check result and the report's path.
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
