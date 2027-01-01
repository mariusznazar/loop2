# Handoff — review of the reconciliation with the target branch

The person who requested this cycle has delegated the intermediate choices to the cycle; ask no human anything.

- Worktree (your root): the task's worktree — branch task/porzadek-po-mapach-kucharza. You commit and change nothing in the tracked files.
- Method: `.the-way/task-cycle/review/SKILL.md`. Read it whole.
- Range to review: the merge commit af4fae7de (`HEAD`), which merges `origin/main` (52232642d, the task podroz-w-tle: a journey goes on off its screen) into the task branch (first parent b4e85b812, task base c194ad0fa).
- The question: do the two sides still hold together? Above all: the task changed how `.claude/skills/loop2-play/SKILL.md` and its copy set the clock of the browser (on an empty page, before the game opens), in "Hold the clock" and in the step about the border of two lands of a journey, and `main` changed how a journey starts and runs, in the same skill and in the code. Whether the merged steps still work on a running game is yours to judge, by running them where reading does not settle it.
- Foundation entries the merge brought in that bear on the parts the change touches: D-1550, D-1551, D-1193 and the entries `main` altered in `foundations/decisions.md` about the passing of time, the journey and the clock of the browser (`git diff c194ad0fa..origin/main -- foundations/decisions.md`); with the change's own D-376, D-1027, D-1352, D-242.
- Task, frozen: `.runs/task-cycles/porzadek-po-mapach-kucharza/task.md`.
- Directory for working copies: `.runs/review-merge/`.
- Report: `.runs/task-cycles/porzadek-po-mapach-kucharza/reports/review-merge-report.md`. It is the input of the cycle's scripts, so write it to the file; if the write is refused, return it whole as your answer. `cycle.md` and other files of the record directory are not yours to read.

## Limits of this session
- Only the test files that concern the range, 2 processes, at least 5 GB of memory free, waiting in a loop; never the whole test set or whole `tests/sim`, `tests/view`, `tests/quality` (CI runs them on the request). Larger batches and `npm ci` in the background through `python <the shared queue script of the main checkout> -- <command>`. The author of the change runs the change's own test files on the merged tree at the same time; you need not repeat them.
- A browser: one at a time, only with at least 6 GB free, headless.
- The save version stays 53. The repository is public: no private path or note title in your report.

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
