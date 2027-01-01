# Handoff — review of the return step

You act under the delegation of the person who asked for this cycle; questions go to the orchestrator.

- Worktree: the task's worktree (task/krajobrazy-krain).
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the return step. Read-only.
- Range: f6bab8b31..fdb1474d7. Review it against the task and the entries the return step writes or corrects.
- Frozen task: `.runs/task-cycles/krajobrazy-krain/task.md`. Return report: `.runs/task-cycles/krajobrazy-krain/reports/return-report.md`.
- Entries the change writes: D-1490, D-1491, D-532, D-551, D-552, D-622 in `foundations/decisions.md`. Guidelines: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`.
- Your directory for working copies: `.runs/review-return/`.
- Report: `.runs/task-cycles/krajobrazy-krain/reports/review-return-report.md` (input of the cycle's scripts, write it as a file). `cycle.md` and other files of the record directory are not yours to read.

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

## Constraints

- No full test set, no full gate: CI runs them. Only test files that concern the range, `--test-concurrency=2`, at least 5 GB of memory free; larger batches, `tests/quality` and `npm ci` in the background through `python .runs/heavy/heavy.py -- <command>`. Break code on purpose only in your own copy and with the test meant to catch it.
