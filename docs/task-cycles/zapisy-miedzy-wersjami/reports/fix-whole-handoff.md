# Fix of the findings of the review of the whole change

Root: the worktree of the task (every path you read or write starts with it; the main checkout outside it is the main checkout and is never written). Branch task/zapisy-miedzy-wersjami, reviewed head 450e7852.

Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings". Findings file: `reports/review-whole-findings.md` in `R` = .runs/task-cycles/zapisy-miedzy-wersjami/. Fix the three blocking findings first, each with a test that fails without the fix, then the Minor findings, all of which lie within the task. Commit the blocking fixes apart from the Minor fixes, so that the Minor commits can be reverted alone.

Notes on single findings:
- Blocking 3: name the lost things; do not change D-546.
- Minor 6 (the lower-case example of D-547): leave it, the return step corrects foundation entries. Do not change `foundations/`.
- The lost practice of an outing is settled as not named; add nothing for it.
- A Minor finding whose fix would cost far more than it gives, or whose fix you hold wrong: leave it and say why, with evidence, under Defects left uncorrected.

Read: `R/task.md`, `R/spec.md` (the passages your findings touch), `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-saved-game.md`, `src/browser/AGENTS.md`, and in `foundations/decisions.md` D-402, D-544, D-546 (by search). Read `guidelines/styleguide-browser-view.md` where you change what a player sees.

The reviewer's probe of blocking 1 and 3: `R/reports/review-whole-reset-probe.mjs`.

After the fix, run `npm run build` and `node --test "tests/**/*.test.mjs"` once (before the fix all 5862 passed), `npm run typecheck`, prettier and eslint on changed files, and `python -B .the-way/elements/common/foundation_check.py` (0 errors before the fix). One test run at a time; never `npm test` with no file. No `eslint --fix`, no `python -` with a heredoc, nothing left running. Report: `R/reports/fix-whole-report.md`.
