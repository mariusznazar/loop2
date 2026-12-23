# Handoff — reviewer of the return step (`review-change`)

Method: `.the-way/task-cycle/review/SKILL.md`, read whole.

Paths are relative to the worktree `the task's worktree`, the reviewed worktree. `R` is `.runs/task-cycles/strona-przegladu-rysunkow`.

Range `421a741f..880d23d6`: the return step. Review it against the task `R/task.md` and the entries the step writes or corrects. The step's report: `R/reports/return-report.md`. What the step is to do: `.the-way/task-cycle/skill/return_step.md`.

Running: Node tests with `--test-concurrency=3`, one run at a time, never the full `npm test`; check 6 GB of free memory before a browser; stop a process only by its number; the reviewed worktree you change in nothing, save your report and `.runs/review-return/`; never rebase, amend or reset a commit.

Report: `R/reports/review-return-report.md`; where writing it is refused, return the report whole as your answer.
