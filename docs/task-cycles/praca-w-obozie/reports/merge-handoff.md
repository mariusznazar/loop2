# Stage: renumber the decisions and merge origin/main

Worktree: the task's worktree, branch task/praca-w-obozie. Run everything there; do not cd to the main checkout. Do not push, never force anything, never use git stash.

Method: in .the-way/task-cycle/skill/SKILL.md, the section "The renumbering of the task's decisions", then the merge of step 12; .the-way/task-cycle/change/SKILL.md for the code you change.

1. Renumber. main's log now holds numbers to D-1001. The task's new decisions, in the order of their present numbers, are D-993..D-1000, D-1001, D-1002: they become D-1002..D-1011. One pass, one commit of its own, before the merge. The record directory .runs/task-cycles/praca-w-obozie (plan, handoffs, reports, cycle.md) is rewritten by the same pass, as the section says; it is not tracked by git.
2. git fetch, then merge origin/main (4a8e461b or later: PR 283, the craftsman's furnace) and resolve every conflict.
3. The saved game: main now holds version 36 (the furnace). The camp's version is one above main's: 37. Carried saves of version 36 and older start the camp as the task's To do 14 says, and what main carries for its own version stays carried. Version 36 needs its field test as earlier versions have one (main's add of tests/sim/carried-document-35.mjs collides with ours: keep main's for 35 and give the camp's step its own file for 36).
4. Check what the merge brings against the camp, and say in your report how each is held, with a test: a character at the camp makes no thing that needs a furnace (the sword), also from an older program that names it, and its work does not stop without a stated reason; no action of the furnace runs at the camp; main's "Wytwórz" of the camp program already leaves such things out, with a test — keep it true beside the camp's work. Anything else of main that the camp's code must answer to, name and fix.
5. Commit the merge. Then every test of tests/sim and tests/view (in the heavy queue), typecheck, build, ESLint, Prettier on the changed code files, foundation_check.py, check_instructions.py. No full gate, no mutation run.

Task: .runs/task-cycles/praca-w-obozie/task.md. Entries and choices of the cycle: .runs/task-cycles/praca-w-obozie/cycle.md, table "Questions and autonomous choices" (read that table only).
Report: .runs/task-cycles/praca-w-obozie/reports/merge-report.md: the map of numbers, each conflict and how it was resolved, the checks with exit codes. Return the short form.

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

Another session uses this computer.
