# Handoff: reviewer of a merge of the main branch

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (read-only for you): `the task worktree`
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`). Read it whole.
- What to review: the merge commit `2efc9e328` of the main branch (`22ba8b964`, the attacks of the lands on a journey among it) into the task branch (`78490a403`): the resolution of the conflicts and whether the two sides still hold together. The combined diff is `git show 2efc9e328`, and `git diff 78490a403 2efc9e328` shows what the merge brought in. The question: do the two sides still hold together?
- Foundation entries the merge brought in or changed that bear on the parts of this change: D-1510, D-1511, D-1512, D-1513, D-1161, D-1162, D-1470 (merged by hand in this commit).
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md`; plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md`. The plan's slices 8, 10, 11, 12 and 13 are not made yet: what they are to do is no finding (closing of a carried journey, the „Umiejętności” sentence, the version of the save, the remaining quotations of D-546).
- The change touches a trust boundary: `src/browser/sim/saved-game.ts` and `carried-*.ts` read a document from the server. No operation that cannot be undone.
- Directory for working copies: `.runs/review-merge/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/review-merge-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.

## Limits of the user on this computer

No run of the full set of tests and no run of the whole directories `tests/sim` or `tests/view`; only test files that concern the merge, with `--test-concurrency=2`, with at least 5 GB of memory free; larger batches through `python <the shared queue script> -- <command>`. A build of the task worktree runs beside you at the start of your work: wait for the file `dist/` to settle before you build.
