# Handoff: review of the return step — task "Scena na three.js"

You review one change of a the-way task cycle that you did not make. Questions go to the orchestrator, never to a human.

- Worktree (work from its root): , branch task/scena-na-three-js.
- Range: `git diff 65548c12..a6b2c9eb` (one commit: the return step). Task base: 32172129; origin/main merged in up to fd2272d1.
- Method: `.the-way/task-cycle/review/SKILL.md` — read it whole and follow it. What the return step had to compare and write: `.the-way/task-cycle/skill/return_step.md`.
- The task, frozen: `.runs/task-cycles/scena-na-three-js/task.md`; `spec.md` beside it.
- The entries to review against: those the commit changes in `foundations/decisions.md` (D-271, D-311, D-314, D-315, D-316, D-317, D-319, D-322, D-349, D-364, D-365, D-372, D-373, D-415, D-421, D-550, D-551, D-552, D-553, D-555).
- The report of the step: `.runs/task-cycles/scena-na-three-js/reports/return-report.md`.
- D-415: the new sentence of its Rationale records an answer the day's advisor gave for the human and what the human confirmed; the text came from the orchestrator. It may not claim more than that.
- Report: write `.runs/task-cycles/scena-na-three-js/reports/review-return-report.md`, first line `PASS <sha>` or `FAIL <sha>`.
- Read-only on tracked files; working copies under `.runs/review-return/`, removed when done. Run no full gate and no `progression` measurement. (the trial's worktree) is read only.
