# Handoff — review of the fix

- Method: `.the-way/task-cycle/review/SKILL.md`, the review of a fix. Read-only.
- Range: the fix alone, `ef2ada77f..bb25ff4f4`. The later merges of `main` on the branch are reviewed by another agent and are not yours.
- Findings: `reports/review-whole-findings.md`. The report of the fix: `reports/fix-report.md` (in `.runs/task-cycles/drogowskazy-w-programie/`).
- Worktree, working copies and rules of this computer: as in your first handoff. Directory for working copies: `.runs/review-whole/`. The checked-out head is now `76ab191fe`, with saved-game version 56; to run a test on the fix head, make a worktree of `bb25ff4f4`.
- Do not run the whole `tests/sim`, `tests/view` or `npm test`: CI run 53151356682 on `76ab191fe` passed on its second attempt.
- Report file: `.runs/task-cycles/drogowskazy-w-programie/reports/review-fix-report.md`.
