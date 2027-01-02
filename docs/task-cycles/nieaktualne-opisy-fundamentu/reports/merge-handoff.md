# Handoff: finish the merge of main, and bring three slices up to date

Work from the worktree's root,
`the task's worktree`. Every file you edit and your
working directory are under it, never under `the main checkout` itself. You do the work
yourself and dispatch no agent.

The task: `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`. The plan: `plan.md` beside it.
The method: `.the-way/task-cycle/change/SKILL.md`, its section 3 for a merge.

## The merge

`git merge origin/main` (head a42951e35) is under way with conflicts in `foundations/decisions.md`
and `guidelines/testing.md`. The target branch brought two changes that touch the same descriptions:
the picture of the camp on Siedziba (D-1690, D-1691, D-04, D-532, D-421, D-502, D-389 and others)
and the larger save (D-1700, D-104, D-204, D-207, D-208, D-356, D-425). Where the two sides differ
about the picture of the camp or the size of the save, the content of main wins; everything else this
task corrected stays. Commit the merge when resolved (add by path).

## After the merge

1. Slices 6 (D-275, D-502, test lines of headquarters-screen and run-screen-phone), 14 (D-532,
   D-04, D-421) and 18 (D-276, testing.md, tabs browser test, D-75, D-88) were made before the
   merge. Check each again against the new Siedziba, as plan.md gives their goals, and correct what
   is no longer true. Their reports are in `reports/`.
2. Read every sentence this branch changed that the merge also changed, and check it still holds.
3. Slice 18 left `tests/static-files.test.mjs` claimed by no part, so the foundation check fails. Do
   not edit the part map: move that test into a test file a part already claims, where
   `guidelines/testing.md` allows it.
4. Slice 18 made the tabs browser test of `tests/browser/screen-acts.test.mjs` take about 230 s
   instead of about 10 s. Bring it near its old time while a locked page still fails it.
5. Slice 18 saw, on the journey screen in the phone layout, tab 4, the tab bar at 178 px at scroll 0
   and at 771 px at scroll 40 (see its report). Find the cause in the running test browser. Where it
   is the product breaking D-276, change no product code: report it with the numbers and the cause.
   Where it is the measurement, correct the test.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- `npm run typecheck`.
- `npm test -- <file>` for each test file you changed, and for the test files section 3 of the method
  gives for a merge; one file at a time, never a whole directory of tests/sim or tests/view.
- `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py`
  with `LOOP2_INVARIANT_PROCESSES=2`, in the background; wait for it in a loop.
- `package-lock.json` or `package.json` changed by the merge: run `npm ci` through the same queue.
- At least 5 GB of free disk before tests and builds. One browser at a time, headless, at least 6 GB
  of free memory. Break code on trial only with the test that should catch it.

## Report

Write `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/merge-report.md` (full path under the
worktree): the conflicts and how each was resolved, what you corrected after the merge, the commits,
each check with its exit code, what stayed unchecked. Remove your working directories. Commits in
English with an emoji, as the repository writes them; no private paths in them.
