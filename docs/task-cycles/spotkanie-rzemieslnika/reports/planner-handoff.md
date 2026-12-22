# Handoff: planner (plan-task)

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human. Write the report in English or Polish as your method gives.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, base 6dfcbd7e, pin .the-way 52807c1d
- Method: `.the-way/task-cycle/plan/SKILL.md`. Read it whole; read a file it names only when that step comes.
- Frozen task (read whole): `.runs/task-cycles/spotkanie-rzemieslnika/task.md`
- Reviewed spec, PASS (read whole): `.runs/task-cycles/spotkanie-rzemieslnika/spec.md`
- The spec review's "Notes for the planner": `.runs/task-cycles/spotkanie-rzemieslnika/reports/spec-reviewer-report.md` (read that section)
- Plan to write: `.runs/task-cycles/spotkanie-rzemieslnika/plan.md`, size report `plan-size.md` beside it
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.
- Your directory for working copies: `.runs/planner/`
- Change no tracked file.

## Limits set by the human for this cycle

No slice's Checks run the full gate (`npm test`) or a full `progression` measurement. Where the change moves simulation code in a way that needs the identical full progression (task, Context), say in the plan which slice does it and where the two measurements stand: the orchestrator runs them itself, after a start signal from the human's advisor. Prefer a division that needs no such move, if the file-size thresholds allow it.

## Guidelines, each whole

`guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`, `guidelines/styleguide-browser-view.md`. The task itself creates `coding-node-script.md` and `coding-python-script.md` (task point 10).

## Foundation

The entries the task names under "Decisions in play" and "Settlements to record" and the projected entries of the definition, the entries the spec names, the part map (`foundations/part_map.md`) and the invariants the task names. Read each entry you need whole, by identifier, from `foundations/`. The definition lies at `the definition of the project in the author's private notes`, section "Projected foundation changes".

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
