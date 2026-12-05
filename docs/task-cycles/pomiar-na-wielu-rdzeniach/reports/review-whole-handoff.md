# Handoff — the review of the whole change, task `pomiar-na-wielu-rdzeniach`

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator of the cycle. You do not ask the human; your questions go to the orchestrator through your report.

## Where you work

- Worktree: `the task's worktree`, branch `task/pomiar-na-wielu-rdzeniach`. Work from its root. The shell starts in another checkout of the repository: change into the worktree in every command, and give file tools paths inside the worktree. Packages are installed there. Never change the reviewed worktree, its index or its branch.
- Process: the-way, pinned at `.the-way` of the worktree.
- Your directory for working copies: `.runs/review-whole/` of the worktree.
- Your report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/review-whole-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if your tool refuses the write, return the report whole as your answer.
- The file `cycle.md` and the other files of the record directory that this handoff does not name are not yours to read.

## Your stage and its boundary

- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change, with `.the-way/task-cycle/review/whole_change.md`. Read them as the method gives.
- Range: base `4d28da905c078481ee6f51b88bc92d1b9442435f`, head `bb0f527ade42f156252767ab465e66159444dd94`. One author made the change without a plan; no spec was written; no slice had a review.
- Frozen task, read whole: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/task.md`.
- Answers of the cycle's two questions at start: no trust boundary is touched; no operation that cannot be undone.
- The author's report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-report.md`, with the timing files and scripts of its measurements in `reports/author-evidence/`. It reports one acceptance criterion of the task as not met and states why it holds that no code meets it on this computer, with the ways out it sees. These are claims of the author, to verify like every other claim of the report.
- The author's report lists as read in part some examples of the-way's elements that its foundation step reads (WAY-03; some examples of invariants). You judge the foundation entries the change writes.
- Tests failing before the change: none (the CI run of the head of the merged branch whose tree is the base).
- You select your own foundation and guidelines.

## Running things on this computer

- The full suite is not yours to run: never run `npm test` without naming test files. The human has bound the cycle to start no full gate before a signal.
- A single-core run of the full `progression` takes about 22 minutes and the author's report holds its comparisons; choose the runs you need to tell the change apart from a broken one. Processor: Intel i7-12700H laptop, on mains power with the "high performance" power scheme at 15:35 today; about 14.7 GB of memory free then. Below about 4 GB free the harness kills processes, so read the free memory before a run on many threads. Other sessions work on this computer; stop only processes you started yourself.
- Results of measurements do not enter the repository (D-429); `check-map` and `progression` tables name programs by labels only (D-428).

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
