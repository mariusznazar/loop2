# Handoff — the fix of a review's findings (the one author, resumed)

- Variant of `.the-way/task-cycle/change/SKILL.md`: "the fix of a review's findings".
- Findings file: `reports/review-whole-findings.md` of the cycle's record directory
  (`.runs/task-cycles/zapis-po-zgubionej-odpowiedzi/`). Three Minor findings within the task, none
  blocking.
- The fix's range starts at the reviewed head `a0b5012279017dcfa0b053a894336ee456aa50c4`.
- Report: `.runs/task-cycles/zapis-po-zgubionej-odpowiedzi/reports/author-fix-report.md` (input of
  `task-cycle/remarks_check.py`, so write it as a file).
- Directory for working copies: `.runs/author/`; the rules of the first handoff hold.
- Finding 1 reaches `src/browser/account-api.ts`: read `guidelines/coding-browser-api-client.md` whole
  before you change it.
- Do not run `npm test` whole. One run of Node tests at a time. Note: the reviewer saw
  `tests/view/game-saver.test.mjs` hang under three injected faults of the saver; on the unchanged
  code it passes.
