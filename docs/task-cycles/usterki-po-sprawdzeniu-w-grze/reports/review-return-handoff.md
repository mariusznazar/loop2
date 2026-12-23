# Handoff: review of the return step

The person who requested the cycle delegated intermediate choices to the orchestrator.

- Worktree (read-only; work from here): the task's worktree
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the return step.
- Range: e25276f8..4b111fd5 (branch `task/usterki-po-sprawdzeniu-w-grze`).
- Frozen task: `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/task.md`. The return step's report: `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/reports/return-report.md`. Review it against the task and the entries the return step writes or corrects; what that step compares stands in `.the-way/task-cycle/skill/return_step.md`.
- Trust boundary: no. Irreversible operation: no.
- Directory for working copies: `.runs/review-return/`. Report: `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/reports/review-return-report.md` — input of the cycle's scripts. Other files of `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/` are not yours to read.
- No full gate (`npm test` without a path); a focused Node test may run in the background, one run at a time.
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
