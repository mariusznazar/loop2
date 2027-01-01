# Handoff — review of the whole change

You act for the human who asked for this cycle, who delegated intermediate choices to the cycle.
You made none of the change. Your questions go to the orchestrator, never to a human. Read-only:
change no file of the worktree.

- Worktree: `the task's worktree`, branch `task/podroz-w-tle`.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole.
- Range: `5e4e7628a..19d2df14c` (the whole change of the task).
- Frozen task, read whole: `.runs/task-cycles/podroz-w-tle/task.md`.
- Reports of the two writers: `.runs/task-cycles/podroz-w-tle/reports/author-report.md` and `reports/sign-author-report.md`. Neither part had a review of its own; judge both. Two agents wrote side by side (behaviour and foundation; the sign), so look at where they meet.
- No spec, no plan. Both answers of the start questions (trust boundary, irreversible operation) are no.
- Select your own foundation and guidelines by the parts of the change.
- Directory for your working copies: `.runs/review-whole/`.
- Report: `.runs/task-cycles/podroz-w-tle/reports/review-whole-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Do not read `cycle.md` or other files of the record directory except those named here.

## Limits on running checks (binding, from the human)

At least 5 GB free before tests; at most 2 test processes; never the whole set, the full gate, nor the whole directories `tests/sim` or `tests/view` — the orchestrator has ordered all tests on GitHub for the head above and takes their result; larger batches, `tests/quality` and `npm ci` only in the background through `python .runs/heavy/heavy.py -- <command>`; wait by a loop, not a fixed sleep. Run only test files that bear on a finding. Breaking code to prove something: only in a copy in your directory and only with the test that is to catch it. No browser: the walk in the running game is made by another agent after you.

## Public repository

No report names a path or title of a private note.
