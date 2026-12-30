# Handoff — review of the whole change, gwiazdy-w-nocy

The person who asked for this cycle delegated intermediate choices to the orchestrator. Stage: review of the whole change, read-only, by an agent that made none of it.

- Worktree: the task's worktree
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change.
- Range: 691d0f6f676b63a2dea87eb3e7485f4982f99273..0cbe5d399d2a48e36b78eaf08fb775564fd357b2
- Frozen task, read whole: `.runs/task-cycles/gwiazdy-w-nocy/task.md`
- Author's report: `.runs/task-cycles/gwiazdy-w-nocy/reports/author-report.md`
- Two questions at start: trust boundary no; irreversible operation no. No spec, no plan, no slices.
- You select the foundation and the guidelines yourself, by the parts of the change.
- Working-copy directory: `.runs/review-whole/`
- Report: `.runs/task-cycles/gwiazdy-w-nocy/reports/review-whole-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). The other files of the record directory are not yours to read.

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

## Constraints from the human for this session

- Do not change the version of the saved game.
- A small change of appearance. The trial in `the main checkout's .runs/refine/gwiazdy/` is for looking only; do not take it over as code unread.
- Other sessions work beside you (one of them also changes the scene). Before every run of tests or a build check that at least 5 GB of memory is free; run tests in 2 processes; wait for a result with a loop, not one fixed sleep.
- Run `tests/quality`, `npm ci` and larger bundles of tests always in the background through the shared queue: `python the main checkout's .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only while running the one test meant to detect it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is enough.
- A browser: one at a time, only with at least 6 GB free, headless.
- Questions go to the orchestrator in your report; do not ask a human.
