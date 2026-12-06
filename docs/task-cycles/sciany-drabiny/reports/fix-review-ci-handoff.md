# Handoff — review of the fix of the red CI run (task cycle `sciany-drabiny`)

- Method: `.the-way/task-cycle/review/SKILL.md`; read `fix.md` as it names for the review of a fix.
- What you review: the fix range eda8663edb6b0be227a0bbab6511a1325f972273..HEAD (one commit, 77a91d36; confirm `git rev-parse HEAD`).
- Findings file: `reports/ci-findings.md` (in `.runs/task-cycles/sciany-drabiny/`): the four tests that failed in the CI run; the fix report: `reports/fix-ci-report.md`, with its probes in `reports/fix-ci-probes/`.
- Check that each of the four is fixed for its true cause with no expectation weakened, that the seed chosen for the overlay test is chosen by evidence (the report says seed 9 survives the cold, so not every seed serves), and that the files the fix ran one by one (181 + 32, listed in its probes) cover the reach. Run the two fixed files and the type check yourself; no run of the full gate.
- Your handoffs and reports of the whole change still stand; their limits and working-copies rules bind. Directory for working copies: `.runs/review-whole/`.
- Report: `.runs/task-cycles/sciany-drabiny/reports/fix-review-ci-report.md`; first line `PASS <sha>` or `FAIL <sha>`; with **Unread material**, **Searches not found or unclear**, checks with command and exit code, working copies.
