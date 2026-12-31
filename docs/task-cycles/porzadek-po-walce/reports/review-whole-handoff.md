# Handoff — review of the whole change

The human who asked for this cycle delegated intermediate choices to its orchestrator. You made none of this change.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change.
- Range: fb2698582..558ce62c2 (base of the task .. head), branch task/porzadek-po-walce.
- Frozen task (read whole): `.runs/task-cycles/porzadek-po-walce/task.md`. No spec, no plan.
- Author's report: `.runs/task-cycles/porzadek-po-walce/reports/author-report.md`.
- You select your own foundation and guidelines by the parts of the change.
- Your directory for working copies: `.runs/review-whole/`.
- Report: `.runs/task-cycles/porzadek-po-walce/reports/review-whole-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write the file.
- `cycle.md` and other files of the record directory are not yours to read.

## Answers at the start

- Trust boundary: yes. `src/browser/sim/saved-game.ts` takes in a saved document and is changed; check crafted input there.
- Operation that cannot be undone: none.

## Checks

The full gate (`npm test` with no file), and with it the rest of `tests/quality`, `tests/invariants`, the server and script tests, is held back from you: CI runs it on the pull request before the merge. Everything else your method gives you stays yours.

The human's rules for this computer, binding for you:

- Before every test run or build, check that at least 5 GB of memory is free.
- Tests run in 2 processes: `node --test --test-concurrency=2 <files>` after one `npm run build`, and `LOOP2_INVARIANT_PROCESSES=2` for Python invariant tests.
- `tests/quality`, `npm ci` and larger test batches run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait by the completion notification or a loop that checks for the result, never a fixed sleep.
- When you break code on purpose, run only the test meant to detect it.
- A browser, if needed: one at a time, headless, with at least 6 GB of memory free.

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

