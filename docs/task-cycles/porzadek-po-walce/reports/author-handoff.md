# Handoff — one author, the whole change

The human who asked for this cycle delegated intermediate choices to its orchestrator.

- Worktree (work from its root): the task's worktree
- Branch: task/porzadek-po-walce, base fb2698582 (origin/main).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". The foundation step is yours too: `.the-way/task-cycle/skill/foundation_step.md`.
- Frozen task (read whole): `.runs/task-cycles/porzadek-po-walce/task.md`. No spec, no plan.
- Your directory for working copies: `.runs/author/`.
- Report: `.runs/task-cycles/porzadek-po-walce/reports/author-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write the file.
- `cycle.md` and other files of the record directory are not yours to read.

## Answers at the start

- Trust boundary: yes. `src/browser/sim/saved-game.ts` is a trust boundary of the part `simulation` (it takes in a saved document); every review checks crafted input there.
- Operation that cannot be undone: none.
- Open design choice: none. Where a function lives is yours to choose within the task.

## Reading

- Parts: simulation, browser-view.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; also `src/browser/AGENTS.md`.
- Decisions (`foundations/decisions.md`): D-213, D-206, D-1262, D-498, D-1260, D-177, D-1263, D-18, D-144.
- Invariants (`foundations/invariants.md`): saved-game-reader, save-version, simulation-import-cycles, new-mechanic-entries, program-closed-lists, map-run-repeatability, rule-state-from-pick, content-identifiers, function-and-file-size, simulation-isolation.
- A new decision, if one is needed, takes a number from D-1400 to D-1409.
- A parallel branch `task/nowe-mapy-maga` shares only `foundations/decisions.md` and `tests/sim/data.test.mjs` with this task; keep edits there local and small.

## Behaviour must not change

The same seed gives the same result and events, the chronicle, rule signs and fault reasons keep the same words, game numbers stay, and the save stays version 47 in the same shape.

## Running things on this computer (the human's rules, binding for you and any command you run)

- Before every test run or build, check that at least 5 GB of memory is free.
- Tests run in 2 processes: `node --test --test-concurrency=2 <files>` after one `npm run build`, and `LOOP2_INVARIANT_PROCESSES=2` for Python invariant tests.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait for a result with a loop that checks for it, never a fixed sleep, or by the completion notification.
- When you break code on purpose to see a test fail, run only the test meant to detect it.
- Never run the full gate (`npm test` with no file) here; CI on the pull request runs it.
- A browser, if you need one at all: one at a time, headless, with at least 6 GB of memory free.
- `npm ci` for this worktree has been started by the orchestrator through the queue; see that `node_modules` is complete before you build.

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

