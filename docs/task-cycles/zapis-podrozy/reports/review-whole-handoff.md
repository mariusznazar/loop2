# Handoff — review of the whole change, `zapis-podrozy`

The person who requested this cycle has delegated the intermediate choices to the cycle; you act on that delegation. Never label a choice as that person's approval.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapis-podrozy`.
- Stage and method: **the review of the whole change**, by `.the-way/task-cycle/review/SKILL.md`. You made none of it. Read-only: you commit nothing.
- Range: `cf8c8a40588a9005c7d638a3730ad39ce14ec28f..46272d243` (three commits).
- Frozen task, read it whole: `.runs/task-cycles/zapis-podrozy/task.md`. Spec and plan: none; one author made the change. Task sources, read-only, outside the repository: `the project's definition, a private note of the author` (points 7, 33, 35 of "In scope" and the size account in "Inputs and constraints").
- The author's report: `.runs/task-cycles/zapis-podrozy/reports/author-report.md`. It says `guidelines/styleguide-browser-view.md` was read in part; the change's views are yours to judge against what it needs.
- Trust boundary: **yes** — the saved game is a file from outside (`src/browser/sim/saved-game.ts` and the `carried-*.ts` readers). Check crafted input there. Irreversible operation: no.
- Settlement rows 1–4 of the task are choices of the day's advisor in the author's name, not confirmed by the author.
- You select your own foundation and guidelines by the parts of the change.
- All tests of the repository passed on GitHub at `46272d243` (run 53068451553, ordered by hand). The gate on the pull request runs later; the orchestrator waits for it.
- Report path: `.runs/task-cycles/zapis-podrozy/reports/review-whole-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. Your directory for working copies: `.runs/review-whole/`.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, save the frozen task and the author's report.

## Rules of this machine (binding, for you and anything you start)

- Do not run the whole test set, nor the whole directories `tests/sim` or `tests/view`, on this machine; run locally only the test files you need. For all tests, `gh workflow run tests.yml -R mariusznazar/loop2 --ref task/zapis-podrozy` and wait with a loop. Do not run the full local gate.
- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 2 processes.
- `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`; wait with a loop, not a fixed sleep. Dependencies of the worktree are installed.
- Break code on purpose only when running just the test that has to catch it, and in a copy or in `dist/` you restore.
- A sweep or a comparison of runs is split into parts of the seeds that run beside each other.
- A browser: one at a time, headless, with at least 6 GB free.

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

Your directory: `.runs/review-whole/`.
