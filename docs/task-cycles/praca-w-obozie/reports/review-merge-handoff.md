# Stage: the review of the merge of main

You are a fresh reviewer who made none of this. Method: .the-way/task-cycle/review/SKILL.md ("review-change"). Read-only for tracked files.

- Worktree: the task's worktree; do not cd to the main checkout.
- Under review: d9eafbdf (the renumbering alone, against bdb11f05) and the merge 398d7a6f (parents d9eafbdf and origin/main 4a8e461b). For the merge read what it resolved and changed beyond both sides (git show --remerge-diff 398d7a6f) and judge whether the two sides still hold together: main brought the craftsman's furnace (PR 283), the task the work at the camp.
- Renumbering map (old → new): D-993..D-1002 → D-1002..D-1011, in order. Compare the pass with it.
- Entries main brought that bear on the parts the change touches, at least: D-993 to D-1001 of main (the furnace), D-547, D-560, D-992, D-206; select further ones as the method gives.
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (To do 5 and 14 bear most). Report of the merge: .runs/task-cycles/praca-w-obozie/reports/merge-report.md; judge also the case it names without a reason on the card.
- Trust boundary: the save document read from the server (saved-game.ts, carried-save.ts): check crafted input there. Irreversible operation: none.
- Also check that a catch-up of 30 days with 12 characters still stays within 5 s in Node on a quiet computer, camp working and in loops on Skraj lasu (not measured since the merge); give the numbers.
- Report: .runs/task-cycles/praca-w-obozie/reports/review-merge-report.md. Directory for working copies: .runs/review-merge/ (remove it at the end).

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
