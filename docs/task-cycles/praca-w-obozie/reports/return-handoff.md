# Stage: the return step

Worktree: the task's worktree, branch task/praca-w-obozie, head c0d4f3ed. Run everything there; do not cd to the main checkout.

Method: .the-way/task-cycle/skill/return_step.md, with .the-way/task-cycle/change/SKILL.md. You have no skill tool: where a foundation entry is written, read the element's project skill file (.claude/skills/the-way-record-*/SKILL.md, the-way-update-part-map) and follow it.

- Range of the change: 0fb06f6e..HEAD. Frozen task: .runs/task-cycles/praca-w-obozie/task.md. Plan: .runs/task-cycles/praca-w-obozie/plan.md (its *Foundation entries* table and rows). Entries written: D-1002..D-1009, D-560 narrowing others, D-206, D-250 (changed by the fix), two invariants; see .runs/task-cycles/praca-w-obozie/reports/entries-report.md.
- Report: .runs/task-cycles/praca-w-obozie/reports/return-report.md. Return its short form.

## Carried from the slices

- Parts that *Verification* names as unchecked and a test now holds: each executor report has a section naming them (.runs/task-cycles/praca-w-obozie/reports/executor-*-report.md, whole-fix-report.md). Examples: D-1008 second sentence, D-1007 the fed fuel, D-22 the camp seed, D-166 and D-446, D-207, D-240, D-242, D-447, D-503, D-991 and D-992.
- Reports name what they did not change: .runs/task-cycles/praca-w-obozie/reports/executor-*-report.md, sections "Other places that state what changed".
- The decision numbers stay as they are: they are renumbered before the merge of main, not by you. The saved-game version stays 36.
- The answers and choices of the cycle are in .runs/task-cycles/praca-w-obozie/cycle.md, table "Questions and autonomous choices" (read that table only).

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

Do not run the full gate or a mutation run.
