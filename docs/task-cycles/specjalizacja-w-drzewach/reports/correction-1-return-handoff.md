# Handoff: the return step of correction 1

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`, branch `task/specjalizacja-w-drzewach`, head `b9bc2d964eba5f7581e54edffaacaa31e1a83e36`; the correction is `a25a672d04e6e0002fc660f0b896fc52536ea2b4..b9bc2d96`, one commit.
- Your directory for working copies: `.runs/return-correction/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/correction-1-return-report.md`. The cycle's scripts read it, so write it yourself; if the write is refused, return the whole report as your answer.

## Your stage

The return step, for the correction alone. Method: `.the-way/task-cycle/skill/return_step.md`, read whole, and with it `.the-way/task-cycle/skill/foundation_step.md`, read whole; `.the-way/task-cycle/change/SKILL.md` as they send you to it; the `SKILL.md` of an element when you write an entry of it. The correction wrote foundation entries itself: compare them, and every entry the code it changed touches, with the code, and search by the names and words it adds.

## Inputs

- Frozen task: `.runs/task-cycles/specjalizacja-w-drzewach/task.md`; the human's remarks: `.runs/task-cycles/specjalizacja-w-drzewach/reports/correction-1-remarks.md`; the correction's report, a set of claims: `.runs/task-cycles/specjalizacja-w-drzewach/reports/correction-1-report.md`.
- `cycle.md` and the other files of the record directory are not yours to read, beyond those this handoff names.
- Foundation entries the correction writes, each whole: D-144, D-147, D-199, D-206, D-287, D-374, D-379, D-416, D-438, D-440, D-441, D-481, D-494.

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test` with no file); focused checks only, `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py` among them.
- Every path you edit lies under the worktree; before you return, `git -C the repository's main checkout status --short` prints nothing of yours.
- Commit by path where you change something. Your report names the place each settlement went (each `none` where nothing), holds each check with its command and exit code, **Unread material** and **Searches not found or unclear** (each `none` where nothing). Return your status, your commits, a one-line check result and the report's path.

## Working copies (word for word from the cycle)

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
