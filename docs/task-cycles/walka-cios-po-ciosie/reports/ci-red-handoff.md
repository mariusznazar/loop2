# Handoff - fix of the red CI

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human.

- Worktree: `the worktree`, branch `task/walka-cios-po-ciosie`, head `604c4a68`.
- Method: `.the-way/task-cycle/change/SKILL.md`, the fix of findings. Findings file: `docs/task-cycles/walka-cios-po-ciosie/reports/ci-red-findings.md`.
- Fix the code, not the test. CI stopped on this, so also run every test file of `tests/invariants/` and of `tests/quality/` (the latter in the background through `python the shared queue script of the main checkout --`; at least 5 GB free, at most 2 test processes) and fix any other failure the branch causes; after `npm run build` where a test reads built files. Also typecheck, build, the view tests (through the queue), `python -B .the-way/elements/common/foundation_check.py`, prettier and eslint on edited files. Never the full gate. Commit by path, English message; never push.
- Report: `docs/task-cycles/walka-cios-po-ciosie/reports/ci-red-report.md`, each check with its exit code, "Defects left uncorrected", "Unread material", "Searches not found or unclear". `cycle.md` is not yours to read.
