# Handoff: planner

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from the main checkout): `the task worktree`
- Method: `.the-way/task-cycle/plan/SKILL.md` (`plan-task`). Read it whole.
- Stage and boundary: write `plan.md` and `plan-size.md` in `.runs/task-cycles/rekordy-i-wprawa/`; no product code; return before any slice is made.
- Frozen task, read whole: `.runs/task-cycles/rekordy-i-wprawa/task.md`
- Base: `52232642d`, branch `task/rekordy-i-wprawa`. No spec.
- Two questions at start: trust boundary — yes (`src/browser/sim/saved-game.ts` and `carried-*.ts` read a document from the server); irreversible operation — no.
- Directory for working copies: `.runs/planner/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/planner-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except `task.md`, this handoff, and your own plan and report.

## Facts from the orchestrator

- Save version: this task takes **56** (other open tasks take 54 and 55 and merge first; main now stands at 53). Decision numbers: **D-1530 to D-1549** only.
- Parallel slices: the user asked that parts which do not change the same files be written in parallel. State in the plan, for each slice, which other slices it may be made beside (disjoint *Change*, no needed output of the other), and order the plan so that the parallel ones stand next to each other.
- The user's limits on checks, which every slice's *Checks* must respect: no run of the full set of tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); locally only the test files that concern the change, named by file. `tests/quality`, `npm ci` and larger batches of tests go through the shared queue `python <the shared queue script> -- <command>`, in the background, with 2 test processes, and only with at least 5 GB of memory free. Wait for a result with a loop that checks it, never with a fixed sleep. Code broken on purpose to try a test is run only with the test that has to catch it.
- `npm ci` is done in the worktree.
- The repository is public: no path and no title of a private note in any committed file or commit message.

## What to read

Decisions (`foundations/decisions.md`, by identifier, each whole): D-190, D-193, D-194, D-200, D-201, D-206, D-287, D-368, D-402, D-447, D-489, D-492, D-545, D-546, D-1010, D-1013, D-1450, D-1451, D-1470, D-1473. More of the section "Journeys" where the plan needs it.

Invariants (`foundations/invariants.md`): saved-game-reader, save-version, death-settled-once, journey-tiles, loop-practice-payment, simulation-isolation, minute-span-split, new-mechanic-entries, function-and-file-size, over-limit-game-state, browser-view-token-values.

Guidelines: `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`.

Glossary: the entries `practice`, `resurrection`, `manual map run`, `earning loop` of `foundations/glossary.md`.

Part map: `foundations/part_map.md` (parts simulation, browser-view, agent-workflow — the skill `.claude/skills/loop2-play/`).

The picture the task names as the look of the strip and the journey page is in the author's private notes: `a file in the author's private notes` (its numbers are examples). Read it; never write its path into the plan or any committed file.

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
