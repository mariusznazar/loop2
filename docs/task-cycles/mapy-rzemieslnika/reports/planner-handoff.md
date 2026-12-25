# Handoff: plan the slices

The person who asked for this cycle delegated intermediate choices to the orchestrator. Your stage is planning, by the method `.the-way/task-cycle/plan/SKILL.md`. No code, no product change.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`, base `c33cc25a`. Dependencies are installed (`npm ci` done).
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md` — read it whole.
- Reconciliation of the task with main: `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md` — read it whole. Its list B holds: follow main.
- Spec: none; the orchestrator found no open design choice. No checks were carried from a move of the pin.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Orchestrator model: Sonnet 5.6. So `cheaper` is Haiku, `same` is Sonnet, `strongest` is Opus 5.6.
- Write `plan.md` and `plan-size.md` in `.runs/task-cycles/mapy-rzemieslnika/`, your report to `.runs/task-cycles/mapy-rzemieslnika/reports/planner-report.md` (the orchestrator's scripts read it; if the harness refuses the write, return it whole as your answer).
- Your directory for working copies: `.runs/planner/`.

## Order the task asks for

Base maps and their counters are made and tuned first, rungs at the end (points 2 and 'Gdy strojenie się przeciąga' of the task); the plan must let the cycle drop the rungs without rework. The instrument must measure with the craftsman before any map is tuned.

## Foundation and guidelines to read

Select the ranges each slice needs. The decisions the task and the reconciliation name: D-24, D-64, D-120, D-131, D-133, D-136, D-179, D-187, D-188, D-302, D-314, D-325, D-327, D-329, D-376, D-427, D-428, D-438, D-439, D-448, D-449, D-455, D-464, D-465, D-466, D-468, D-469, D-474, D-477, D-484, D-485, D-488, D-489, D-490, D-581, D-621, D-622, D-774, D-794, D-980, D-981; invariants `trip-transfer` and `trip-plan-progress` and those of the parts the slices touch. Read them by 'Reading the foundation' in `.the-way/elements/common/way_of_working.md`. Guidelines: `guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-browser-module.md`, `coding-balance-instrument.md`, `styleguide-browser-view.md`, `testing.md`; for measurements `.claude/skills/loop2-balance/SKILL.md`, for scenes `.claude/skills/loop2-scene-art/SKILL.md`, for the browser `.claude/skills/loop2-play/SKILL.md`.

## Choices settled by the day's advisor

The day's advisor settled these in independent mode; the author of the project has not confirmed them yet, and the request's description will say so.

1. Before the merge one quick `progression` measurement of every map passes, on exactly the data that goes in; the task's limits of six and of three measurements count quick measurements of every map. The advisor makes the full one after the merge. The measurement of the state before the change is `progression-c33cc25a.txt` (see the limits below); while it does not exist, plan on `progression-0af24ea2.txt` in the same folder.
2. The eight new maps get their own scene layouts in existing kinds of place (polana: forest, rumowisko: slope, przełęcz: ridge, wilczy trop: pack ground), made only from pictures the game already has: no new drawing. A rung's layout is made only once the rung passes the measurement. The request's description shows screenshots of all new maps.
3. Each reference program names the archetype it is written for and counts only for that archetype. The results of the mage's maps stay exactly the same, to the digit; the request shows this by a comparison. Where one moves, the fault is sought in the instrument, and no number is tuned for it. A test holds that the mage does not solve an order, since the measurement no longer shows it.

The reconciliation report's list B is accepted whole: follow main.

No band of decision numbers was given: a new decision takes the first free number on main (982 on the base).

## Limits of this computer (from the person who asked for the cycle)

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Balance measurements of every map go the same way.
- The full gate (`npm test`) is not run on this computer; CI on the pull request is the gate.
- One browser at a time, headless, only with at least 6 GB free.
- A full measurement (`--full`) of main c33cc25a is being made by another process; its result will be `.runs/pomiary/full/progression-c33cc25a.txt`. Never repeat it and do not run `--full`. Day to day use the quick measurement.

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

Do not read `cycle.md` or other files of the record directory beyond those named here.

Your report ends with **Unread material** and **Searches not found or unclear** (`none` where nothing), and a line on working copies. Return: status, number of slices with one line each and their classes, choices, and the report path.
