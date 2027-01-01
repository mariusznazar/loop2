# Handoff: reviewer of the second merge of the main branch

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (read-only for you): `.runs/wt-merge`. Another agent commits in it while you review (the version of the save, slice 12); review by commits, and build in a copy of your own if its files move under you.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`). Read it whole.
- What to review: the merge commit `71e99b97a` of the main branch (`3b3b8d345`, the signposts of a journey, version of the save 56) into the task branch (`be956b653`): the resolution of the conflicts (`git show 71e99b97a`) and what came in (`git diff be956b653 71e99b97a`). The question: do the two sides still hold together? The field `farthest` of a journey is now counted by main's function `reached`; the records and the threshold of practice are to read it, with no second counting.
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` and plan: `plan.md` beside it, both in `the task worktree`. Slices 12 and 13 (the version 57 and the older tests that name the version) are being made or are not made yet: what they are to do is no finding.
- The change touches a trust boundary: `src/browser/sim/saved-game.ts` and `carried-*.ts` read a document from the server. No operation that cannot be undone.
- Directory for working copies: `.runs/review-merge-3/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/review-merge-3-report.md`. This file is the input of the cycle's scripts, so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.

## Limits of the user on this computer

No run of the full set of tests and no run of the whole directories `tests/sim` or `tests/view` (the full set runs on GitHub on this head); only test files that concern the merge, with `--test-concurrency=2`, with at least 5 GB of memory free; larger batches through `python <the shared queue script> -- <command>` in the background.
