# Handoff — foundation entries, rows 1-3 of the plan

The user delegated intermediate choices to the orchestrator; return questions to it, never to a human.

- Worktree: the worktree of the task (branch task/balans-projektu-6, base 3b3b8d345). Work from its root.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`. Your stage is the foundation step, not one of its variants: read whole `.the-way/task-cycle/skill/foundation_step.md`, and the `SKILL.md` of the element, `.the-way/elements/decisions/skill/SKILL.md`, when you write.
- Frozen task: `.runs/task-cycles/balans-projektu-6/task.md` (read *To do*, *Questions to settle*, *Decisions in play*, *Settlements to record*). Plan: `.runs/task-cycles/balans-projektu-6/plan.md`, section *Foundation entries*.
- Write only rows 1, 2 and 3 of the plan's table: D-980, D-1030 and D-449 changed. Rows 4-6 belong to later slices. No code.
- Foundation: D-980, D-981, D-1030, D-449, D-448, D-438 in `foundations/decisions.md`. No new decision is expected; one that proves needed takes a number from D-1630.
- Commit your change by path.
- Report path: `.runs/task-cycles/balans-projektu-6/reports/foundation-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Give each entry its row as `Foundation entries, row <n>`.
- Working copies: directory `.runs/foundation/`.
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- Rules for running things: at least 5 GB of memory free before a test; wait for a result with a loop, not a fixed sleep; no test suite beyond the checks of the foundation (`python -B .the-way/elements/common/foundation_check.py`); no `progression`.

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
