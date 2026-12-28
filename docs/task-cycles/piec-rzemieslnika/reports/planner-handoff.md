# Handoff: planner

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base 3bbc8265
- Method: `.the-way/task-cycle/plan/SKILL.md` (read it whole)
- Stage and boundary: the plan of slices of this task; no code, no commit
- Frozen task (read whole): `docs/task-cycles/piec-rzemieslnika/task.md`
- Write the plan to `docs/task-cycles/piec-rzemieslnika/plan.md`, the size report to `docs/task-cycles/piec-rzemieslnika/plan-size.md`
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/planner-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/planner/`
- `cycle.md` and the other files of the record directory are not yours to read.

## Answers of step 4

- Trust boundary: yes - the saved game state (`src/browser/sim/saved-game.ts`, `carried-*.ts`: the furnace's state survives a save and a load, older saves keep working) and new picture files under `assets/icons/**`, `assets/sprites/**`.
- Irreversible operation: no.
- Open design choice: none judged; no spec. Route: planned slices.

## Foundation and guidelines

- Decisions: those of the task's *Decisions in play*, and those of the parts simulation, browser-view and balance-tools that your plan reaches, by "Reading the foundation" (`decision_index.py`; the log is large, use `--sections`).
- Guidelines: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, and of `guidelines/coding-<kind>.md` those of content-data, simulation-module, saved-game, browser-module, balance-instrument (and node-script or python-script only if a slice writes one).
- The product's skills `.claude/skills/loop2-balance/SKILL.md` (the short check of a new or changed map), `.claude/skills/loop2-scene-art/SKILL.md` (pictures and movements), `.claude/skills/loop2-play/SKILL.md` (walk in the browser) are read as files.

## What the human added when starting the cycle (binding)

- Point 1 of *To do* comes first: the ore trial. The orchestrator ran it with a throwaway script (a temporary dump of the state before slopeGully2 in `balance/progression.mjs`, reverted; scripts in `.runs/trial/`): on seeds 1-500, with every ore run of the gully starting from the supplies its own measurement took for it, the mage gets 2 ore in 1 run, 6 in 1 run (30 runs with the 29 supply runs before it, bound 100), 12 in 6 runs; from an empty chest 0 in 100 runs. It passed. The first slice therefore makes the instrument change of point 9's first part and repeats the trial through the instrument itself; if it then gives no 6 ore within 100 runs, its executor stops and returns.
- The chosen drawings lie in the main checkout, `.runs/project-refinement/piec/` (piec B, sword in hand A, sword icon A, the furnace icon; `draw.py`, `items.py`, `ic/`). Read them there; never delete or change them.
- The sword is held in the hand by the hilt, in every movement with its own grip and angle, and does not look hung in front of the figure.
- The request shows both characters with the sword standing, walking and striking, and the furnace cold and burning, on computer and phone. Plan the slice that draws them so that those screenshots can be taken.
- A parallel cycle, task/nieobecnosc-razem, is under way; whoever merges second takes main, runs the tests and gives its decisions free numbers. Nothing for the plan beyond that.
- The machine's memory is short: before any tests or build check that at least 5 GB is free; tests in 6 processes where at least 10 GB is free, else in 2; `tests/quality`, `npm ci` and larger batches of tests always in the background through `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes); wait for a result by a loop, not a fixed sleep; never run the full gate locally (CI runs it on the request); one browser at a time, headless, with at least 6 GB free. Name focused checks in the slices accordingly.

## Working copies (copied word for word)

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
