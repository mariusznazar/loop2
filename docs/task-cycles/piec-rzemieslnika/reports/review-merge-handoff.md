# Handoff: review of the renumbering and of the merge of `main`

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the reconciliation with the target branch. You made none of the change and change no file of the branch.
- Range to review: cc739032..1d40d302: the renumbering commit f9433fbb (map D-991..D-999 to D-993..D-1001; compare the pass with it, "The renumbering of the task's decisions" in `.the-way/task-cycle/skill/SKILL.md`) and the merge 1d40d302 of `origin/main` 0fb06f6e (PR 280 shared absence, PR 281 camp programs, PR 282 faster Stryker).
- The question: do the two sides still hold together? The camp has no furnace: a camp „Wytwórz” offers and does nothing that needs a place of work; the saved game is version 36. Judge the foundation entries `main` brought that bear on the parts this change touches (the report names them).
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; the report of the agent that merged: `docs/task-cycles/piec-rzemieslnika/reports/merge-report.md`
- Runs: check that at least 5 GB of memory is free; large batches in the background through `python .runs/heavy/heavy.py -- <command>`; do not run the full gate. One test of `tests/quality`, `test_child_left_running_by_an_exited_process_is_killed`, failed for the merger on this computer in a directory neither side changed: find out whether the change or this computer causes it (running it on `origin/main` in a copy tells).
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/review-merge-report.md`
- Your directory for working copies: `.runs/review-merge/`
- `cycle.md` and the other files of the record directory not named here are not yours to read.
