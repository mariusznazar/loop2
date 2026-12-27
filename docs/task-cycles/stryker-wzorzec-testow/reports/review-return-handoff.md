# Handoff — review of the return step

You act under the delegation of the person who requested this task cycle. You did not make the change. Your work is never that person's approval.

- Worktree (your root): `the root of the worktree`
- Method: `.the-way/task-cycle/review/SKILL.md` — review of the return step
- Range: `265c3a33927e119b02dca8fe85acf1549e62da63..40efdc895ce4283f0124b11cd129fded62b6b9d3`
- Review it against the frozen task `.runs/task-cycles/stryker-wzorzec-testow/task.md` and the entries the return step writes or corrects: environment fact `glob-pattern-negation`, *Rests on* of the invariant `mutation-test-selection`, *Verification* of D-94.
- Also read: D-94, the invariant `mutation-test-selection`, the environment fact `stryker-test-file-patterns`.
- Author's report of the step: `reports/author-return-report.md` in the same record directory.
- Trust boundary touched: no. Irreversible operation: no.
- Your directory for working copies: `.runs/review-return/`
- Report: `.runs/task-cycles/stryker-wzorzec-testow/reports/review-return-report.md`. The report file is the input of the cycle's scripts, so write it as a file.
- Do not read `cycle.md` or other files of the record directory that this handoff does not name. Do not run the product's full gate or larger test batches: only Python and documents changed here.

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
