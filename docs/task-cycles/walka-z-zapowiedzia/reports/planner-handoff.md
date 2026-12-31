# Handoff: planner

The person who requested this cycle delegated the intermediate choices to the orchestrator. You plan; you write no code and start no later stage. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- Method of the stage, read whole: `.the-way/task-cycle/plan/SKILL.md`
- Frozen task, read whole: `.runs/task-cycles/walka-z-zapowiedzia/task.md`. It links two sources you may read: `.runs/project-refinement/walka/propozycja.md` (where it differs from *To do*, *To do* binds) and `.runs/decisions-list/zadanie_loop2_walka_z_zapowiedzia.md`
- Spec: none. Checks carried by a move of the pin: none
- Write: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` and `plan-size.md` beside it
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/planner-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/planner/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.

## Working copies (word for word from the cycle's rules)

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

- Foundation, decisions (`foundations/decisions.md`; run `python -B .the-way/elements/common/decision_index.py --output .runs/planner/index.md --part simulation --part browser-view --part balance-tools --decision <ID>...` as "Reading the foundation" of `.the-way/elements/common/way_of_working.md` gives): the task's *Decisions in play* — D-27, D-43, D-96, D-140, D-141, D-143, D-144, D-146, D-147, D-150, D-151, D-193, D-206, D-309, D-376, D-379, D-481, D-496, D-498, D-545, D-581, D-582, D-770, D-771, D-772, D-774, D-791, D-830, D-831, D-833, D-834, D-1021 — and those the search of the parts shows to bear.
- Invariants (`foundations/invariants.md`): content-identifiers, program-rule-pick, program-functions-as-rules, icon-file-content, icon-credits, save-version, saved-game-reader, former-identifiers, new-mechanic-entries, rule-state-from-pick, scene-picture-coverage, understanding-order, loop2-container-sprites.
- Part map: `foundations/part_map.md`, the parts `simulation`, `browser-view`, `balance-tools`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`.
- The skills of the product that bear: `.claude/skills/loop2-balance/SKILL.md`, `.claude/skills/loop2-scene-art/SKILL.md`, `.claude/skills/loop2-play/SKILL.md` (the sections you need).

## Given by the requester, binding the plan

- The task was described on main `e78eadf3c`; main now holds functions in programs (PR 308) and repairs (PR 309), so line numbers in the task may not match — search by content. Check the description against the code, as the task's own note asks.
- New decisions take numbers from **D-1240 to D-1259**.
- A parallel session (variables in functions) takes saved-game version **45**. This task raises the version to **46** (main holds 44 now). Say in the plan how the code and the tests of older versions bear a version 46 while 45 is not yet on main, and what changes when 45 arrives on main first. `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts` may be shared with that session: keep the changes there narrow.
- Resources of this computer, for the *Checks* of every slice: before any test or build at least 5 GB of memory must be free; tests in 2 processes; a result is waited for by a loop, not by a fixed sleep; `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue, `python .runs/heavy/heavy.py -- <command>`; a deliberate breaking of code is run only with the test that should detect it; the full gate is not run locally, the CI on the request is enough; one browser at a time, with at least 6 GB free, headless.
- All tests can be started by hand in CI on a branch (`.github/workflows/tests.yml`); the orchestrator orders those runs.
- *To do* 17 asks for the quick measurement of the maps with fights before the merge, and for the numbers of point 2 to be corrected by it. Long measurements are ordered by the orchestrator (on GitHub, `.github/workflows/measure-progression.yml`); plan which slice needs which measurement and name it.
