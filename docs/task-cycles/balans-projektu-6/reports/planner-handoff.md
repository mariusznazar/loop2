# Handoff — planner

The user delegated intermediate choices to the orchestrator; return questions to it, never to a human.

- Worktree: the worktree of the task (branch task/balans-projektu-6, base 3b3b8d345). Work from its root.
- Method: read whole `.the-way/task-cycle/plan/SKILL.md`. Stage: planning. You write no code, test or foundation entry.
- Frozen task, read whole: `.runs/task-cycles/balans-projektu-6/task.md`. No spec.
- Plan path: `.runs/task-cycles/balans-projektu-6/plan.md`; size report `plan-size.md` beside it.
- Report path: `.runs/task-cycles/balans-projektu-6/reports/planner-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Working copies: directory `.runs/planner/`.
- `cycle.md` and the other files of the record directory not named here are not yours to read.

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

## What to read

- Foundation (search by identifier, read each entry whole): decisions D-64, D-429, D-438, D-448, D-449, D-488, D-980, D-981, D-982, D-1003, D-1023, D-1030 in `foundations/decisions.md`; in `foundations/part_map.md` the parts balance-tools, simulation (map data only) and agent-workflow.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`.
- Skill `.claude/skills/loop2-balance/SKILL.md` (its copy is under `.agents/skills/`).

## Settled at the start of the cycle (from the human's arguments)

- New decisions are numbered from D-1630.
- The save version is not raised; number 57 belongs to the parallel task on branch task/rekordy-i-wprawa, which will probably merge first. main is merged into the task branch before the request opens.
- Model: the strongest class is opus.
- `progression` measurements run only on GitHub (`.github/workflows/measure-progression.yml`), independent groups side by side. A slice's executor waits for a measurement only where it picks numbers by the result; others are ordered by the orchestrator (`.the-way/task-cycle/skill/ordered_runs.md`), which pushes a run branch `task/balans-projektu-6-run-<n>` and never the task branch itself. Say in the plan which measurements each slice waits for and which the orchestrator orders, and where each measurement of points 3, 8 and 9 of the task falls in the order; the order of the task (instrument, quick measurement, corrections, separate checks, full measurement) is binding.
- Point 8 needs temporary branches with trial programs that never enter `main`.
- Questions of the task that go "to the day's advisor" (points 6 and 8) come back to the orchestrator, which sends them; say in the plan where such a stop can arise, so other work does not wait for the answer.

## Rules for running things (also to be copied into each slice's needs)

Before any test or build, at least 5 GB of memory must be free; tests in 2 processes; wait for a result with a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger test batches run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Breaking code as a probe is run only with the test meant to catch it. Never run the whole test set or the whole directories `tests/sim` or `tests/view` locally. A browser, if at all, one at a time, headless, with at least 6 GB free.
