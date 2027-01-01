# Handoff — review of the return step and of the merge with the target branch

You act for the human who asked for this cycle. You made none of the change. Your questions go to
the orchestrator. Read-only: change no file of the worktree.

- Worktree: `the task's worktree`, branch `task/podroz-w-tle`, head `0c88df04b`.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole.
- Frozen task: `.runs/task-cycles/podroz-w-tle/task.md`.
- Two things to review, in one report:
  1. The return step, range `42e950517..caf05c699`, against the task and the entries it writes or corrects (D-1472, D-118). Its report: `.runs/task-cycles/podroz-w-tle/reports/return-report.md`. The review of the whole change passed `42e950517`.
  2. The merge of the target branch, commit `0c88df04b` (parents `caf05c699` and `c194ad0fa`). Question: do the two sides still hold together? It brought in the tasks caly-odkryty-swiat (PR 338: the whole discovered world of a journey, panning on the phone, D-1595) and kolejne-mapy-kucharza (PR 339: maps, save version 53). Foundation entries it brought that bear on the parts this change touches (browser-view): D-1595, D-1476 and whatever else your reading finds. One conflict, in `foundations/decisions.md`, was settled by keeping both appended entries.
- Directory for your working copies: `.runs/review-merge/`.
- Report: `.runs/task-cycles/podroz-w-tle/reports/review-merge-report.md`, written as a file (input of the cycle's scripts).
- Do not read `cycle.md` or other files of the record directory except those named here.

## Limits (binding, from the human)

At least 5 GB free before tests; at most 2 test processes; never the whole set, the full gate, nor whole `tests/sim` or `tests/view` — all tests run on GitHub for this head; larger batches only in the background through `python .runs/heavy/heavy.py -- <command>`; wait by a loop; no browser (another agent looks at the game now). Public repository: no report names a path or title of a private note.
