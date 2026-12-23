# Handoff — reviewer of the whole change (`review-change`)

Method: `.the-way/task-cycle/review/SKILL.md`, read whole, and `.the-way/task-cycle/review/whole_change.md`.

Paths below are relative to the worktree `the task's worktree`, the reviewed worktree. `R` is `.runs/task-cycles/strona-przegladu-rysunkow`.

## Range

`69af2bcb..2f25e091`. The branch started at `80866e7c`; `origin/main` (`69af2bcb`) was merged into it in `6f3f5dca` (one conflict, `foundations/part_map.md`, both sentences kept — judge that resolution too). This range therefore holds the change alone. Commits: `git log --first-parent 80866e7c..2f25e091`.

## Read

- The frozen task, whole: `R/task.md`.
- The spec: `R/spec.md`. The plan: `R/plan.md`.

## Slices

Review of their own (each passed; slices 1 and 7 after one fix): 1, 7, 9, 10, 12. All others have none and this review judges them, the executor's own-work check included. Slice 4 has no commit (a comparison of pixels).

| Slice | Range | Executor's report |
|---|---|---|
| 1 | `419f5f7a..3c3c9b55` | — |
| 2 | `3c3c9b55..15e2c765` | `R/reports/executor-2-report.md` |
| 3 | `15e2c765..a8600d7f` (commits `2b5a5316`, `a8600d7f`) | `R/reports/executor-3-report.md` |
| 4 | none | `R/reports/executor-4-report.md` |
| 5 | `a8600d7f..9bee0021` | `R/reports/executor-5-report.md` |
| 6 | `9bee0021..26aa455e` | `R/reports/executor-6-report.md` |
| 7 | `26aa455e..fe5dce56` | — |
| 8 | `fe5dce56..706b2019` | `R/reports/executor-8-report.md` |
| 9 | `706b2019..042656b2` | — |
| 10 | `042656b2..c61989b7` | — |
| 11 | `c61989b7..aa46bc12` | `R/reports/executor-11-report.md` |
| 12 | `aa46bc12..084de9ab` | — |
| 13 | `084de9ab..ed85ae6e` | `R/reports/executor-13-report.md` (took a walk) |
| 14 | `ed85ae6e..624ad982` | `R/reports/executor-14-report.md` (took a walk) |
| 15 | `624ad982..327ffc94` | `R/reports/executor-15-report.md` |
| 16 | `6f3f5dca..c94d951c` | `R/reports/executor-16-report.md` |
| 17 | `c94d951c..dc90cf1a` | `R/reports/executor-17-report.md` |
| 18 | `dc90cf1a..2f25e091` | `R/reports/executor-18-report.md` |

The first commit of the range, `419f5f7a`, holds the plan's *Foundation entries*.

## Mismatches the mechanical check passed on

- Slice 8 reports helpers like those of `src/browser/view/scene-host.ts` as similar code it did not merge.
- Slice 13 got added work, `305ce37a` (the test `browser-view-token-values` failed on colour words in string literals), and changed `app.ts` and `view/scene-pictures.ts` outside its *Change* (`ed85ae6e`, one function for loading a picture).
- Slice 14 changed `drawings.tsx` outside its *Change* (`624ad982`).
- Executors 5 and 6 and 14 and 16 and 18 raise questions or concerns in their reports; judge those that bear on the change.

## Minor and out-of-scope findings of the slice reviews

Grade each as a finding of this review: all Minor and out-of-scope findings of `R/reports/review-1-report.md`, `review-7-report.md`, `review-9-report.md`, `review-10-report.md`, `review-12-report.md`.

## Running things

- Do not run the full `npm test`: CI runs it on the request. Node tests run with `--test-concurrency=3`, one run at a time.
- Before a full set of tests or a browser check that at least 6 GB of memory is free; under that, wait in the background and check every minute. A background command killed for lack of memory is no failed test. One browser at a time, closed right after.
- Stop a process only by its number (`taskkill //F //PID <pid>`), never by a filter, a window title or a name: other sessions run on this computer.
- The reviewed worktree you change in nothing, save your report and your working directory `.runs/review-whole/` (ignored), where worktrees for the runs of the structure go.
- Never rebase, amend or reset a commit: other branches stand on this one.

Report: `R/reports/review-whole-report.md`; where writing it is refused, return the report whole as your answer.
