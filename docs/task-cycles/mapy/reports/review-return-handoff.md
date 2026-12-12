# Handoff — review of the return step (`review-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval. You did not make this change.

## What you review

- Method, read whole: `.the-way/task-cycle/review/SKILL.md`; then the files it names when the step that names them comes.
- Worktree: `the worktree of the task`, branch `task/mapy`. Range: base `d91c1b1e`, head `48f7fffe` (`git diff d91c1b1e..48f7fffe`; confirm `git rev-parse HEAD`). Read-only: you change nothing and commit nothing.
- The range is the return step's: judge it against the task (`.runs/task-cycles/mapy/task.md`, *Decisions in play* and *Settlements to record*) and the foundation entries it writes or corrects, as `.the-way/task-cycle/skill/return_step.md` gives what the step does. The author's report: `.runs/task-cycles/mapy/reports/return-step-report.md`.
- The human decided one finding before this step: D-504 holds the card in the window only once the page has scrolled it to the top of the window (way a, 2026-12-12).
- Trust boundary: yes for the cycle (`assets/sprites/**`, `assets/icons/**`, `screen-address.ts`, `judging-cache.ts`); say whether this range touches one. Irreversible operation: no.
- Your directory for working copies: `.runs/review-return/`. Report: `.runs/task-cycles/mapy/reports/review-return-report.md` (first line `PASS <sha>` or `FAIL <sha>`; with **Unread material** and **Searches not found or unclear**; name it exactly so). The full gate stays held back.
- `cycle.md` and the other handoffs are not yours to read.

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
