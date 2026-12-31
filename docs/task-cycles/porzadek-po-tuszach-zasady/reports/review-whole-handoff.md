# Handoff: review of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator. Ask the orchestrator, never a human.

- Worktree (your root; run every command here): the task's worktree
- Method: `.the-way/task-cycle/review/SKILL.md`. Read it whole, and a file it names only when its step comes.
- Stage: the review of the whole change; you made none of it. Read-only.
- Range: `9f21e54c9..7235ea965` on branch `task/porzadek-po-tuszach-zasady`.
- Frozen task (read whole): `.runs/task-cycles/porzadek-po-tuszach-zasady/task.md`. No spec, no plan.
- Author's report: `.runs/task-cycles/porzadek-po-tuszach-zasady/reports/author-report.md`. It names three surviving mutants, one of them (`game.ts:820`) left for you.
- Your report: `.runs/task-cycles/porzadek-po-tuszach-zasady/reports/review-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.
- Your directory for working copies: `.runs/review-whole/`.
- Trust boundary: no. Irreversible operation: no.
- You select your own foundation and guidelines by the parts of the change.
- Another session, `loop2-przebieg-podrozy`, is building the run of a journey; its scope is not this task's.

Working copies, copied word for word from the cycle's method:

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

## Checks held back, and who runs them

- Do **not** run the whole `npm test`, the whole directories `tests/sim` or `tests/view`, or the full gate on this computer. The CI run on the pull request (every test, the gate) is run after your review; the orchestrator waits for it.
- You may run test files that concern the change, in 2 processes, only with at least 5 GB of memory free. `npm ci`, `tests/quality`, any larger batch of tests and any `sweep` run go in the background through the shared queue: `python <the shared queue script for heavy commands on the author's computer> -- <command>`; wait with a loop that checks for completion, not a fixed `sleep`.
- The author's full `sweep` comparison (74 programs, seeds 1-500, identical) took about 35 minutes and its outputs are removed; do not repeat it whole. Repeat a part only if a finding turns on it.
- Break code on purpose only together with the one test that is to catch it.
- No browser is needed.
