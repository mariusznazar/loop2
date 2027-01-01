# Handoff: fix of the findings of the review of the whole change

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root): `the task worktree`, branch `task/rekordy-i-wprawa`, head `a0564dd5c`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "the fix of a review's findings". Read it whole.
- Findings to fix: `reports/review-whole-findings.md`, whole path `.runs/task-cycles/rekordy-i-wprawa/reports/review-whole-findings.md`: 2 blocking and 12 Minor; fix all of them. The fix's range runs from `a0564dd5c`. A finding you hold wrong you answer with evidence.
- Autonomous choice for I1: where both „Kup” and „Cofnij” disable themselves, the focus goes to the collapser of the tree that holds the tile, unless a rule of the styleguide names another place; the styleguide gets the sentence for the case. The test of this fix belongs in `tests/browser` (`guidelines/testing.md`, „Not tested on purpose”); run that one browser test file yourself.
- A change of an entry of `foundations/decisions.md` (findings of *Verification* and D-546) follows the method of the record skill: read `.claude/skills/the-way-record-decision/SKILL.md` and what it points to.
- Read `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (the passages on focus and the screen Postać at least), `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md`.
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md`. Commit on the branch; do not push.
- Directory for working copies: `.runs/fix-whole/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/fix-whole-report.md`. This file is the input of the cycle's scripts, so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any commit or message.

## Limits of the user on this computer

No run of the full set of tests and no run of the whole directories `tests/sim` or `tests/view`; only the test files that concern the fix, with `--test-concurrency=2`, with at least 5 GB of memory free; `tests/quality` and larger batches through `python <the shared queue script> -- <command>` in the background. One browser at a time, headless, with at least 6 GB free. Wait for results with a loop, never a fixed sleep.
