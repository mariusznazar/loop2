# Handoff: review of the return step

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as their approval.

- Worktree (read only, run every command from its root): the task's worktree
- Method: .the-way/task-cycle/review/SKILL.md, the review of the return step's commits.
- Range: 34abf07881c9e9f462848d5e5335c541f254d2fb..4495dfb9 (one commit).
- Against the frozen task .runs/task-cycles/usuwanie-rzeczy-ze-skrzynki/task.md (read whole) and the entries the return step writes or corrects: the screen Siedziba and the list of accounts in guidelines/styleguide-browser-view.md; D-983 and D-984 in foundations/decisions.md, whose sentences the added test lines hold. The step's report: .runs/task-cycles/usuwanie-rzeczy-ze-skrzynki/reports/author-return-report.md.
- Guidelines, each whole: guidelines/styleguide-browser-view.md, guidelines/testing.md, guidelines/coding.md.
- Your directory for working copies: .runs/review-return/
- Report: .runs/task-cycles/usuwanie-rzeczy-ze-skrzynki/reports/review-return-report.md; it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file. Do not read cycle.md or other files of the record directory beyond those named here. You have no skill tool.

## Limits of this computer (binding, from the requester)

- A full balance measurement runs in the background from .runs/worktrees/wydobycie-rzemieslnika. Do not stop it, do not touch that directory, do not remove any directory under .runs/worktrees/.
- Before every run of tests and before every build check that at least 5 GB of memory is free.
- Tests run in 6 processes when at least 10 GB are free (queue with `--free 10`, LOOP2_INVARIANT_PROCESSES=6), otherwise in 2.
- tests/quality, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py [--free GB] -- <command>`.
- Wait for a result with a loop on a condition or the completion notification, never a fixed sleep.
- Do not run the full gate (`npm test`) locally; CI on the pull request runs it. Run the checks your change affects.
- One browser at a time, headless, only with at least 6 GB free; close it when done.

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
