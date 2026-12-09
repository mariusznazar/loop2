# Handoff — review of the return step

The person who requested this cycle delegated intermediate choices to the orchestrator. You return your questions to the orchestrator, never to the human. You made none of this change.

## Where you work

- Worktree (work from its root): `.runs/worktrees/trzy-bledy-ekranow`, branch `task/trzy-bledy-ekranow`. Read-only: change no tracked file, commit nothing.
- Range: `0ce8230e229cef729cb94ed50d9ab32ac2691317..83898ff890016bb1ddf77fbfc508d8f2e72bf5d8` — the commits of the return step.

## Your stage

- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it.
- What is reviewed: **the return step's commits**, against the task and the foundation entry they correct.
- Task: `.runs/task-cycles/trzy-bledy-ekranow/task.md`, whole.
- Foundation entries, each whole: D-327 (the one the range corrects), D-88.
- Guideline files, each whole: `guidelines/coding.md`, `guidelines/testing.md`.
- Author's report of the step: `.runs/task-cycles/trzy-bledy-ekranow/reports/author-return-report.md`.
- Report path: `.runs/task-cycles/trzy-bledy-ekranow/reports/review-return-report.md`. The report file is the input of the cycle's scripts, so writing it is part of the work.
- Your directory for working copies: `.runs/review-return/`.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, save those named here.
- Trust boundary: treated as yes, as a possibility, at the start of the cycle; verify from the diff whether the range touches one. Irreversible operation: no.
- Do **not** run the full gate `npm test` with no argument; focused checks are yours to run.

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

## What you return

The report's first line (`PASS <sha>`, `FAIL <sha>` or `questions`), a one-line check result naming what failed or did not run, and the report's path. Findings, reaches, **Unread material** and **Searches not found or unclear** stand in the report.
