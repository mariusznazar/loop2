# Handoff: review of the return step

The person who requested this cycle has delegated intermediate choices to the orchestrator.

- **Worktree (work from its root):** `the task's worktree`; the pin is `41f4444b`.
- **Method:** read `.the-way/task-cycle/review/SKILL.md` whole.
- **Range:** `d82299d2..b22ce487`, the return step.
- **Against:** the frozen task `.runs/task-cycles/nastepcy-dzisiejszych-rzeczy/task.md`, the human's remarks `reports/correction-1-remarks.md` of the same directory, and the entries the return step writes or corrects.
- **The author's report:** `reports/return-report.md`. What the step must do: `.the-way/task-cycle/skill/return_step.md`.
- **Report path:** `reports/return-review-report.md`. It is the input of the cycle's scripts, so write it as a file.
- **Directory for your working copies:** `.runs/return-review/`; remove it before you return and say so in the report. Work never in a temporary directory outside the worktree.
- At least 5 GB of memory free before tests; at most 2 test processes; no full `npm test`; larger test sets in the background through `python .runs/heavy/heavy.py -- <command>`.
