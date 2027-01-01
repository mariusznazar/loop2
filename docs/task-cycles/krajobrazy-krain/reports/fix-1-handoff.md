# Handoff — the fix of a review's findings

- Worktree: the task's worktree, task/krajobrazy-krain, fix range starts at 9629b24a5.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings".
- Findings file: `reports/review-whole-findings.md` (under `.runs/task-cycles/krajobrazy-krain/`): the blocking I1, the Minor M1-M5 (all within the task, all to fix) and two checks red in CI on the branch.
- The reviewer's probe, if useful: `.runs/task-cycles/krajobrazy-krain/reports/review-whole-probe.mjs.txt`.
- Your directory for working copies: `.runs/author/`. Report: `.runs/task-cycles/krajobrazy-krain/reports/fix-1-report.md` (input of the cycle's scripts, write it as a file).
- The constraints of your first handoff hold (no full test set, shared queue for `tests/quality`, 2 test processes, smallest changes in shared files, no private paths, do not push). Run the two failing tests again locally through the queue.
- Where M4 cannot be closed without touching what another session edits in `lands.ts`, change only the comment.
- M5 asks for a measurement: measure the first picture of a journey against the base in one headless browser and state the numbers; change code only if the cost is plainly large.
