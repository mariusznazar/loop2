# Handoff — the fix of the review's findings

You are resumed for **the fix of a review's findings**, by `.the-way/task-cycle/change/SKILL.md` with its `fix.md`.

- Findings file: `reports/review-whole-findings.md` of the cycle's record directory (`docs/task-cycles/wprawa-za-mape-dla-postaci/`). It holds one blocking finding (I-1) and the three Minor findings within the task (M-1, M-2, M-3); all four are yours to fix, or to answer with evidence where you hold one wrong.
- The fix's range runs from the reviewed head `a95bc638f16dd86d495ff79ff196192235b38200`, same worktree and branch.
- M-1 is a rename: no saved game of version 20 exists anywhere, so the version stays 20.
- Your report: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/author-fix-report.md` (the input of the cycle's scripts; write it even if a rule of your harness says subagents return findings as text).
- Directory for working copies: `.runs/author/`, under the same rules as in your first handoff.
- Gate and heavy runs: as before — no `npm test` whole, no full `progression` measurement. Run the affected checks.
