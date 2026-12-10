# Handoff: planner

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`, base `aaa97ac4dc55055b55715789c4908a9637142e31`
- Your directory for working copies: `.runs/planner/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/planner-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Plan the task's change. Method: `.the-way/task-cycle/plan/SKILL.md`, read whole; a file it names, only when the step that names it comes. Boundary: you write `plan.md` and `plan-size.md` and your report — no code, no test, no foundation entry, no commit. Questions go to the orchestrator, never to the human.

- Plan: `.runs/task-cycles/specjalizacja-w-drzewach/plan.md`
- Size report: `.runs/task-cycles/specjalizacja-w-drzewach/plan-size.md`

## Inputs

- Frozen task, read whole: `.runs/task-cycles/specjalizacja-w-drzewach/task.md` (accepted 2026-12-10). It was written against 432adf8d; since then two requests merged (#210: practice of a map per character; #211: conditions of a program rule, D-491; the saved-game version went from 19 to 21). Its code references and measured numbers are of 432adf8d: check what you rely on against the worktree.
- Reviewed spec, read whole: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`. It names the word „tier” for a row of a tree.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Answers of the start of the cycle

- Trust boundary: yes — `src/browser/sim/saved-game.ts`; the part map names it (and `tests` of other parts name their own). A slice whose files the part map names as a trust boundary is marked so in its *Risk*.
- Irreversible operation: no.

## Foundation to read

- Decisions of `foundations/decisions.md`, each whole, by their headings `### D-<number> —` (do not read the file whole): D-144, D-190, D-191, D-199, D-200, D-206, D-287, D-289, D-310, D-374, D-379, D-416, D-438, D-440, D-441, D-448, D-449, D-461, D-463, D-473, D-488, D-150, D-387, D-63, D-177, D-145, D-146, D-147, D-140. Reach for a further one where your slices need it, and name the reach.
- Invariants `foundations/invariants.md`: those whose *Part* names simulation, browser-view, balance-tools, agent-workflow or every and that bear on the work (search the *Part* lines; "An action shortened by bought branches or by a tool lasts at least one game minute", the entry on a saved game state of another version and `judging-cache-reading` among them).
- Glossary `foundations/glossary.md`: "judging", "gear", "character skill", "practice".
- The part map `foundations/part_map.md`, whole.

## Guidelines to read, each whole

`guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md` (with its order-of-work example), `guidelines/testing.md`; `guidelines/coding-balance-instrument.md` where a slice changes code of `balance/`.

## Rules of the cycle for your plan and your run

- Slices' *Checks* name focused checks only. The product's full gate (`npm test`) is run by no agent of this cycle: the orchestrator holds it back until a start signal it has to wait for. This limit holds back the full gate alone — not the focused tests, not the walks through the running game, not the balance measurement of the task's *To do* 12.
- Run no test and no full gate yourself for planning.
- Your report holds the sections **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives it. Return your status and the report's path, in a few lines.

## Working copies (word for word from the cycle)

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
