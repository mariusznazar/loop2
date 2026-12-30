# Handoff — fix of a review's findings (stage: make-change)

You are the author of the change, resumed. Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings". Worktree and rules as in `reports/author-handoff.md` (memory 5 GB, 2 processes, larger test batches through `python .runs/heavy/heavy.py --`, no full gate, break code only with the test meant to catch it, no push).

- Findings file: `.runs/task-cycles/udzwig/reports/review-whole-findings.md` (read whole). No blocking finding; one Minor finding within the task.
- The range of the fix starts at the reviewed head b9c62cf1a2c420191cb790f55123a7da457d6314.
- Your directory for working copies: `.runs/author/`. The working-copy rule of the first handoff holds.
- Report path: `.runs/task-cycles/udzwig/reports/fix-report.md` — an input of the cycle's scripts, write it as a file.
