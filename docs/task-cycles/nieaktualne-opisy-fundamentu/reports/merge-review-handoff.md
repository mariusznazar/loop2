# Handoff — review of the last merge of the target branch

You review a merge of a task cycle of the-way, which you did not make. Read-only: change no tracked
file, make no commit. Work from the worktree's root,
`the task's worktree`.

- Method: `.the-way/task-cycle/review/SKILL.md`, read whole.
- The merge: `170721434` of `5ec0d48c2` (origin/main, a faster catch-up) into `c3a1bb594`. One
  conflict, in `tests/sim/skills.test.mjs`, resolved by the orchestrator
  (`git show --remerge-diff HEAD`).
- Question: do the two sides still hold together, and which foundation entries the merge brought in
  bear on the parts the task's change touches (the task:
  `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`; its change:
  `git diff 5ec0d48c2...HEAD`).
- Checks: `python -B .the-way/elements/common/foundation_check.py`; test files one at a time where a
  probe needs one, never a whole directory of tests/sim or tests/view. GitHub runs all the tests on
  the request.
- Your report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/merge-review-report.md`,
  first line `PASS <sha>` or `FAIL <sha>`. The range is small: keep the review in proportion.
