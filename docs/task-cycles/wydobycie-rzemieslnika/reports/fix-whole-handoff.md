# Handoff — the fix of the findings of the review of the whole change

Work from the root of the worktree `the worktree's root` (branch `task/wydobycie-rzemieslnika`, head 2ee217c2). Edit only files under it; never the main checkout. You fix with the-way's `make-change` (`.the-way/task-cycle/change/SKILL.md`), as the agent fixing a review's findings. The person who requested the cycle has delegated intermediate choices to the orchestrator: you ask no human.

**Findings file:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/findings-whole.md`. The task: `.runs/task-cycles/wydobycie-rzemieslnika/task.md` (read what a finding needs).

**Fix** I1 (blocking) and Minor 1, 3, 4, 5, 6, 7, 8, 9 and 12.
**Leave:** Minor 2 (the wording of D-956) and Minor 11 (environment facts) to the return step, which follows; Minor 10 is a sentence of the request. A finding you hold wrong you answer with evidence instead of changing the code.

**Checks:** the affected test files; `python -B scripts/test.py tests/quality/test_quality_invariants.py` through the queue, in the background; prettier and eslint on every changed file; `python -B .the-way/elements/common/foundation_check.py`. At least 5 GB of memory free before tests; with at least 10 GB free a run of many test files goes in 6 processes through `python .runs/heavy/heavy.py --free 10 -- …`, one such run at a time, else at most 2; no full gate. Wait for your runs before you return.

Directory for working copies: `.runs/fix-whole/`. Never remove `node_modules` or a directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`. A new `tests/sim/*.test.mjs` goes into `tap.testFiles` of `stryker.config.json`.

Commit by explicit paths, messages in English. Report to `reports/fix-whole-report.md` (for each finding: what changed, or why not; **Defects left uncorrected**; commits; checks). Return status, commits and the check results.
