# Handoff: reviewer of the whole change

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (read-only for you): `the task worktree`, branch `task/rekordy-i-wprawa` at `a0564dd5c`.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`); read it whole, and `.the-way/task-cycle/review/whole_change.md`, your variant.
- The task, whole: `.runs/task-cycles/rekordy-i-wprawa/task.md`. The plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md`. No spec.
- Range: from the task's base to the head. The base was `52232642d`; the main branch has since been merged twice, last `3b3b8d345`, which is the merge base now: the change is `git diff 3b3b8d345 a0564dd5c` (`git diff origin/main...HEAD`). What came from main is no part of the change.
- The change touches a trust boundary: the reading of saved game documents from the server (`src/browser/sim/saved-game.ts`, `carried-*.ts`). No operation that cannot be undone.
- You select your foundation entries and guidelines yourself, by the parts of the change.

## The slices

| Slice | Commits | Review of its own | Report of its executor |
|---|---|---|---|
| 1 foundation entries | ac5ee845a | none | `reports/executor-1-report.md` |
| 2 state, load, reader | 453f14629, 0c5b56a1c | PASS, `reports/review-slice-2-report.md` | — |
| 3 kept documents and tests | 78490a403 | none | `reports/executor-3-report.md` |
| 4 practice, payment, death | cefb572e2 | none | `reports/executor-4-report.md` |
| 5 card in Siedziba (walk) | 5e818067c | none | `reports/executor-5-report.md` |
| 6 strip and page (walk) | fecec3170, fd93f7957 | none | `reports/executor-6-report.md` |
| 7 screen and end window (walk) | e049c6138 | none | `reports/executor-7-report.md` |
| 8 carrying and reset | 1275c8475, 3afcd52e5 | PASS, `reports/review-slice-8-report.md` | — |
| 9 purchases and „Restart” | 134972b60 | none | `reports/executor-9-report.md` |
| 10 tab „Umiejętności” (walk) | 0b7ebb841 | none | `reports/executor-10-report.md` |
| 11 texts | bd04ce04e, be956b653 | none | `reports/executor-11-report.md` |
| 12 version 57 | 29422a254 | PASS, `reports/review-slice-12-report.md` | — |
| 13 older tests | a0564dd5c | none | `reports/executor-13-report.md` |

Merges of main into the branch, each reviewed with PASS: `2efc9e328` (with the fix `4cddc5c7f`; `reports/review-merge-report.md`, `reports/review-merge-2-report.md`) and `71e99b97a` (`reports/review-merge-3-report.md`). The walk of the whole change: `reports/walk-report.md`. All reports lie in `.runs/task-cycles/rekordy-i-wprawa/`.

## Minor and out-of-scope findings of the earlier reviews

Read them in the reports named above: the slice reviews of 2, 8 and 12 and the merge reviews.

## What the executors and the walk left for you

- Slice 7 changed `src/browser/view/character-skills.ts`, outside its *Change* (it exports `practiceGains`).
- Slice 10 saw by reading only: where a purchase fills a tile during a journey, focus has no button to move to, since „Cofnij” is inactive.
- Slice 11 changed *Verification* lines of `foundations/decisions.md` by hand, not through the record skill; check them against what the tests check.
- Unread material carried to you: slices 6 and 7 left guideline files of the browser view and `guidelines/testing.md` unread or read in part (their reports name them); slice 10 left `guidelines/coding.md`, the styleguide, `src/browser/AGENTS.md` and part of `testing.md`; slice 11's report names its own. Judge the code of those slices against the guidelines.
- The walk saw, outside the task: the tutorial window „Ala nabiera wprawy” says nothing of journeys, which pay practice by another rule.

## Checks

The full set of tests runs in CI on `a0564dd5c`, ordered by the orchestrator (a run on GitHub); you do not run it, nor the whole directories `tests/sim` or `tests/view`, nor `tests/quality`, which CI runs. Run only test files that concern a doubt of yours, with `--test-concurrency=2`, with at least 5 GB of memory free; larger batches through `python <the shared queue script> -- <command>` in the background.

- Directory for working copies: `.runs/review-whole/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/review-whole-report.md`. This file is the input of the cycle's scripts, so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path of a private note in your report.
