# Handoff — review of the return step

You work for the person who requested this task cycle; they delegated intermediate choices to the cycle. You made none of this change.

- Worktree (your root): `the task's worktree`, branch `task/znak-na-mapie`. Range: `bc1af3da..3de1610f`. `.the-way` is populated at the pinned commit.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the return step. Read-only.
- Review against the task (`.runs/task-cycles/znak-na-mapie/task.md`) and the entries the return step writes or corrects. The author's account: section "Return step" of `reports/author-report.md`.
- Foundation: the entries the range changes and those they cite (open by identifier; `foundations/decisions.md` is large). Guidelines: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`.
- Working-copy directory: `.runs/review-return/`. Report: `reports/review-return-report.md` under `.runs/task-cycles/znak-na-mapie/`.
- Working copies: every copy you make stands directly in your directory and nowhere else (not in the system temp or a scratch directory), with `.the-way` populated if checks run there; remove it before you return (worktree: `git worktree remove --force` then `git worktree prune`), by a path written out in full, and say so in the report.
- Machine rules (binding): check at least 5 GB free before a test run or build; 6 test processes when 10 GB free (queue `--free 10`), else 2; `tests/quality`, `npm ci` and larger batches in the background through `python .runs/heavy/heavy.py [--free GB] -- <command>`, waited for in a loop; no full `npm test` (CI runs it); browser one at a time with 6 GB free, headless.
