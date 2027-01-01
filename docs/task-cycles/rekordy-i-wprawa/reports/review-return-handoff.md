# Handoff: reviewer of the return step

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (read-only for you): `the task worktree`.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`). Read it whole.
- Range to review: `219366eed..3a3b7bf76`, the commit of the return step, against the task and the entries it writes or corrects.
- The return step's report: `.runs/task-cycles/rekordy-i-wprawa/reports/return-step-report.md`. The frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md`.
- Directory for working copies: `.runs/review-return/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/review-return-report.md`. This file is the input of the cycle's scripts, so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.

## Limits of the user on this computer

No run of the full set of tests and no run of the whole directories `tests/sim` or `tests/view` (the full set runs on GitHub on this head); only test files of the range, with `--test-concurrency=2`, with at least 5 GB of memory free.
