# Handoff — the review of the fix 1, task `pomiar-na-wielu-rdzeniach`

You are the reviewer of the whole change, resumed. What your first handoff, `reports/review-whole-handoff.md`, gives about the delegation, the worktree, running things on this computer, your directory for working copies `.runs/review-whole/` and the working copies holds unchanged.

## Your stage and its boundary

- Method: `.the-way/task-cycle/review/SKILL.md`, the review of a fix, with `.the-way/task-cycle/review/fix.md`. Read `fix.md` as the method gives.
- Fix range: base `bb0f527ade42f156252767ab465e66159444dd94` (the head you reviewed), head `ce276c935756721be4e2692131040caf1f438d2d`.
- Findings file: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/review-whole-findings.md` (your blocking finding and your Minor findings within the task, in your words).
- The author's report of the fix: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-fix-1-report.md`, with its evidence in `reports/author-fix-1-evidence/`. It contests I-1 with measurements. These are claims of the author, to verify like every other claim of the report.
- What the orchestrator bound the fix to, beside the findings: the change stays in the balance instrument and does not change the game's simulation (`src/browser/sim/`); the results stay identical to the fork point; the default number of threads and the memory a thread takes stay within what D-483 gives; no library is added. It also told the author to measure where the time goes, and named the garbage collection of the threads and the settings of a worker's heap as an unverified guess of its own.
- Your report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/review-fix-1-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if your tool refuses the write, return the report whole as your answer.
- The full suite stays the cycle's: never run `npm test` without naming test files.
