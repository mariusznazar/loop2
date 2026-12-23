# Handoff — the fix of a red CI (the one author, resumed)

- Variant of `.the-way/task-cycle/change/SKILL.md`: "the fix of a review's findings".
- Findings file: `reports/ci-findings.md` of the cycle's record directory
  (`.runs/task-cycles/zapis-po-zgubionej-odpowiedzi/`).
- The fix's range starts at the head `0525e0fafd8edc1c1f30a661d402202bee7e5338`.
- Run the failed test file on your fix, and the other test files under `tests/invariants` that read
  the files you change. Do not run `npm test` whole. One run of Node tests at a time.
- Report: `.runs/task-cycles/zapis-po-zgubionej-odpowiedzi/reports/ci-fix-report.md` (input of
  `task-cycle/remarks_check.py`, so write it as a file).
- Directory for working copies: `.runs/author/`; the rules of the first handoff hold.
