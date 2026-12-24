# Handoff — reviewer of the whole change

Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), read whole. Your variant: the review of the whole change, made by an agent that made none of it. Read-only: no edit, no commit.

Range: f25affc445191827fe01390a04cce76c086fc857..f5e85ffbaef280bdf76b182649041437f11c518e. Frozen task (read whole): `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/review-whole-report.md`. Working copies directory: `.runs/review-whole/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you.
Select your own foundation and guidelines by the parts of the change.

## Answers of the two questions at start

Trust boundary: no. Irreversible operation: no. The task moved no pin.

## Slices: none had a review of its own

| Slice | Range | Executor's report | What the mechanical check passed on |
|---|---|---|---|
| Foundation entries | f25affc4..e7cceff4 | `reports/foundation-report.md` | D-980 says two things beyond row 1 (quick is the default; the comparison with the opener stops early in both) |
| 1 | e7cceff4..00ef12c6 | `reports/slice-1-report.md` | — |
| 2 | 00ef12c6..1a07d417 | `reports/slice-2-report.md` | `guidelines/testing.md` read in part; the test of `balance-instrument-repeatability` lets through one form of import (a planner's choice, accepted by the orchestrator) |
| 3 | 1a07d417..9edd3952 | `reports/slice-3-report.md` | `balance/fingerprint.mjs` changed outside *Change* (two exports) |
| 4 | 9edd3952..65a2fe3e | `reports/slice-4-report.md` | `balance/engine.mjs` changed outside *Change*; a probe of all 29 maps stopped unfinished, a check that did not run |
| 5 | 65a2fe3e..0af24ea2 | `reports/slice-5-report.md` | one case of the new test weakened by its author; `guidelines/testing.md` read in part |
| 6 | 0af24ea2..9e2ff63d | `reports/slice-6-report.md` | the measurements of its *Goal* were run by the orchestrator, since a full one passes the 30 minutes after which an agent stops a run |
| 7 | 9e2ff63d..a40d87bc, taken back by f5e85ffb | `reports/slice-7-report.md` | reverted, see below |

Slice 8 of the plan (a list of test files for the test of slice 7) was not made.

## Item 9 of the task's *To do* and row 4 of *Settlements to record*

Slice 7 made it and was taken back before this review. On the 29 maps every line of stock runs from an empty chest holds a list that no run completes, so it goes to the bound of 100 runs: 40600 runs before and after the slice, counted from the saved records. The day's advisor, who answers the cycle's questions and had brought item 9 into the task, chose to withdraw it, with D-982 and without a task of its own. So item 9 and row 4 are not to be judged as missing; judge that the revert leaves the rest whole (the only difference from 9e2ff63d is the *Verification* field of D-981, kept on purpose).

## Measurements run by the orchestrator (files in `.runs/orch/m/`, run none of them)

All 29 maps, 45 programs, seeds 1-500, `--jobs 8`, one after another on a shared computer: the instrument of f25affc4 1445 s clock and 11488 s processor (`old`); quick without records at 0af24ea2 730 s and 5835 s (`quick`, 51 %); with an empty directory of records 800 s and 6212 s (`saved-first`); with complete records 15 s and 22 s, nothing counted, nothing unsaved (`saved-again`); full 2085 s and 14801 s (`full`), its text the old one's plus the two fingerprint lines. The three quick files are identical and their second table, sentence, line of the rules and best rows stand in the full one.
