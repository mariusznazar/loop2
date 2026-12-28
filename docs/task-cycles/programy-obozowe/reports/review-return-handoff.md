# Handoff: the review of the return step

The person who requested the cycle has delegated intermediate choices to the orchestrator; never ask
a human.

- Worktree (read and run only here): `the worktree of the task`
- Your stage: the review of the return step, made by none of its authors. Method: read
  `.the-way/task-cycle/review/SKILL.md` whole and follow it. A file it names is read only when the
  step that names it comes.
- Range: `6a2ed802..77a273e2` (branch `task/programy-obozowe`). The change before it has passed its
  reviews.
- Judge it against the frozen task `.runs/task-cycles/programy-obozowe/task.md` and the foundation
  entries the return step writes or corrects (D-546, D-447, D-991, D-992 in
  `foundations/decisions.md`).
- The return step's report: `.runs/task-cycles/programy-obozowe/reports/return-report.md`
- Trust boundary: the change takes saved documents from the network; this range is foundation and
  tests.
- Report: `.runs/task-cycles/programy-obozowe/reports/review-return-report.md`. It is the input of the
  cycle's scripts, so write it as a file.
- Directory for working copies: `.runs/review-return/`. A working copy stands only there, never in a
  temporary or scratch directory; remove it, by its full path, before you return and say so in the
  report.
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.
- Rules of this computer: at least 5 GB free before tests or a build; 6 processes at 10 GB free,
  otherwise 2; larger batches in the background through
  `python .runs/heavy/heavy.py -- <command>`; wait with a loop, not a fixed
  sleep; no full gate.
