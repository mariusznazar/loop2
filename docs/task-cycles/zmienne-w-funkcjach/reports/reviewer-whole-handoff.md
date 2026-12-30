# Handoff: the review of the whole change

Read .claude/skills/the-way-review-change/SKILL.md and follow it: you review the whole change of one task, and you made none of it. Read-only: change no tracked file. Work in .runs/worktrees/zmienne-w-funkcjach (your current directory), branch task/zmienne-w-funkcjach.

- Range: the change of the task is `git diff origin/main...6c7a572bc` (head 6c7a572bc). The task started from 3d32afc5d; main has since taken pull request 311 (a bigger backpack: `backpackCap` now takes the character and the map), merged into the branch in 6c7a572bc with no conflict. Both sides changed foundations/decisions.md, src/browser/sim/game.ts, src/browser/sim/program.ts, src/browser/sim/understanding.ts and src/browser/view/program-editor.ts: judge that the two work together there. The merge is yours to review too.
- Task (frozen): .runs/task-cycles/zmienne-w-funkcjach/task.md. Plan: plan.md beside it. No spec. Record with each slice's commit range, its mechanical check, which slices had a review of their own (2, 3, 4, 5, 16) and the autonomous choices: cycle.md beside it. A slice's range runs from the head of the row above it (slice 1 from 7f7b25073, the commit of the foundation entries) to its own head; fixes after slice 16: efcba46a6 (slice 16, reviewed), f15927763 (the fix of the red CI run, not reviewed).
- Executor reports of the slices without their own review, to read: reports/executor-{1,6,7,8,9,10,11,12,13,14,15}-report.md. Reports of walks in reviewed slices: executor-5-report.md. Report of the foundation entries: reports/foundation-report.md (slice 1 had no review of its own). Report of the fix of the CI run: reports/fix-run-1-report.md.
- Run of all the tests in CI after the last slice: https://github.com/mariusznazar/loop2/actions/runs/52757673047 on f5478deab: red only in tests/sim/carried-fields.test.mjs and tests/invariants/test_new_mechanic_entries.py; all other tests passed on that commit, so repeat no test it gave on unchanged code. Both are fixed in f15927763. tests/sim/carried-fields-26 to -43 read the fixture that fix changed and were not run after it: run them.

## Minor findings of the slice reviews

List in your report those that still hold and are within the task: the reviews of slices 2, 3, 4, 5 and 16 (reports/reviewer-{2,3,4,5,16}-report.md; what each leaves to you is also in the column of reviews in cycle.md). Judge a Minor only if it still holds on the head.

## Points the executors left to you

- Two head comments name „← Program” and „← Funkcja” without „← Grupa”: src/browser/view/rule-editing.tsx (file head) and src/browser/program-panel.css near line 887.
- At 360 px a use row in a map run, with long names without spaces, wraps into a narrow column (executor-13-report.md).
- The action row of a marked action shows the time of the thing under the mark (executor-14-report.md).
- The misfit reason starts with the thing's name in lower case („patyk tu nie pasuje”) (executor-14-report.md).
- src/browser/sim/reset-scope.ts near line 85 keeps a program without the check of its uses that the reader of older saves makes (executor-16-report.md, Return).
- The colour tokens --variable-field and --variable-place: their values are the agent's choice, the second read from a mockup; the request will say so.
- The Verification texts of decisions D-93, D-126, D-131, D-164, D-310, D-440, D-442, D-547, D-992, D-1141, D-1143, D-1200 to D-1209 are brought up to date by the return step after you; name only those that are wrong beyond that.

## Limits of this computer

Check that at least 5 GB of memory is free before every test run and build; tests with 2 processes; wait for a result with a loop, not a fixed sleep; tests/quality, npm ci and larger batches of tests always through the shared queue: python .runs/heavy/heavy.py -- <command>. Name test files one by one; never a directory pattern. Do not run the full gate. Break code on trial only together with the test meant to catch it. A browser: one at a time on this computer, headless, at least 6 GB free.

## Report

Write reports/reviewer-whole-report.md (in .runs/task-cycles/zmienne-w-funkcjach/): first line PASS or FAIL with the commit; for each blocking finding the slice it comes from, or that it comes from none. Your directory for working copies: .runs/reviewer-whole/.
