# Handoff: the review of the return step

Read .claude/skills/the-way-review-change/SKILL.md and follow it: you review the range of the return step of a task cycle and you made none of it. Read-only: change no tracked file. Work in your current directory .runs/worktrees/zmienne-w-funkcjach, branch task/zmienne-w-funkcjach.

- Range: 86f05b280..e498ea6f0.
- Judge it against the task (.runs/task-cycles/zmienne-w-funkcjach/task.md) and the foundation entries the step writes or corrects, against the code.
- The author's report: reports/return-step-report.md (in the same directory). Its first item for the human: To do 11 says a changed value in a use acts like a changed rule, but where no rule of the function holds the variable the code resets, erases and raises nothing, and the author narrowed D-93, D-131, D-440 and D-442 to the code. Judge it. Check also what the player loses there: whether such a change made in a map run can still be kept with „Zapisz w programie”, or is dropped without a word.
- The list of what the step had to correct: reports/return-step-handoff.md.

## Limits of this computer

Check that at least 5 GB of memory is free before every test run and build; tests with 2 processes; wait for a result with a loop, not a fixed sleep; tests/quality and larger batches of tests always through the shared queue: python .runs/heavy/heavy.py -- <command>. Name test files one by one. Do not run the full gate.

## Report

Write reports/reviewer-return-report.md: first line PASS or FAIL with the commit. Your directory for working copies: .runs/reviewer-return/.
