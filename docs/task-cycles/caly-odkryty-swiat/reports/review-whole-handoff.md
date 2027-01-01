# Handoff: the review of the whole change

Read `reports/common-handoff.md` beside this file first; it binds you (you change nothing and commit nothing).

- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change.
- Range: `4cd1e2ac5..889f6bc1c85d8acc0d59b996b22c4c84dea11a0b`.
- Frozen task, whole: `.runs/task-cycles/caly-odkryty-swiat/task.md`. No spec, no plan, no slice: one author wrote the code, the tests and the foundation entries; a second agent wrote the styleguide and the skill loop2-play in parallel.
- Reports of the two: `.runs/task-cycles/caly-odkryty-swiat/reports/author-report.md` and `docs-report.md`. The screenshots the author names are part of what you can look at.
- No trust boundary and no irreversible operation were found at the start; check that this holds.
- You select your own foundation and guidelines.
- Report: `.runs/task-cycles/caly-odkryty-swiat/reports/review-whole-report.md` (input of the cycle's scripts). Directory for working copies: `.runs/review-whole/`.
- Limit of checks: the requester forbids the whole suite, the whole directories `tests/sim` and `tests/view` and the full gate locally; run only files that concern the change. CI on GitHub runs the whole suite on this head and on the pull request, and the orchestrator reads it.
