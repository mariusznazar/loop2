# Handoff — review of correction 1 and its return step, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, HEAD `dfb87246`.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), the review of a correction made for the human's remarks: read `fix.md` as it names. Range `3f71cb2e..dfb87246` (the correction `3f71cb2e..bc40ed56` and its return step `bc40ed56..dfb87246`). Read-only: you change nothing tracked.
- The remarks, word for word, which bind in place of a findings file: `reports/correction-1-remarks.md` of the record (`.runs/task-cycles/mapy-maga/reports/correction-1-remarks.md`).
- Reports, claims to verify: `reports/correction-1-report.md` (with `correction-1-compose.mjs`, `correction-1-order-probe.mjs` and its output beside it), `reports/correction-1-return-report.md`.
- The findings the remarks name, in their reports: `executor-7-report.md` (the greyed cell), `executor-17-report.md` (the link), `fix-whole-review-report.md` (N-1), `return-review-report.md` (M-1).
- The task: `.runs/task-cycles/mapy-maga/task.md` where the remarks touch it. Foundation entries, each whole: D-40, D-287, D-289, D-396, D-468, D-477. Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`.
- Judge remark 5 yourself: whether D-396's exemption for a link inside a running sentence covers the card's link, since the remarks ask to leave it only where it does.

## Answers of the two questions at start

- Trust boundary: yes in the task; this range should touch no boundary file.
- Irreversible operation: no.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/review-correction/`.
- Report: `.runs/task-cycles/mapy-maga/reports/correction-1-review-report.md`, first line `PASS dfb87246` or `FAIL dfb87246`, with **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies; it is the input of the cycle's scripts. Return the first line and the path. Finish or stop any background work of your own before you return.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate; a focused test runs with `npm test -- <one file>`. The full gate runs in CI after the day's advisor's signal. Run no long measurement of the balance instrument.
