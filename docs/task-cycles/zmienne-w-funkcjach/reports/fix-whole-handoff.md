# Handoff: the fix of the findings of the review of the whole change

Read .claude/skills/the-way-make-change/SKILL.md and follow it in its variant "the fix of a review's findings". The findings file is reports/whole-findings.md (in .runs/task-cycles/zmienne-w-funkcjach/); the reviewer's full report is reports/reviewer-whole-report.md, its probe reports/reviewer-whole-probe.mjs. The findings concern several slices and you made none of them.

Worktree and branch: the current directory .runs/worktrees/zmienne-w-funkcjach, branch task/zmienne-w-funkcjach, head 6c7a572bc (main with pull request 311 merged in). Range of the task: origin/main...HEAD. The task is task.md, the plan plan.md, both beside the record.

Fix every finding, or answer with evidence one you hold wrong or not to be fixed by code. Notes:
- Finding 5 and 13(b), the Verification texts of decisions: leave them, the return step after you writes them.
- Finding 7: walk the points named there in the game (.claude/skills/loop2-play/SKILL.md).
- Finding 11: check it on a screen at 360 x 740 before and after.
- Finding 16(c): a split of carried-programs.ts is welcome only where it is a part that changes on its own (WAY-365); otherwise answer it.
- Finding 18: a change of the decision's text belongs to the return step; say in your report the sentence D-1148 needs.
- Where you change what a user sees, walk it in the browser.

## Limits of this computer

Check that at least 5 GB of memory is free before every test run and build; tests with 2 processes; wait for a result with a loop, not a fixed sleep; tests/quality, npm ci and larger batches of tests always in the background through the shared queue: python .runs/heavy/heavy.py -- <command>. Name test files one by one; never a directory pattern. Do not run the full gate. Break code on trial only together with the test meant to catch it. A browser: one at a time on this computer, headless, at least 6 GB free. Do not push the task branch.

## Report

Write reports/fix-whole-report.md: for each finding by number what you did, the commits, each command with its exit code, and Defects left uncorrected.
