# Handoff — reviewer of the whole change

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/review/SKILL.md`; you made none of this change.
- **Stage and boundary:** review the range `51590dde..2ee217c2`, the whole change; read-only, no commit; write nothing in the main checkout.
- **Sources:** the frozen task `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, the spec `spec.md`, the plan `plan.md` beside it (the slices' sections and the *Foundation entries* table). Read the full diff of the range.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders; irreversible operation no.
- **Decision numbers** D-960 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/review-whole/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/review-whole-report.md`. The cycle's scripts read it (`task-cycle/remarks_check.py`): write it as a file.
- You select your own foundation entries and guidelines. Judge every slice that had no review of its own, and name for each blocking finding the slice it comes from, or that it comes from none.

## Slices and their ranges

| Slice | Range | Review of its own |
|---|---|---|
| Foundation entries | 51590dde..71b825e3 | none |
| 1 | 71b825e3..548a01d3 | none |
| 2 | 548a01d3..87483875 | own review: reports/review-slice-2-report.md |
| 3 | 60d9f476..53e63d9e | own review: reports/review-slice-3-report.md |
| 4 | 53e63d9e..8576dadd | none |
| 5 | 8576dadd..cab538e1 | own review: reports/review-slice-5-report.md |
| 6 | cab538e1..5bbf2165 | none |
| 7 | 5bbf2165..a15d4fec | own review: reports/review-slice-7-report.md |
| 8 | a15d4fec..2d1ef4c1 | own review: reports/review-slice-8-report.md |
| 9 | 2d1ef4c1..d8b0c70b | none |
| 10 | d8b0c70b..4b16b24b | none |
| 11 | 4b16b24b..cc20add4 | none |
| 12 | cc20add4..69eb6669 | none |
| 13 | 69eb6669..c738f696 | own review: reports/review-slice-13-report.md |
| 14 | 0d5a8adf..dc954132 | none |
| 15 | 333fe571..fac8d427 | none |
| 16 | fac8d427..458c0c3f | none |
| 17 | 458c0c3f..811d82d9 | own review: reports/review-slice-17-report.md |
| 18 | 39a9d0da..99ba2ef6 | none |
| 19 | 99ba2ef6..5bd16598 | none |
| 20 | 5bd16598..474d8f23 | none |
| 21 | 474d8f23..78db2333 | own review: reports/review-slice-21-report.md |
| 22 | 78db2333..6aa0e9ec | own review: reports/review-slice-22-report.md |
| 23 | 6aa0e9ec..39e0220d | own review: reports/review-slice-23-report.md |
| 24 | 4e64ef27..2035597f | none |
| 25 | 2035597f..0f64bb90 | none |
| 26 | 0f64bb90..e373072b | none |
| 27 | e373072b..97fc638e | none |
| 28 | 97fc638e..0f0fc37b | none |
| 29 | 655f6a6f..a63afdf9 | none |
| 30 | a63afdf9..9c53aad3 | none |
| 31 | 9c53aad3..d35ac6d6 | none |
| 32 | d35ac6d6..f4ff67e1 | none |
| 34 | f4ff67e1..6001d588 | none |
| 33 | 6001d588..2ee217c2 | none |

Slice 34 was added after the plan and ran before slice 33. Small commits between the ranges (comments the orchestrator sent an executor back for, the fix of slice 17's findings, the correction of D-955 `655f6a6f`, two fixes of test quotations) belong to the change.

## Reports to read, in `.runs/task-cycles/wydobycie-rzemieslnika/reports/`

- The foundation step: foundation-report.md · foundation-d955-report.md
- Slices with no review of their own (their mismatches and walks included): executor-1-report.md · executor-4-report.md · executor-6-report.md · executor-9-report.md · executor-10-report.md · executor-11-report.md · executor-12-report.md · executor-14-report.md · executor-15-report.md · executor-16-report.md · executor-18-report.md · executor-19-report.md · executor-20-report.md · executor-24-report.md · executor-25-report.md · executor-26-report.md · executor-27-report.md · executor-28-report.md · executor-29-report.md · executor-30-report.md · executor-31-report.md · executor-32-report.md · executor-34-report.md · executor-33-report.md · executor-30b-report.md · executor-32b-report.md
- The walk of the whole change: executor-20-report.md; other walks stand in the reports of the slices that made them.
- The Minor and out-of-scope findings of the slice reviews stand in their reports named in the table (and review-slice-17-fix-report.md). Some were fixed by a later slice; say which of them remain, in your list of Minor findings, if you judge them within the task.

## Facts the orchestrator holds, for you to weigh

- The rung „Zbocze — żleb II” is measured by a program without a whetstone, against To do 8 of the task: the day's advisor, answering for the human, chose it, not yet confirmed by the human (reports/executor-29-report.md). The request will say so.
- The whetstone's uses moved from 4 to 6 in the tuning, which the task allows.
- `AGENTS.md` does not list D-954 among the decisions whose change needs a measurement; an agent does not edit that file without the human's word, and the request will put it before the human. Do not ask for that edit.
- Sentences of *Verification* in `foundations/decisions.md` that the change made stale go to the return step that follows this review.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; with at least 10 GB free a run of many test files goes in 6 processes (`heavy.py --free 10`), one such run at a time, else at most 2; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, within the same test limit.
- One browser at a time, headless, only with at least 6 GB of memory free.
