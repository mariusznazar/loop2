# Stage: the review of the return step

You are a fresh reviewer who made none of this. Method: .the-way/task-cycle/review/SKILL.md ("review-change"). Read-only for tracked files.

- Worktree: the task's worktree; do not cd to the main checkout.
- Range: c0d4f3ed..62283d20. Read the full diff.
- Against: the frozen task .runs/task-cycles/praca-w-obozie/task.md and the entries the return step writes or corrects (foundations/decisions.md in the diff). The return step's method: .the-way/task-cycle/skill/return_step.md; its report: .runs/task-cycles/praca-w-obozie/reports/return-report.md.
- The report raises one unverified concern under *Problems* (D-209 beside D-248: a save made during a long catch-up). Judge it: it is code of the change (view/clock.ts, state-store.ts, game-saver.ts), so give it a grade if it is a defect.
- Trust boundary of the change: the save document read from the server. Irreversible operation: none.
- Intended for later: the decision numbers and the saved-game version are renumbered at the merge of main.
- Report: .runs/task-cycles/praca-w-obozie/reports/review-return-report.md. Directory for working copies: .runs/review-return/ (remove it at the end).

## Limits of this computer

## Running on this computer (the human's limits; they bind every agent)

- Before any test run or build, check that at least 5 GB of memory is free. Tests run in 6 processes only when at least 10 GB is free (`heavy.py --free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the request runs it.
- Stryker runs on small fragments, at most 25 mutants at once.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another session builds and tests on this computer at the same time.
- Every mutation run gives each test process a memory limit (NODE_OPTIONS=--max-old-space-size=2048, checked to reach the children of `node --test`): a mutant in an endless loop once held 15 GB. One mutation run at a time, through the heavy queue.

Do not run the full gate. Another session uses this computer.
