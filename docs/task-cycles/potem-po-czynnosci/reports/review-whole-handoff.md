# Handoff — review of the whole change

The user has delegated the intermediate choices of this task cycle to its orchestrator. You made none of the change.

- Worktree (read and check only here, from its root): `the task's worktree`, branch `task/potem-po-czynnosci`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole; read a file it names only when the step or variant that names it comes.
- Stage and boundary: the review of the whole change, read-only. You fix nothing, push nothing and open no request.
- Range to review: `f38cb91e8e5c00f40d5262aa69ae13dfecfb385f..92b047f43f9fd9480688bd87032d316c361f2190`.
- Frozen task, read whole: `.runs/task-cycles/potem-po-czynnosci/task.md`. No spec and no plan exist.
- Author's report: `.runs/task-cycles/potem-po-czynnosci/reports/author-report.md`.
- Answers at the start: no trust boundary is touched; the task holds no operation that cannot be undone.
- You select your own foundation and guidelines by the parts of the change.
- Directory for working copies: `.runs/review-whole/`.
- Report path: `.runs/task-cycles/potem-po-czynnosci/reports/review-whole-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, save this handoff, the frozen task and the author's report.
- Do not run the full `npm test` and no full gate: the final gate is CI's. Run only focused checks.

## What the author did not read whole

The author's handoff named these, and the author's report says they stayed unread or were read in part. Judge the change against them:

- Read in part: D-22, D-118, D-122, D-336, D-334, D-308, D-309.
- Not read: D-71, D-04; invariants `simulation-inputs`, `simulation-isolation`, `minute-span-split`; `guidelines/styleguide-browser-view.md` and `guidelines/coding-browser-module.md` (the change alters files under `tests/view/`, which the part map gives to `browser-view`).

## Working copies (copied word for word)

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
