# Handoff: the return step

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root): `the task worktree`, branch `task/rekordy-i-wprawa`, head `219366eed`.
- Your stage: the return step of a planned change. Read whole `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`, and `.the-way/task-cycle/change/SKILL.md` (`make-change`); read the `SKILL.md` of an element when you write an entry of it.
- The change: `git diff origin/main...HEAD` (merge base `3b3b8d345`). The frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md`. The plan, with its *Foundation entries* and *Settlements*: `.runs/task-cycles/rekordy-i-wprawa/plan.md`. No spec.
- Entries the change writes or changes: read them from the diff of `foundations/`; the part map of the touched parts is `foundations/part_map.md`.
- Commit on the branch; do not push. With nothing to correct, commit nothing.
- Directory for working copies: `.runs/return-step/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/return-step-report.md`, with the list **Parts and their checks:** the method asks for. This file is the input of the cycle's scripts, so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any commit or message.

## Limits of the user on this computer

No run of the full set of tests and no run of the whole directories `tests/sim` or `tests/view`; only test files that concern what you change, with `--test-concurrency=2`, with at least 5 GB of memory free; larger batches through `python <the shared queue script> -- <command>` in the background.
