PASS 2478be5251c7ae3caa6a8c6d099c47bbf4b891db

# Review of the return step: koliste-zaleznosci, 957012280..2478be525

Blocking: 0. Minor: 0 new. Out of scope: 0.

## Critical

None.

## Important

None.

## Minor

None new. The two Minor findings of `reports/review-whole-report.md` stand again after the revert 957012280, and this range does not touch them: `tests/sim/import-cycles.test.mjs` missing from the lists of `guidelines/testing.md`, and one rule naming D-1040 and `simulation-import-cycles`, which hold only its sentence on imports. The author's report carries both for the request's list.

## What was judged

- The range: one commit, one clause in the rule "Gdzie dochodzi nowa mechanika" of `guidelines/coding-simulation-module.md`, prose only.
- Against D-1040 and `simulation-import-cycles`: the clause gives the same qualification, no narrower and no broader: only an import that stays in the running code counts, and an import of types does not, also with `type` at a single name. The sentence keeps the ban for a mechanic's file and does not extend it to every file of the simulation, which was the fault of the reverted fix.
- Against the task: point 4.4 still stands in the rule, and the exception is that of question 1 and of row 1 of *Settlements to record*. The other points of the rule are untouched. Row 1 stands in D-1040 and the invariant, row 2 in the rule.
- Against the code: the correction was needed. With type imports counted, `cooking.ts`, `enchanting.ts` and `furnace.ts` each import a file that reaches them back; counted as D-1040 has it, no file is on a circle. The author's names of the connections are right.
- Against `.the-way/product-guidelines/template.md`: the clause repeats part of D-1040, which the template discourages (WAY-312). I make no finding of it: the task orders the ban written in the rule, and the ban without its exception says something the decision does not.
- Parts of D-1040 (WAY-419): opened `tests/sim/import-cycles.test.mjs`. The case "no files of the simulation depend on each other in a circle" holds the ban and asserts that `data/items.ts` is read; the case "an import of types alone closes no circle, however it is written" holds the exception, `type` at a single name included. This range alters no decision and no invariant.
- Other places that state what changed: search repeated in `foundations/`, `guidelines/`, the skills and the two `AGENTS.md`; no place contradicts the change.
- Own-work check of the author: fits the weakest place, the agreement of the sentence with D-1040; repeated with the same result.
- Walk: no behaviour a user sees changes; agrees with the diff.

## Declined to judge

- D-1023 standing twice: on the base too, fixed on main.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD` | 2478be525, the head of the range; working tree clean |
| `git diff 957012280 2478be525`, read whole | one file, 3 lines added, 1 removed |
| `node reports/type-circles-probe.cjs <worktree>` (run from the scratchpad, then kept in `reports/`) | exit 0; type imports counted: 70 of 156 files on a circle, the three mechanic files among them; not counted: 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 22 errors, all of D-1023, the known count |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |

Not run: tests and builds, as the handoff sets; the range changes no code. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `reports/review-whole-report.md` (its first 70 lines), `reports/review-fix-report.md`, `reports/return-handoff.md`: what the reverted fix got wrong and what stayed open.
- `.the-way/task-cycle/skill/return_step.md`: what the step owes.
- `.the-way/product-guidelines/template.md`: the form of a rule.
- Imports of `src/browser/sim/`: whether the sentence agrees with the code.

## Working copies

None made.

## Unread material

none

## Searches not found or unclear

none
