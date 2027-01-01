# Handoff — the one author of `zapis-podrozy`

The person who requested this cycle has delegated the intermediate choices to the cycle; you act on that delegation. Never label a choice as that person's approval.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapis-podrozy`, base `cf8c8a40588a9005c7d638a3730ad39ce14ec28f` (main with the journey run, PR 331, merged).
- Stage and method: **the whole change as the one author**, by `.the-way/task-cycle/change/SKILL.md`. You do the foundation step with your code, by `.the-way/task-cycle/skill/foundation_step.md` (read it whole). You return before review.
- Frozen task, read it whole: `.runs/task-cycles/zapis-podrozy/task.md`. It is a member of the plan `plan_projektu_7_loop2.md`. Its sources, read-only, outside the repository: `the project's definition, a private note of the author` (points 7, 33 and 35 of "In scope" and the size account in "Inputs and constraints") and `plan_projektu_7_loop2.md` beside it. Write nothing there.
- Spec and plan: none.
- Questions at start: trust boundary **yes** (the saved game is a file from outside: `saved-game.ts` and the `carried-*.ts` readers; reviews check crafted input there); irreversible operation no.
- Report path: `.runs/task-cycles/zapis-podrozy/reports/author-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. Your directory for working copies: `.runs/author/`.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, save the frozen task.

## What the orchestrator selected for you to read

Foundation, `foundations/decisions.md`, each entry whole: D-04, D-96, D-104, D-169, D-206, D-207, D-208, D-212, D-213, D-247, D-339, D-386, D-402, D-545, D-546, D-549, D-1010, D-1160, D-1168. `foundations/invariants.md`: simulation-isolation, simulation-inputs, save-version, saved-game-reader, former-identifiers, death-settled-once, journey-tiles, map-run-repeatability, saved-state-http-exchange, previous-save-slot. `foundations/glossary.md`: journey, land, at the camp, carrying, copy, previous save, manual map run, resurrection, generation number, completion. `foundations/part_map.md` whole. Open further entries where one of these leads to them.

Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (read its example of the order of work as an example), `src/browser/AGENTS.md`.

The task's *Context* lists what to check in the code after the dependencies merged ("Do sprawdzenia po scaleniu …"): check each and say in the report what you found.

## Settlements and numbers

The task's *Settlements to record* rows 1–8 are yours to write (their meanings were accepted with the task; rows 1–4 are choices of the day's advisor in the author's name, not confirmed by the author — do not write them as the author's approval). The task's *Decisions in play* names two projected entries that task 9 of the plan writes; do not write them. A new decision, only where a sentence does not fit an existing one, takes a number from D-1450 to D-1469. The saved game version of this task is **50** (49 is taken by the journey run; the task running beside this one, `mapa-z-miesem`, takes 51).

## Rules of this machine (binding, for you and anything you start)

- Do not run the whole test set, nor the whole directories `tests/sim` or `tests/view`, on this machine. Run locally only the test files your change concerns. For all tests, push your branch and start them on GitHub: `gh workflow run tests.yml -R mariusznazar/loop2 --ref task/zapis-podrozy`, then wait with a loop on `gh run watch` or `gh run view`, not with a fixed sleep. Never force-push.
- Do not run the full local gate; CI on the pull request is the gate.
- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 2 processes.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. Wait for a result with a loop, not a fixed sleep. `npm ci` of this worktree was already started by the orchestrator (log `.runs/npm-ci.log`, its last line `EXIT <code>` once it ends); do not start a second one.
- Break code on purpose to check a test only when running just the test that has to catch it.
- A sweep or a comparison of runs is split into parts of the seeds that run beside each other. The comparison of 109 500 runs is made only if the change touches how the game counts minutes; say in the report whether it does.
- A browser, if you need one: one at a time, headless, with at least 6 GB free.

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
Your directory: `.runs/author/`.
