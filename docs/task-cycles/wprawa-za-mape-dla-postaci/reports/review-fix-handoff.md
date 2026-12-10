# Handoff — review of the fix

You are resumed for **the review of the fix of your findings**, by `.the-way/task-cycle/review/SKILL.md` with its `fix.md`.

- Findings file: `reports/review-whole-findings.md` of the cycle's record directory (`docs/task-cycles/wprawa-za-mape-dla-postaci/`).
- The fix report: `reports/author-fix-report.md`.
- Fix range: `a95bc638f16dd86d495ff79ff196192235b38200..b824c7d1a8c88edbffe61483e4bd9b9261c78b2c`, branch `task/wprawa-za-mape-dla-postaci`.
- The trust boundary and the operation that cannot be undone are as in your first handoff: the fix renames two keys of the saved document with the version unchanged at 20.
- Your report: `reports/review-fix-report.md` (the input of the cycle's scripts; write it even if a rule of your harness says subagents return findings as text).
- Directory for working copies: `.runs/review-whole/`, under the same rules as in your first handoff.
- Gate and heavy runs: no `npm test` whole, no full `progression` measurement.
