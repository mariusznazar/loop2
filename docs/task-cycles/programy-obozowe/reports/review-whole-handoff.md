# Handoff: the review of the whole change „programy obozowe”

The person who requested the cycle has delegated intermediate choices to the orchestrator; never ask
a human. Your questions go back to the orchestrator.

- Worktree (read and run only here): `the worktree of the task`
- Your stage: the review of the whole change, made by none of its authors. Method: read
  `.the-way/task-cycle/review/SKILL.md` whole and follow it. A file it names is read only when the
  step that names it comes.
- Range: `db66b5da3faba247080aa361723ad7df2c73306e..5f49d350` (branch `task/programy-obozowe`)
- Frozen task (read whole): `.runs/task-cycles/programy-obozowe/task.md`. No spec, no plan.
- The author's report: `.runs/task-cycles/programy-obozowe/reports/author-report.md`
- You select your own foundation and guidelines, by the parts of the change.
- Report: `.runs/task-cycles/programy-obozowe/reports/review-whole-report.md`. This file is the input of
  the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/review-whole/`.
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.

## Working copies (copied from the cycle's method)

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

## Answers at the start

- Trust boundary: **yes** — the saved document taken from the network:
  `src/browser/sim/saved-game.ts`, `carried-*.ts`, `document-checks.ts`, `program-check.ts`. Check
  crafted input at that boundary.
- Irreversible operation: no.

## Rules of this computer (from the requester; they bind every run)

- Before every run of tests or a build, check that at least 5 GB of memory is free.
- Run tests with 6 processes when at least 10 GB is free (queue them with `--free 10`), otherwise
  with 2.
- `tests/quality`, `npm ci`, Stryker and any larger batch of tests run in the background through the
  shared queue: `python .runs/heavy/heavy.py [--free GB] -- <command>`.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- Do **not** run the full gate (`npm test`) locally; CI on the request is the final gate.
- Stryker: where it does not finish within 30 minutes on a file, stop it and name that file in your
  report; a separate task for this already exists, so that stop is no finding about this change.
- One browser at a time, only when at least 6 GB is free, headless.
- `node_modules` is installed in the worktree.
