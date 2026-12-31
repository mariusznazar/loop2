# Handoff: planner-2 (the plan of the remaining work, written again)

The person who requested this cycle delegated the intermediate choices to the orchestrator. You plan; you write no code and start no later stage. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`, head `e5d71eb93`
- Method of the stage, read whole: `.the-way/task-cycle/plan/SKILL.md`
- Frozen task, read whole: `.runs/task-cycles/walka-z-zapowiedzia/task.md`. It holds two descriptions; its head says which binds
- Earlier plan: `.runs/task-cycles/walka-z-zapowiedzia/plan-first.md`. Its Slices 1–8, 15 and 32 are made and committed (reports `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-<n>-report.md`, the foundation step `foundation-report.md`; read what you need of them)
- Spec: none. Checks carried by a move of the pin: none
- Write: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (replace it) and `plan-size.md` beside it
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/planner-2-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/planner-2/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.

## What the new plan holds

The rules of the reactions came after ten slices were made (task, section „Dla sesji loop2-walka-z-zapowiedzia”). Write the plan of all the work that remains, on top of the head:

- the made slices stay listed, each as one short heading and line saying it is made, with its commit, so that numbers and *Depends on* keep their meaning; keep the numbers of the earlier plan for the slices that stay or change, and number new ones from 34; the order in the file is the order of execution;
- the rework of the made slices that the task names (the engine of a turn, the reference programs, the signs, the foundation entries) as slices of their own;
- the *Foundation entries* table for what the reactions settle and change (the rows of the first *Settlements to record* and the *Decisions in play*), written by the first of the new slices;
- the rounds of two turns come before the slices that stand on them (chronicle, scene, saved game).

## What to read

- Foundation, decisions (`foundations/decisions.md`; run `python -B .the-way/elements/common/decision_index.py --output .runs/planner-2/index.md --part simulation --part browser-view --part balance-tools --decision <ID>...` as "Reading the foundation" of `.the-way/elements/common/way_of_working.md` gives): the *Decisions in play* of both descriptions, D-1240 to D-1245, and those the search of the parts shows to bear.
- Invariants (`foundations/invariants.md`): content-identifiers, program-rule-pick, program-functions-as-rules, icon-file-content, icon-credits, save-version, saved-game-reader, former-identifiers, new-mechanic-entries, rule-state-from-pick, scene-picture-coverage, understanding-order, loop2-container-sprites, and those the random draw of a dodge bears on.
- Part map: `foundations/part_map.md`, the parts `simulation`, `browser-view`, `balance-tools`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`.
- The skills of the product that bear: `.claude/skills/loop2-balance/SKILL.md`, `.claude/skills/loop2-scene-art/SKILL.md`, `.claude/skills/loop2-play/SKILL.md` (the sections you need).
- Sources of the reactions you may read where the task is silent (the task binds): `.runs/decisions-list/zadanie_loop2_reakcje_zwierzat_w_walce.md`, `.runs/project-refinement/reakcje/`.
- The measurements of the branch before the reactions and of main: `.runs/task-cycles/walka-z-zapowiedzia/measurements/`.

## Given by the requester, binding the plan

- New decisions of the reactions take numbers from **D-1260 to D-1279**.
- The saved game takes version **47**. Parallel sessions take 45 (variables in functions) and 46 (a bigger backpack), neither on main yet (main holds 44). Before the slices on the saved game, main is merged in once those are there; place those slices late, and say in the plan how the code and tests bear version 47 where 45 or 46 is not on main yet.
- Other sessions work beside: variables in functions, a bigger backpack, a new map „Las — młodnik”. Keep changes in shared files narrow, and say which slices need main merged first.
- The maps are tuned once, at the end, by a measurement on GitHub (`.github/workflows/measure-progression.yml`), ordered by the orchestrator; plan which slice needs it. The maps the task changes pass the short check of `AGENTS.md` before the merge.
- Resources of this computer, for the *Checks* of every slice: before any test or build at least 5 GB of memory must be free; tests in 2 processes; a result is waited for by a loop, not by a fixed sleep; `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue, `python .runs/heavy/heavy.py -- <command>`; a deliberate breaking of code is run only with the test that should detect it; the full gate is not run locally, the CI on the request is enough; one browser at a time, with at least 6 GB free, headless.
- All tests can be started by hand in CI on a branch (`.github/workflows/tests.yml`); the orchestrator orders those runs.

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

