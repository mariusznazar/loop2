# Handoff — review of the fix of the whole change (stage `review-fix`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. Method: `.the-way/task-cycle/review/SKILL.md` with `fix.md`. You change nothing.

Range: 8e2ba6ed4..85b407596. Findings file: `docs/task-cycles/kucharz/reports/review-whole-findings.md`; the earlier review: `review-whole-report.md`; the author of the fix: `fix-report.md` (it contests part of Minor 11 and Minor 14, and fixes Minor 7 in comments only). Frozen task: `docs/task-cycles/kucharz/task.md`.

The gate failed before the fix on `test_prettier_source_format`: run `test_quality_invariants` of `tests/quality` whole through the queue on the head. Never the whole `npm test`.

Report: `docs/task-cycles/kucharz/reports/review-fix-report.md`; your directory for working copies `.runs/review-fix/`.
