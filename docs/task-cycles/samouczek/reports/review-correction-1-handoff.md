# Handoff: review of correction 1, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. You are the reviewer of the return step, now reviewing a correction for the human's remarks on the open request, which you did not make. You are read-only.

- Worktree: `the task's worktree`. Range: `2ee99d716d374f4b7cdb8511dc546dabc798fe31..a3993cc866b85d882cc756bf69b1fa1bb2115a87` (the head now).
- Method: `.the-way/task-cycle/review/SKILL.md`; yours is the review of a correction made for the human's remarks: read `.the-way/task-cycle/review/fix.md` and follow it.
- The remarks, in the place of a findings file: `.runs/task-cycles/samouczek/reports/correction-1-remarks.md`. They bind; what they mark „przepuść” is not to be changed.
- The report of the correction: `.runs/task-cycles/samouczek/reports/correction-1-report.md`, with the probes it names in `reports/`.
- Frozen task: `.runs/task-cycles/samouczek/task.md`, *To do* 1.
- Trust boundary: the task's change touches the load of a saved game; the correction changes no file of it by its report. Operation that cannot be undone: none.
- The correction takes the return step for what it changed: review the entry of D-482 it rewrote against the code and the task.
- Report: `.runs/task-cycles/samouczek/reports/review-correction-1-report.md`. Your directory for working copies: `.runs/review-correction-1/`.
- Run focused test files and the checks your method asks. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle.
- `cycle.md` and the other files of the record directory except those this handoff names and your own earlier handoffs and reports are not yours to read.

## What to read

Foundation entries, each whole (`foundations/decisions.md`): D-482, D-288, D-395. Guidelines: `guidelines/styleguide-browser-view.md`, the rules the range changes; `guidelines/testing.md` where your method asks it for the changed tests.
