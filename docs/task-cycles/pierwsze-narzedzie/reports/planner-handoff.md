# Handoff: planner, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the planner's: write the plan and its size report, make no slice, write no code, no test and no foundation entry.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`, base `f56b65ba595d01ba4d472c4479e0fe13dbf6bb3f` (the head now).
- Method: `.the-way/task-cycle/plan/SKILL.md`. Read it whole; read a file it names only when its step comes.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Read it whole.
- Spec: none; the cycle found no open design choice.
- Trust boundary: yes — `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts` and `assets/icons/**`. Mark the slices that change them.
- Operation that cannot be undone: none.
- Checks carried by a move of the pin: none; the pin did not move.
- Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`; size report: `docs/task-cycles/pierwsze-narzedzie/plan-size.md`.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/planner/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- This computer is low on memory. Run no whole test suite and no `npm test`; the plan's *Checks* name focused test files.

## Answers of the orchestrator that bind the plan

1. The task's *Decisions in play* and the code it quotes were read at 71cb1f1c; tasks 10, 11, 12 and the maps of the mage have been merged since. Read the decisions and the code as they stand at the base: line numbers have moved, D-458 and D-380 now carry the order of pieces and the refusals of the catalog, the catalog added items that fit a pocket and are counted in pieces, and the progression holds more maps.
2. *To do* 9 gives „Toporek — 24 z 30 użyć” as an example and leaves the exact words to the cycle. The words take the form of wear the game has today, {n}/{limit} (D-467), with the unit „użyć”, since „z” before a number is wrong for some numbers.
3. *To do* 15 drops: no hint of a tutorial stands in the product at the base.
4. *To do* 14 asks for a measurement of every map of the game in the balance instrument's mode `progression`, with the tables, and no text of a program, in the description of the request. Plan the slice that measures so that its executor gives those tables in its report; results of a measurement do not enter the repository.
5. The task's *Questions carried to cycle* (with which pieces of the toporek the instrument sends the measured character out) is answered by how the instrument treats the pieces of weapons after task 10: read the instrument and its decisions.

## Foundation

Read each named entry whole, by its identifier.

- Decisions (`foundations/decisions.md`): D-18, D-22, D-23, D-27, D-64, D-65, D-66, D-121, D-128, D-144, D-145, D-179, D-183, D-187, D-193, D-197, D-206, D-289, D-290, D-291, D-293, D-310, D-311, D-338, D-340, D-348, D-363, D-374, D-379, D-380, D-386, D-387, D-398, D-399, D-401, D-404, D-416, D-427, D-428, D-429, D-438, D-443, D-444, D-448, D-449, D-451, D-452, D-453, D-455, D-456, D-457, D-458, D-459, D-460, D-461, D-463, D-467, D-468, D-469, D-470, D-471, D-472, D-473, D-474, D-475, D-476, D-477, D-479.
- Invariants (`foundations/invariants.md`): `action-duration-minimum`, `action-in-progress`, `instrument-game-agreement`, `simulation-randomness`, `map-run-repeatability`, `save-version`, `previous-save-programs-reader`, `program-world-reference`, `program-closed-lists`, `content-identifiers`, `first-map-balance`, `new-account-first-pass`, `rule-state-from-pick`, `trip-transfer`, `trip-run-end`, `simulation-inputs`, `balance-instrument-repeatability`, `icon-credits`, `icon-file-content`, `loop2-container-icons`, `node-test-selection`, `function-and-file-size`.
- Part map: `foundations/part_map.md`, whole.
- Glossary: `foundations/glossary.md`, whole.

## Guidelines and skills

Read each guideline file whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`, `guidelines/styleguide-browser-view.md` (with its order-of-work example), `guidelines/testing.md`, `src/browser/AGENTS.md`. For the measurement of *To do* 14 read `.claude/skills/loop2-balance/SKILL.md`; for the walk through the running game `.claude/skills/loop2-play/SKILL.md`.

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
