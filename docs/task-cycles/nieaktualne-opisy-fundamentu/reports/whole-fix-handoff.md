# Handoff — fix of the findings of the review of the whole change

You fix a review's findings in a task cycle of the-way. Work from the worktree's root,
`the task's worktree`; every file you edit and your
working directory (`.runs/fix-whole/`) are under it, never under `the main checkout` itself.
You do the work yourself and dispatch no agent.

- Method: `.the-way/task-cycle/change/SKILL.md`, the variant "the fix of a review's findings".
- Findings: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/whole-findings.md`. Fix every
  one, the Minor ones too. Answer with evidence a finding you hold wrong.
- Task (frozen): `task.md`, plan: `plan.md`, in `docs/task-cycles/nieaktualne-opisy-fundamentu/`.
- Foundation entries: write them as `.the-way/elements/decisions/` gives for a decision (you have no
  skill tool). Change no number in D-207, D-208, D-239, D-247, D-404.
- Checks: `python -B .the-way/elements/common/foundation_check.py`; `npm run typecheck`;
  `npm test -- <file>` for each test file you changed, one file at a time, never a whole directory of
  tests/sim or tests/view; `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py`
  with `LOOP2_INVARIANT_PROCESSES=2`, in the background, waited for in a loop. At least 5 GB of free
  disk before tests. Break code on trial only with the test that should catch it, and restore it.
- Commit by path, English with an emoji, no private path in a message.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/whole-fix-report.md`: each finding
  with what you did, commits, checks with exit codes, **Defects left uncorrected**, **Unread
  material**, **Searches not found or unclear**, working copies removed.
