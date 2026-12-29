# Handoff — review of the whole change

The human who requested this cycle delegated intermediate choices to the orchestrator; none of its answers is the human's approval.

- Worktree: the task's worktree — branch task/reczny-start-testow. Range to review: f3b324a5b34c99a91142e3ec2bc78e22f27aa2ff..e2a646b72b3b67cb67f4fa686e95e7a7416615c6
- Method: .the-way/task-cycle/review/SKILL.md (review-change). You made none of the change. Read-only for the product.
- Frozen task (read whole): .runs/task-cycles/reczny-start-testow/task.md. No spec, no plan, one author.
- Author's report: .runs/task-cycles/reczny-start-testow/reports/author-report.md
- Trust boundary: yes — .github/workflows/tests.yml takes in code from outside the repository; check crafted input there. No irreversible operation.
- Select your own foundation and guidelines by the parts of the change (guidelines/testing.md whole).
- Item 7 of the task (the manual run on GitHub, its link and time in the request) is done by the orchestrator after this review; it is not part of the range.
- origin/main has moved past the base; reconciliation is the orchestrator's, not yours.
- Directory for working copies: .runs/review-whole/ — report: .runs/task-cycles/reczny-start-testow/reports/review-whole-report.md . The report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file. cycle.md and other files of the record directory not named here are not yours to read.
- Rules of this computer: before any test check at least 5 GB of memory is free; tests in 2 processes; tests/quality and larger batches always in the background through the shared queue: python <the shared queue script of this computer, outside the repository's tracked files> -- <command>; wait with a loop, never a fixed sleep; break code on purpose only with the test that has to catch it; do NOT run the full gate. A focused run is `npm test -- <test file>`.

## Working copies (word for word)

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
