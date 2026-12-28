# Handoff — review of the whole change

The person who requested this task cycle has delegated intermediate choices to the cycle. You made none of this change.

- Worktree (work only here): .runs/worktrees/szybsze-psucie-strykera, branch task/szybsze-psucie-strykera
- Method: `.the-way/task-cycle/review/SKILL.md` (read it whole). Review of the whole change.
- Range: e93e1c49d1d2ca86687d5684843b6314ec2add8c..902fb55f
- Frozen task (read it whole): `.runs/task-cycles/szybsze-psucie-strykera/task.md`. No spec, no plan, no slices.
- Author's report: `.runs/task-cycles/szybsze-psucie-strykera/reports/author-report.md`; its evidence beside it in `reports/evidence/`.
- Step 4 answers: trust boundary no; irreversible operation no.
- Select your own foundation and guidelines by the parts of the change.
- `main` moved before the cycle started: the saved version is 35, so the older versions of the field test are 26-34, more than the 26-33 the task names.

## Long runs

The author's Stryker runs of 15-26 minutes are listed with their times in the report (points 1 and 3 of "Acceptance evidence"). A run of yours of the same kind may take a limit of up to twice the time of such a run (for example 48 minutes against the 24:13 run of `program-check.ts:143-183`).

## Shared computer

Another session (loop2-piec) works beside you on this computer and uses the same queue and Stryker. Never change a file in another worktree.
- Before every test run or build check that at least 5 GB of memory is free.
- Run `tests/quality`, `npm ci`, Stryker and larger batches of tests always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; `--free 10` before the `--` when you want 6 test processes, which is allowed when at least 10 GB are free; otherwise 2 test processes (Stryker keeps the `concurrency` of its configuration).
- Wait for a result with the completion notification or a loop that checks for it, never a fixed sleep.
- Do not run the full local gate; CI runs it on the request.
- At most one browser at a time, at least 6 GB free, headless (none should be needed).

## Working copies

Your directory for working copies: `.runs/review-whole/`.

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


## Report and records

- Report path: `.runs/task-cycles/szybsze-psucie-strykera/reports/review-whole-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, although a general note says subagents return findings as text.
- `cycle.md` and the other files of the record directory beside those named here are not yours to read.
- Questions come back to the orchestrator (your return), never to the human or another session.
