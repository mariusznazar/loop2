# Handoff — review of the fix of the second red CI run (task cycle `sciany-drabiny`)

- Method: `.the-way/task-cycle/review/SKILL.md`; read `fix.md` as it names for the review of a fix.
- What you review: the fix range d639a32c93e7ba0810f89f59900f03ff7dcd0b73..HEAD (one commit, acc52c90; confirm `git rev-parse HEAD`).
- Findings file: `reports/ci-findings-2.md` (in `.runs/task-cycles/sciany-drabiny/`); the fix report: `reports/fix-ci2-report.md`. The fix is Prettier's reformatting of two test files; check that it changes the formatting alone (`git diff -w`, and a run of the two files' tests), run the quality test `npm test -- tests/quality/test_quality_invariants.py` yourself on a worktree of the head, and say whether the fix's claim of which earlier commits left the files unformatted holds (`git log` of each file). No run of the full gate.
- Your handoffs and reports of the whole change still stand; their limits and working-copies rules bind. Directory for working copies: `.runs/review-whole/`.
- Report: `.runs/task-cycles/sciany-drabiny/reports/fix-review-ci2-report.md`; first line `PASS <sha>` or `FAIL <sha>`; with **Unread material**, **Searches not found or unclear**, checks with command and exit code, working copies.
