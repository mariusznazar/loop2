# Handoff: review of the whole change

The person who requested the cycle delegated intermediate choices to the orchestrator.

- Worktree (read-only; work from here): the task's worktree
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change.
- Range: 31fa7b9856d15b7f478503dd35e359389e062ca4..cf270113 (branch `task/usterki-po-sprawdzeniu-w-grze`). No spec, no plan, no slices; one author made it.
- Frozen task (read whole): `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/task.md`; its source check: `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/the source check note in the author's backlog (not copied)`.
- Author's report: `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/reports/author-report.md`.
- Trust boundary: no. Irreversible operation: no. Tests failing on the base: none. The task moved no pin.
- You select your own foundation and guidelines by the parts of the change.
- origin/main has moved since the base (pull request #234); the orchestrator merges it later. It is not part of your range.
- Directory for your working copies: `.runs/review-whole/`. Report: `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/reports/review-whole-report.md` — this file is the input of the cycle's scripts. Other files of `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/` are not yours to read.
- You may run Node tests in the background, one run at a time; do not run the full gate (`npm test` without a path) — CI on the pull request stands for it. A browser check, if you make one: Playwright CLI session `-s=review`, end your local start with `npm run local:stop`.
- Working copies rule, word for word:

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
