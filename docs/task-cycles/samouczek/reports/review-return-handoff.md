# Handoff: reviewer of the return step, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the review of the return step's commits, by an agent that did not make them. You are read-only: change no file of the branch.

- Worktree: `the task's worktree` — work from its root. Range: `d98dd7dac197e24fe18c35cf530d5b79de317deb..b6fd0e7de7e44438fe1ef927ed3f097232bb0318` (the head now).
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole; yours is the review of the return step's commits. `.the-way/task-cycle/skill/return_step.md` says what the step does. Read a further file only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` (sha256 2b75d118c2db6a9c): its *To do*, *Questions to settle*, *Decisions in play* and *Settlements to record*.
- The author's reports: `.runs/task-cycles/samouczek/reports/return-report.md` and `return-report-2.md`.
- Trust boundary: the task's change touches one (the load of a saved game), but this range changes no file of it. Operation that cannot be undone: none.
- Report: `.runs/task-cycles/samouczek/reports/review-return-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/review-return/`.
- `cycle.md` and the other files of the record directory except those this handoff names are not yours to read.
- Run focused test files and the checks your method asks. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle.

## What to read

Foundation entries the step writes or corrects, each whole, by identifier (`foundations/decisions.md`): D-482, D-207, D-44; beside them D-04, D-288, D-395, D-407. Guidelines: `guidelines/styleguide-browser-view.md`, the rule „Hints of the tutorial” and the rule of the window of a rule; `guidelines/testing.md`, whole where your method asks it for the changed test.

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
