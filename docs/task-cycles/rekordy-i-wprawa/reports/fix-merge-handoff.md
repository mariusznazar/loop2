# Handoff: fix of the findings of the review of a merge

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root): `the task worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "the fix of a review's findings". Read it whole.
- Findings to fix: `reports/review-merge-findings.md`, whole path `.runs/task-cycles/rekordy-i-wprawa/reports/review-merge-findings.md`
- The fix's range runs from `2efc9e328`. Commit on the branch of the worktree; do not push. The files are tests: `tests/sim/journey-practice.test.mjs`, `tests/sim/saved-game-records.test.mjs`. Other agents write in side worktrees under `.runs/`; do not touch them.
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md`.
- Directory for working copies: `.runs/fix-merge/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/fix-merge-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any commit or message.

## Limits of the user on this computer

No run of the full set of tests and no run of the whole directories `tests/sim` or `tests/view`; only the two files above, with `--test-concurrency=2`, with at least 5 GB of memory free. Wait for results with a loop, never a fixed sleep.
