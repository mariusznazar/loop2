# Handoff — one author, whole change

- Delegation: the user handed this cycle to the orchestrator; intermediate choices are delegated. Never label an answer as the user's approval.
- Worktree (work only here): . — branch task/koliste-zaleznosci, base 5758819d9 (= origin/main).
- Method: .the-way/task-cycle/change/SKILL.md, variant "the whole change as the one author". Foundation step: .the-way/task-cycle/skill/foundation_step.md.
- Frozen task (read whole): .runs/task-cycles/koliste-zaleznosci/task.md. No spec, no plan.
- Two questions at start: trust boundary — yes, only in that import lines change in boundary files of the simulation (saved-game.ts, carried-*.ts); irreversible operation — no.
- Working-copy directory: .runs/author/. Report: .runs/task-cycles/koliste-zaleznosci/reports/author-report.md (this report is the input of task-cycle/remarks_check.py).
- Do not read cycle.md or other files of the record directory beyond those named here.

## Working copies (word for word)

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
- Guidelines, each whole: guidelines/coding.md, guidelines/coding-simulation-module.md, guidelines/coding-saved-game.md, guidelines/coding-browser-module.md, guidelines/coding-balance-instrument.md, guidelines/testing.md, guidelines/styleguide-browser-view.md (only import lines of browser-view change).
- Decisions: D-04, D-35, D-94, D-351, D-425.
- Invariants: simulation-isolation, simulation-inputs, cross-part-imports, function-and-file-size, instrument-game-agreement, mutation-test-selection, node-test-selection, simulation-type-check.
- Skill: .claude/skills/loop2-balance/SKILL.md, sections "A rebuild of the simulation" and "A measurement on GitHub" (read the file only as far as needed).

## Facts established by the orchestrator
- At 5758819d9 there is one group of 27 files in src/browser/sim/ (153 files), type-only imports dropped. Probe script: .runs/task-cycles/koliste-zaleznosci/reports/scc-probe.cjs (run from the worktree root: node <script> src/browser/sim edges). It is a probe, not the test to write. Check for yourself how the project's tsconfig treats `import { type X }`.
- Names and layout of the new files are yours.
- Two other sessions work on this repository: one changes map temperatures (src/browser/sim/body.ts, data/, body-row, many tests), one adds tests (carried-*, saved games). Move only what is necessary and change only import lines elsewhere.
- The two full `progression --full` measurements on GitHub are the orchestrator's: do not order them. Your proof is `sweep` before (checkout of 5758819d9 in your working-copy directory) and after, identical files for every reference program on seeds 1-500; report the commands and the cmp result.
- D-94: before moving the functions, run StrykerJS on the code being moved, with concurrency 2 and only the test files that concern it, through the queue below; at most 15 minutes.
- "Treść przeniesionych funkcji jest taka sama" — verify it mechanically and report how.

## Rules of this computer (binding)
- Before every test run and build, check that at least 5 GB of memory is free. Tests in 2 processes (e.g. --test-concurrency=2).
- tests/quality, npm ci and larger test batches always run in the background through the shared queue: python .runs/heavy/heavy.py -- <command>  (also for Stryker, sweep runs and builds of weight).
- Wait for a result with a loop that checks for it, not a fixed sleep.
- Do not run the whole gate locally (npm test): CI on the request runs it. Run the focused checks of what you change, the new check, the type checks, lint and format of your files, and python -B .the-way/elements/common/foundation_check.py.
- When you break code on purpose to see a test fail, run only the test meant to catch it.
- A browser is not needed for this change.
