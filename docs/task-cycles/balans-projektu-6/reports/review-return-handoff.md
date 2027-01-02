# Handoff — review of the return step

The user delegated intermediate choices to the orchestrator; return questions to it, never to a human.

- Worktree: the worktree of the task (branch task/balans-projektu-6). Work from its root.
- Method: read whole `.the-way/task-cycle/review/SKILL.md`. Stage: the review of the return step's commits. Read-only.
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Rules for running things: at least 5 GB of memory free before any test or build; tests in 2 processes at most; wait for a result with a loop, not a fixed sleep; `tests/quality`, `npm ci` and larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; a probe that breaks code runs only the test meant to catch it; never the whole test set nor the whole of `tests/sim` or `tests/view`; `progression` never on this computer.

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

- Range: base 7be0d092c, head 782e0336c.
- Frozen task: `.runs/task-cycles/balans-projektu-6/task.md` (To do, Decisions in play, Settlements to record).
- The return step's report: `reports/return-report.md`. Its method: `.the-way/task-cycle/skill/return_step.md`.
- Foundation by identifier, each whole: D-980, D-1030, D-449, D-448.
- Guidelines, each whole: `guidelines/coding.md`.
- Report path: `.runs/task-cycles/balans-projektu-6/reports/review-return-report.md`
- Working copies: directory `.runs/review-return/`.
