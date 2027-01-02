# Handoff — the review of the whole change

The person who requested this cycle has delegated intermediate choices to the cycle's orchestrator. Never label an answer as that person's approval.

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

Your directory for working copies: `.runs/review-whole/`.

## Where and what

- Worktree: `the task's worktree`, branch `task/pomiary-po-projektach`. Read-only review.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), the review of the whole change. Read it whole.
- Range: `060e67a257e53a32bf246bc86064997242bb5867..476b622a2`. The change was made by one author without a plan and without a spec.
- Frozen task, read whole: `.runs/task-cycles/pomiary-po-projektach/task.md`.
- Author's report: `.runs/task-cycles/pomiary-po-projektach/reports/author-report.md`.
- The measurement scripts and their raw outputs, which the task puts in the record and not on the branch: `.runs/task-cycles/pomiary-po-projektach/scripts/`. They are part of what the task delivers: the figures written into the foundation and into the author's ready text for the request rest on them, so check that each script measures what the task asks and that each figure matches its raw output. The record is committed with the request, and no script of it may hold an absolute path.
- Your report: `.runs/task-cycles/pomiary-po-projektach/reports/review-whole-report.md`. It is the input of the cycle's scripts, so write it as a file.
- `cycle.md` and other files of the record directory are not yours to read, save the ones named here.
- Two questions at start: no trust boundary, no irreversible operation. Select your own foundation and guidelines by the parts of the change.

## Computer rules (binding)

- The repository is public: no private paths in commits.
- Before every test run and build check that at least 5 GB of memory is free. Tests run in 2 processes; wait with a loop, not a fixed sleep.
- Larger batches of tests, `tests/quality` and `npm ci` run in the background through the shared queue: `python <the shared queue script, outside the task's worktree> -- <command>`.
- Code broken on trial runs only with the test meant to catch it. No browser is needed.
- Held back from you: the whole test suite, the whole directories `tests/sim` and `tests/view`, and the product gate. CI runs them on the request the orchestrator opens after your review. The timing measurements of point 3 need not be repeated: they take a quiet computer; judge them from the script and the raw output.
