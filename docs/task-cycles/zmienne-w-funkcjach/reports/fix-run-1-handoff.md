# Handoff: the fix of the failing tests of run 1 of all the tests in CI

Read .claude/skills/the-way-make-change/SKILL.md and follow it in its variant "the fix of a review's findings". In place of a findings file stand the two failing tests below, with the words of the run's log (run https://github.com/mariusznazar/loop2/actions/runs/52757673047, commit f5478deab; the branch head is now efcba46a6, a fix of another finding).

Worktree and branch: the current directory .runs/worktrees/zmienne-w-funkcjach, branch task/zmienne-w-funkcjach, base 3d32afc5d. The task is .runs/task-cycles/zmienne-w-funkcjach/task.md, the plan plan.md beside it.

## Failing test 1: tests/sim/carried-fields.test.mjs

"every field of a full document of the current version is carried or listed as skipped"
actual: [ 'game.run.copy.baseFunctions.*.variables.*.name: listed as skipped, yet changes the outcome' ]; expected: []

## Failing test 2: tests/invariants/test_new_mechanic_entries.py

test_the_compiler_asks_for_an_entry_at_each_listed_place:
AssertionError: src/browser/sim/types.ts does not hold one line 'export type Condition ='

## Limits of this computer

Check that at least 5 GB of memory is free before every test run and build; tests with 2 processes; wait for a result with a loop, not a fixed sleep; larger batches of tests, tests/quality and npm ci always through the shared queue: python .runs/heavy/heavy.py -- <command>. Name test files one by one; never a directory pattern. Do not run the full gate. Do not push.

## Report

Write reports/fix-run-1-report.md (in .runs/task-cycles/zmienne-w-funkcjach/): the cause of each failure, the change, the commit, each command with its exit code.
