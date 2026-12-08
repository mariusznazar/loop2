# Handoff — fix of the findings of the review of the whole change

You are the one author of the change, resumed. Variant of your method: "the fix of a review's findings".

- Worktree: `the task's worktree`, branch `task/potem-po-czynnosci`.
- Method: `.the-way/task-cycle/change/SKILL.md` and, for your variant, `fix.md` beside it, read whole.
- Findings file: `reports/review-whole-findings.md` (under `.runs/task-cycles/potem-po-czynnosci/`). Fix the blocking findings 1 and 2, then the Minor findings within the task, 3 to 5.
- The fix's range runs from the reviewed head `92b047f43f9fd9480688bd87032d316c361f2190`.
- The reviewer's probe and the list of surviving mutants, which you may read: `reports/review-whole-probe-death-completion.diff`, `reports/review-whole-stryker-survived.txt`.
- Report path: `.runs/task-cycles/potem-po-czynnosci/reports/fix-1-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- Directory for working copies: `.runs/author/`, by the paragraph "Working copies" of your first handoff.

## Notes that bind you

- For finding 1, show for each real gap the reviewer lists that its new or changed test fails when the code it stands for is broken as the reviewer describes, and passes on the code as it stands. Give each such run in the report with its command and exit code. Restore the code after each, and check with `git status` and `git diff` that only your intended changes remain.
- For finding 4, a file of the-way that a finding names is read as a file by its path: `.the-way/product-guidelines/coding/SKILL.md`. Read there what applies to adding a row for a new file of an existing kind.
- `guidelines/styleguide-browser-view.md` applies before changing a file of `browser-view` (finding 3 is a comment of a view module): read the parts of it that bear on that module, and name in your report what you read; read `guidelines/coding-browser-module.md` whole.
- Do not run the full `npm test` and no full gate: the final gate is CI's. Run the focused tests of the files you touch, `python -B .the-way/elements/common/foundation_check.py`, `npx prettier --check` and `npx eslint` on the changed files, each reported with its command and exit code.
- Commit by path, never `git add -A`; messages in English in the form of the repository's log.
