# Handoff: reviewer of the merge of main

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You made none of this change; you review it, read-only.

- Worktree (work from its root): the worktree's root
- Method: `.the-way/task-cycle/review/SKILL.md` — read it whole; yours is the review of a merge of the target branch.
- The merge commit: 55eea958, parents 31365f90 (the task's reviewed head) and 7a970dd2 (`origin/main`). The task's branch stood on bf4a94ca of task 5 (wytwarzanie), which has since reached main.
- The question: do the two sides still hold together, and which foundation entries did the merge bring in that bear on the parts the change touches (WAY-150)?
- The merge's report: `reports/merge-report.md`. Task and spec: `docs/task-cycles/mechanizm-zamowien/task.md`, `spec.md`.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/merge-review-report.md`. The report file is the input of the cycle's scripts, so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/review-merge/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks: no full gate; one test run at a time, at most 3 test processes; no `progression`, no StrykerJS. Another session measures on this computer: keep the load low and run only focused tests you need. CI on the request runs the whole gate, the browser tests included.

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
