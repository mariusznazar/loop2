# Handoff — review of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator. You return your questions to the orchestrator, never to the human, and you start no next stage. You made none of this change.

## Where you work

- Worktree (work from its root): `.runs/worktrees/trzy-bledy-ekranow`
- Branch `task/trzy-bledy-ekranow`. Review the range `37f98ad44768d506e23858f84045321c228575a8..93310ec241a7e67643f827c64819254fa07fedf7`. The review is read-only: change no tracked file, commit nothing, push nothing.

## Your stage

- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it; for the review of the whole change that includes `whole_change.md` beside it.
- What is reviewed: **the whole change**. You select your own foundation and guidelines.
- Frozen task, read it whole: `.runs/task-cycles/trzy-bledy-ekranow/task.md`. No spec and no plan exist.
- Author's report: `.runs/task-cycles/trzy-bledy-ekranow/reports/author-report.md` (the probe scripts it names lie beside it).
- Report path: `.runs/task-cycles/trzy-bledy-ekranow/reports/review-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is part of the work, not a note to return as text.
- Your directory for working copies: `.runs/review-whole/`.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, save those this handoff names.

## Answers settled at the start of the cycle

- Trust boundary: treated as yes, as a possibility (item 5 of *To do* could have led into `src/server/**`). The author reports that no boundary file changed. Verify that from the diff, and check crafted input at any boundary the change touches or newly feeds.
- Irreversible operation: no.

## What the orchestrator adds

- Do **not** run the full gate, `npm test` with no argument: the human asked to be told before any full run on this computer, and the CI run on the request is the final gate. Focused tests and checks are yours to run.
- The task's sentences on when the bar stands (*To do* item 1, row 1 of *Settlements to record*, the answer of the first question) and the author's choice 1 about them are yours to judge; grade and scope are yours.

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

The report's first line (`PASS <sha>`, `FAIL <sha>` or `questions`), a one-line check result naming what failed or did not run, and the report's path. Findings, reaches, unread material and **Searches not found or unclear** stand in the report, as your method gives.
