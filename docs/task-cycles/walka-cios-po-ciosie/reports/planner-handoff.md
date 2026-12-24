# Handoff - planner

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`, base `4303960a`.
- Your method: `.the-way/task-cycle/plan/SKILL.md`. Return before any slice is made.
- Frozen task, read whole: `docs/task-cycles/walka-cios-po-ciosie/task.md` (Polish).
- Reviewed spec, read whole: `docs/task-cycles/walka-cios-po-ciosie/spec.md`.
- Checks carried by a move of the pin: none (the pin does not move).
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file.
- Your directory for working copies: `.runs/planner/`.
- `cycle.md` and the other files of the record directory are not yours to read.
- Both questions of the cycle's start: trust boundary yes (the saved game, `src/browser/sim/saved-game.ts`; files under `assets/sprites/**` or `assets/sprite-variants/**` if any); irreversible operation no.

## Facts the plan has to live with

- Tasks 7 (gathering movements, its branch is at `.runs/worktrees/zbieranie-kazdego-zasobu`, read-only) and soon 8 (movements of the other activities) run in parallel. Task 8 makes the „Załóż” movement and the drawings of the dressing and the compress; take them unchanged from `main` or its branch when they exist, else they stand on the temporary list of the test (task, *To do* 3 and 9). Whether they exist is checked at the slice that needs them and again before the merge with `main`.
- Task, *To do* 10 and 11 (drawings page and texts) are best done last.
- New decisions take numbers D-830 to D-849.
- Model classes: `cheaper` is the default; `strongest` is opus in this session.

## Foundation

Read each whole, in `foundations/decisions.md` by its heading: D-04, D-18, D-140, D-141, D-146, D-147, D-271, D-316, D-317, D-318, D-320, D-322, D-349, D-415, D-425, D-532, D-540, D-554, D-582, D-600, D-622, D-710, D-711, D-720. In `foundations/invariants.md`: `scene-picture-coverage`, `saved-game-reader`, `function-and-file-size`, `simulation-isolation`, `simulation-inputs`.

## Guidelines, each whole

`guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`. Also `src/browser/AGENTS.md`.

## Working copies (copied from the cycle's rules)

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

## Limits of this computer

Memory is nearly full. You run no test and no build. A browser, if you need one to judge a length of time: only one at a time, headless, and only with at least 6 GB of memory free; skip it otherwise and say so.

## Limits for every slice (write them into the checks)

Memory of this computer is nearly full. Before any test or build, at least 5 GB must be free. Tests run at most 2 processes at once. `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue: `python the shared queue script of the main checkout -- <command>`. No slice runs the full gate (`npm test`): CI on the request is the gate. A browser: one at a time, only with at least 6 GB free, headless.
