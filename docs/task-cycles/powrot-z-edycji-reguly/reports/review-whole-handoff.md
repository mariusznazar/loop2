# Handoff: review of the whole change, task `powrot-z-edycji-reguly`

The person who requested this cycle has delegated intermediate choices to the orchestrator; no
answer you get is that person's approval.

- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change. You made none of it.
- Worktree: `the task's worktree`, the-way pinned at
  `d1746f451396b8a38e49c22eb75156fcd703d8ed`. Read-only: change no tracked file.
- Range: `0614ae2fbf5c4d2dab2285a8aa69570fc0fa5c8d..5c795a486`.
- The frozen task, read whole: `.runs/task-cycles/powrot-z-edycji-reguly/task.md`. No spec, no plan.
- The author's report: `.runs/task-cycles/powrot-z-edycji-reguly/reports/author-report.md`.
- Two questions at start: no trust boundary, no irreversible operation.
- You select your own foundation and guidelines by the parts of the change.
- The task's D-numbers come from D-1220 to D-1229. The saved-game version must not rise.
- The full gate is not run on this computer; CI on the request is the full run.
- Report: `.runs/task-cycles/powrot-z-edycji-reguly/reports/review-whole-report.md`. The report file
  is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it.
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.

## Rules of this computer (the human's instruction; they bind your subagents too)

Two other sessions work on this computer at the same time and memory is short.

- Before every test run and every build, check that at least 5 GB of memory is free.
- Run tests in 2 processes.
- Wait for a result with a loop that looks for the end of the run, never with one fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run always in the background through
  the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- When you break code on purpose to see a test fail, run only the test meant to catch it.
- Never run the full gate here; CI on the request is the full run.
- One browser at a time, only with at least 6 GB free, without a window (headless).

## Working copies

Your directory for working copies is `.runs/review-whole/`. Copied word for word:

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
