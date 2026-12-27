# Handoff — planner

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`, base `51590dde`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/plan/SKILL.md` in the worktree.
- **Stage and boundary:** write `plan.md` and `plan-size.md` in `.runs/task-cycles/wydobycie-rzemieslnika/` and your report; no code, no foundation entry, no commit.
- **Frozen task:** `.runs/task-cycles/wydobycie-rzemieslnika/task.md` — read it whole (Polish).
- **Reviewed spec:** `.runs/task-cycles/wydobycie-rzemieslnika/spec.md` — read it whole; it passed its review.
- **Two questions at start:** trust boundary yes — the saved game (`src/browser/sim/saved-game.ts`, `carried-*.ts`), `assets/icons/**`, `assets/sprites/**`, `assets/sprite-variants/**`. Irreversible operation: no.
- **The move of the pin:** none.
- **Directory for working copies:** `.runs/planner/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/planner-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.

## Notes of the spec's reviewer, word for word, which the plan carries

- **„Rozłup” and the pickaxe:** decision 2 never says that „Rozłup” always breaks the pickaxe. It only gives the wear and limit rule. The task says it always breaks, and that wording binds.
- **D-469:** its sentence about how many pieces a map run counts as made there also needs extracted pieces. The spec lists D-469 only for the kinds kept piece by piece.
- **D-622:** "seven props" becomes eight, in the entry and in the tests that count seven. No present layout has to move, because each one already keeps the whole room for props clear.
- **Comparison with the opener (decision 4):** where only the opened map carries the mark, the opener must be played again without things of ore. Today `withOpenerOf` in `balance/progression.mjs` reuses its earlier result.

## What the plan must hold besides the task's items

- The tuning of „Zbocze — żleb”, the price trial on the working „odkrywka” (task, *To do* 11 and 12) and the tuning of „Zbocze — żleb II”, in that order, with the comparisons of *Acceptance criteria* run by a script of the cycle; say in which slice each stands, where the script, the data of the working map and the table of results are kept (under the record directory `.runs/task-cycles/wydobycie-rzemieslnika/`, which no commit takes until the request), and that trials and measurements are split into independent groups of seeds run in parallel, the script first checked on a few runs.
- The `progression` measurement the product's `AGENTS.md` asks for before the merge (quick, every map passing every condition), and the mage's results compared with `main` at the start of the cycle (measured anew).
- The drawings that stand in until the human chooses, their variants on the drawings page, and the icons.
- Plain words for the request on how to reach the gully in the game are the orchestrator's; a slice need only make the walk possible.

## Foundation and guidelines to read

Read each whole, in `foundations/decisions.md` (large — read by identifier, not whole): D-24, D-120, D-131, D-133, D-136, D-145, D-183, D-187, D-190, D-193, D-197, D-199, D-302, D-327, D-380, D-438, D-448, D-451, D-456, D-457, D-458, D-460, D-464, D-466, D-467, D-469, D-474, D-477, D-484, D-496, D-540, D-561, D-562, D-622, D-770, D-982, D-22, D-121, D-195, D-290, D-363, D-548, D-720, D-775, D-952. `python -B .the-way/elements/common/decision_index.py --output .runs/planner/index.md --decision D-…` (see its docstring) may help you find entries the choice touches beyond this list.

Invariants in `foundations/invariants.md`: trip-plan-progress, streak-program-change, saved-game-reader, save-version, former-identifiers, instrument-game-agreement, balance-instrument-file-writes, balance-instrument-repeatability, first-map-stock, craftsman-first-maps, content-identifiers, program-closed-lists.

`foundations/glossary.md` whole. Guideline files whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-balance-instrument.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`.

Decision numbers D-953 to D-969 are reserved for this task.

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
