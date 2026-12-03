# Handoff — planner, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, base `0f1152a84ec842d7822184526f4aff871ba999fb`.
- Method: `.the-way/task-cycle/plan/SKILL.md` (`plan-task`) — read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: the planner. Write `plan.md` and its size report `plan-size.md` in `.runs/task-cycles/mapy-maga/`, and return before any slice is made. You change no product file.
- The frozen task (read it whole): `.runs/task-cycles/mapy-maga/task.md`.
- The reviewed spec, whole: `.runs/task-cycles/mapy-maga/spec.md` (its decision 5 settles the last finding of its review). It covers only the comparison of a wall in the balance instrument and the bandages and list of the new program of Martwa strefa; the rest of the task is settled by its *Settlements to record*, *Decisions in play* and *To do*.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (the load of a saved game): the new maps and the skills a map suppresses reach what that load admits for a map run; `src/browser/sim/previous-programs.ts` and `src/browser/view/judging-cache.ts`, boundary files too, the same way if the change touches them. Mark every slice whose files are one of these as a trust boundary.
- Irreversible operation: no.

## Answers that bind the plan

- Item 9 of *To do* of the task (added after its acceptance) is part of the task; it makes this cycle revisit D-468, as the spec names.
- The balance instrument buys only branches that open an action (`neededBranches`), so it measures `wastelandCleanFlame` without its branch „Czysty płomień”. This task does not change that. After the comparison on Pustkowie is measured, a probe in a working copy (no tracked change) also measures `wastelandCleanFlame` with that branch bought, with the comparison's character, practice, stock candidates and seeds, and its number goes into the report of the agent that measures, for the request to the human.
- The task's stop conditions of *To do* 5 are results the measuring agent reports to the orchestrator: a map that cannot be solved or is not harder than the map that opens it after the smallest change of free numbers, a map of the game that loses either and free numbers cannot repair it, a comparison where the row with the thing does not solve more seeds than the best row without it. The measuring agent never tunes a map's number for the comparison.

## What to read

- Foundation: the part map `foundations/part_map.md` whole; of `foundations/decisions.md`, each whole: D-120, D-289, D-308, D-310, D-327, D-468, D-469, D-438, D-448, D-449, D-18, D-24, D-119, D-126, D-136, D-144, D-175, D-187, D-316, D-325, D-333, D-388, D-398, D-427, D-428, D-429, D-464, D-466, D-314, D-58; of `foundations/invariants.md`: `first-exploration-discovery`, `instrument-game-agreement`, `content-identifiers`, `balance-instrument-file-writes`, `balance-instrument-repeatability`; of `foundations/glossary.md`: `wall`. Read further entries of the touched parts where your work needs them.
- Guidelines, each whole where you plan a part it applies to: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-balance-instrument.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`. For each slice's *Read*, name the files and entries that slice's work needs.
- The skill of the balance instrument: `.claude/skills/loop2-balance/SKILL.md` (its copy in `.agents/skills/loop2-balance/SKILL.md` changes with it).

## Models

A slice's *Model* is a class: `cheaper` than the orchestrator's (the default), `same` as the orchestrator's, or the `strongest` available, each other than the default with one sentence of its reason, as the method gives.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names (the task, the spec, your plan).
- Your directory for working copies: `.runs/planner/`.
- Report: `.runs/task-cycles/mapy-maga/reports/planner-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status and the report's path.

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

## A rule of this session

Never run `npm test` or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. No slice's *Checks* names a run of the gate.
