# Repair: four view tests left failing by earlier slices

Root: the worktree of the task, branch task/zapisy-miedzy-wersjami. You are the agent of a fix; follow .the-way/task-cycle/change/SKILL.md for reading, checks, commit and report. Read guidelines/coding.md and guidelines/testing.md; for product code of src/browser also src/browser/AGENTS.md. The spec is .runs/task-cycles/zapisy-miedzy-wersjami/spec.md, the plan plan.md beside it (read only the slices that touched what you fix).

The slices of the plan ran only their own checks. `node --test "tests/view/*.test.mjs"` on the head (0f33923b) gives 3050 tests, 4 failing:

1. tests/view/gone-part-lines.test.mjs:259 — looks for `.rule-gone {`; a later slice added `.trip-gone` to that selector.
2. tests/view/judging-cache-page.test.mjs:223 and :388 — `no loadPreviousSavedGame call is waiting`; likely since commit a97b6b23 took the pull of the previous save off the page.
3. tests/view/uncaught-failure.test.mjs:912 — „after an error nothing handled, a reset that succeeds closes the game that stood, builds none and leaves the waiting screen with the sentence alone”; cause not looked at.

For each, find the cause and the commit that brought it, then decide: a stale test is brought to the behaviour the spec and the decisions give, without weakening what it holds; a defect of the product is fixed in the product. Say which it was for each. The log of the run is .runs/orchestrator/view-tests.log. Then run `node --test "tests/view/*.test.mjs"` once, one run at a time, plus `npm run typecheck`, and prettier and eslint on changed files. Do not run `npm test` without a file. Do not start `python -` with a heredoc; leave no process running. Commit by path in English. Report to .runs/task-cycles/zapisy-miedzy-wersjami/reports/view-repair-report.md.
