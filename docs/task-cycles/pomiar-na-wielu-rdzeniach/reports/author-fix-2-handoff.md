# Handoff — the fix of the finding of the review of the return step, task `pomiar-na-wielu-rdzeniach`

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator of the cycle. You do not ask the human; your questions go to the orchestrator through your report. Never label an answer or a choice as that person's approval.

## Where you work

- The same worktree and branch: `the task's worktree`, branch `task/pomiar-na-wielu-rdzeniach`. The shell starts in another checkout: change into the worktree in every command.
- Your directory for working copies stays `.runs/author/`.
- Your report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-fix-2-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if your tool refuses the write, return the report whole as your answer.

## Your stage and its boundary

- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings".
- Findings file: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/review-return-findings.md`. The review's report, `reports/review-return-report.md`, is yours to read as well.
- The fix's range runs from the reviewed head `02c95a8c8130e5a49ca81a7661633791afee0add`. Commit your fix and return before its review. Push nothing.
- The Minor findings of that review are not part of this fix.

## Running things on this computer

- Long measurements of the cycle run in the background now, from `.runs/correction-1/`: do not touch that directory, start no full `progression` and no run on many threads, and stop only processes you started yourself.
- The full suite is not yours to run: never run `npm test` without naming test files.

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
