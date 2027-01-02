# Handoff — the return step

You take the return step of a task cycle of the-way. Work from the worktree's root,
`the task's worktree`; every file you edit and your
working directory (`.runs/return/`) are under it, never under `the main checkout` itself. You
do the work yourself and dispatch no agent.

- What you compare and write: `.the-way/task-cycle/skill/return_step.md`, read whole.
- Method: `.the-way/task-cycle/change/SKILL.md`.
- Task (frozen): `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`; plan: `plan.md` beside it.
- The change: `git diff a42951e35...HEAD` (the head is 72d43fa67; the target branch was merged twice).
- Reports of the executors, of the reviews and of the fixes: `reports/` in the same directory. Their
  concerns and "Other places that state what changed" are your leads.
- The planner's rows of Settlements to record and the foundation step: `plan.md`,
  `reports/foundation-report.md`.
- Findings taken over from a review: none.
- Do not touch the numbers of D-207, D-208, D-239, D-247, D-404 or the invariant
  new-account-first-pass. The player sees no change but the hint: change no product text or behaviour.
- The target branch has moved again (5ec0d48c2, D-247 and D-239 Rationale); it is merged after you.
- Foundation entries: write them by the files of `.the-way/elements/<element>/` (you have no skill tool).
- Checks: `python -B .the-way/elements/common/foundation_check.py`; where you change a test or code,
  `npm test -- <file>` one file at a time, never a whole directory of tests/sim or tests/view, and
  `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py`
  with `LOOP2_INVARIANT_PROCESSES=2`, waited for in a loop. At least 5 GB of free disk before tests.
- Commit by path, English with an emoji, no private path in a message. Commit nothing where nothing
  is wrong.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/return-report.md`, with every
  section return_step.md and the method name. Where you may not write that file, write it with a
  shell heredoc, or give it whole as your reply.
