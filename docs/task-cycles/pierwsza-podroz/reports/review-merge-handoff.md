# Handoff — review of the merge of main (reviewer)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval. Read-only: commit nothing in the reviewed worktree, push nothing.

- You make: the review of the reconciliation with the target branch: does the merge keep the two sides holding together?
- Method: .the-way/task-cycle/review/SKILL.md (`review-change`). Read it whole.
- Reviewed worktree: the task's worktree (branch task/pierwsza-podroz). The merge commit is 051a51407, parents 48d6b4d4c (the task) and 822823192 (main). Range: base 48d6b4d4c, head 051a51407; what the merge itself decided shows in `git show --remerge-diff 051a51407`, and main's own changes in `git diff cfd1bea36..822823192`. Main brought PR 333 (map „Las — wykrot”, lynxes, goulash, „podopieczni” in place of „wędrowcy”, saved-game version 51) and PR 334.
- The saved game is version 52 after the merge; check that saves of main's 51 and this branch's earlier 51 load or are refused as they should (the branch's 51 was never released).
- Foundation entries main brought or changed that bear on what the task touches: read those the diff of foundations/ shows and that speak of the saved game, those fed, the body row, the drawing and the send card.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md. The merger's report (claims to verify): docs/task-cycles/pierwsza-podroz/reports/reconcile-report.md.
- Report: docs/task-cycles/pierwsza-podroz/reports/review-merge-report.md; first line PASS or FAIL.
- Your directory for working copies: .runs/review-merge/ (a `node_modules` junction there is removed with `cmd /c rmdir` before its checkout; never delete recursively through it).
- Limits: focused test files only, never the whole `npm test`, `tests/sim` or `tests/view` (CI runs them); 5 GB free before tests, at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`); larger packs through `python .runs/heavy/heavy.py -- <command>`. No browser.
