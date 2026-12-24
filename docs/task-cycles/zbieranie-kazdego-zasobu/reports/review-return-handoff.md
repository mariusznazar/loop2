# Handoff — reviewer of the return step

The person who requested this cycle delegated intermediate choices to the orchestrator. You review a change you did not make, read-only on tracked files.

- Worktree (your root): the task's worktree, branch task/zbieranie-kazdego-zasobu. Other worktrees: read only. Pin of .the-way 49639a422dcbe4d2b8e4b1ed68c20b922b8250ad.
- Method: .the-way/task-cycle/review/SKILL.md (the review of the return step). Do not call skills; read their files.
- Range: 41e60ecb3c8cf2035fb96c1bd24efb530dece6f6..d018ee625c1624e8cb5eb5ecdf94a36d0915f7a6. Review it against the frozen task .runs/task-cycles/zbieranie-kazdego-zasobu/task.md and the entries the return step wrote or corrected. Report of the return step: reports/author-return-report.md (same directory).
- Read the entries you judge and the code they describe; this range holds Markdown only. Run no build; the foundation and instruction checks are enough.
- Directory for your working copies: .runs/review-return/. Report: .runs/task-cycles/zbieranie-kazdego-zasobu/reports/review-return-report.md, written as a file, first line `PASS <sha>`, `FAIL <sha>` or `questions`. Other files of that record directory are not yours to read.
- No push, no commit, no request.

## Working copies (word for word from the cycle's rules)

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
