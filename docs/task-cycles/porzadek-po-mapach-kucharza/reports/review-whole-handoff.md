# Handoff — review of the whole change

The person who requested this cycle has delegated the intermediate choices to the cycle; ask no human anything.

- Worktree (your root): the task's worktree — branch task/porzadek-po-mapach-kucharza. You are read-only: you commit and change nothing in the tracked files.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change. Read it whole.
- Range to review: c194ad0fa..3d52b1402 (the base of the task to the head).
- Task, frozen: `.runs/task-cycles/porzadek-po-mapach-kucharza/task.md`. Read it whole. No spec, no plan; one author made the change.
- Author's report: `.runs/task-cycles/porzadek-po-mapach-kucharza/reports/author-report.md`.
- You select your own foundation entries and guidelines, by the parts of the change.
- Directory for working copies: `.runs/review-whole/`.
- Report: `.runs/task-cycles/porzadek-po-mapach-kucharza/reports/review-whole-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it to the file; if the write is refused, return the report whole as your answer. `cycle.md` and the other files of the record directory are not yours to read.

## Answers of the start of the cycle
- Trust boundary: no file the part map names as one is changed. Operation that cannot be undone: none.

## Limits of this session (from the human who started the cycle), and the checks they hold back
- Held back on this computer: the whole test set (`npm test`), the whole directories `tests/sim` and `tests/view`, and the whole of `tests/quality`. CI on the request runs them all, on its last head; the orchestrator orders it and reads it.
- Run only test files that concern the change, in 2 processes, and only with at least 5 GB of memory free; wait for a result in a loop, not with one fixed sleep. Larger batches, `tests/quality` and `npm ci` run in the background through `python <the shared queue script of the main checkout> -- <command>`.
- Break code on purpose only together with the one test that is to catch it, and in a copy of your own.
- A browser: one at a time, only with at least 6 GB free, headless.
- The save version stays 53. The repository is public: no path to, or title of, a private note of the author in your report.
- A remark or question you would put to a human goes into your report.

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
