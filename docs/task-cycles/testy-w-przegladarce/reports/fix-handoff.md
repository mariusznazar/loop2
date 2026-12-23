# Handoff: fix of the review's findings — testy-w-przegladarce

You make: **the fix of a review's findings** (`.the-way/task-cycle/change/SKILL.md` and `fix.md`). Same worktree, branch and rules as your author handoff (`reports/author-handoff.md`).

- Findings file: reports/review-whole-findings.md (I1, I2 blocking; M1 Minor within the task: fix all three). The reviewer's probe files stand beside it (`review-whole-replace.mjs`).
- Range of the fix starts at 7405ddd25b38e31e5ee962c6368fc9e9b7dd59c8.
- Show I1 fixed by seeing the scroll scenario fail on the broken bar and pass on the healthy game.
- `check_instructions.py` is to report no warning.
- After your fix the orchestrator repeats the 10 runs on GitHub; push nothing. In those runs on 7405ddd2 all 10 passed, the step with the download 38-49 s, so `tests.yml` needs no change.
- Report: .runs/task-cycles/testy-w-przegladarce/reports/fix-report.md (required file, input of `remarks_check.py`). Directory for working copies: .runs/author/.
- Memory limits of today still hold: check free RAM before a browser, one browser, at most 3 test processes.
