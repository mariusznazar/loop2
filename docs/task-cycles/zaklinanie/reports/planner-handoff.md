# Handoff — planner

You are the planner of one task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator, never to the human.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`
- Method: `.the-way/task-cycle/plan/SKILL.md` — read it whole.
- Stage and boundary: write `plan.md` and `plan-size.md` in `.runs/task-cycles/zaklinanie/` and return. No code, no commit, no change to a tracked file.
- Frozen task (read it whole): `.runs/task-cycles/zaklinanie/task.md`. There is no spec: the orchestrator judged that no open design choice stands. Where you find one, return it as your method gives.
- Base: `6f6a61a55630a9040c569eef856aa2a69e2d89d0` (the head of the task branch `task/zaklinanie` is that commit). No test fails on the base. The pin does not move.
- Report: `.runs/task-cycles/zaklinanie/reports/planner-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; return to me only your status, a one-line check result, and the report's path.
- Your directory for working copies: `.runs/planner/`
- Other files of the record directory are not yours to read.

## Answers of the two questions at start

- Trust boundary: yes. The change touches the readers of saved games (`src/browser/sim/saved-game.ts`, `src/browser/sim/carried-team.ts`, `completed-understanding.ts` with the understanding carried from older saves) and adds four icons under `assets/icons/`. Mark the slices that touch a trust boundary in their *Risk*.
- Irreversible operation: no.

## What to read

- Foundation (by "Reading the foundation" in `.the-way/elements/common/way_of_working.md`): the decisions the task's *Decisions in play* names — D-20, D-58, D-71, D-120, D-121, D-144, D-147, D-175, D-176, D-290, D-306, D-318, D-327, D-337, D-363, D-379, D-380, D-438, D-450, D-467, D-469 to D-473, D-477, D-493 to D-498, D-509, D-548, D-580, D-582, the invariant `icon-credits` — and whatever else the parts `simulation`, `browser-view` and `balance-tools` lead you to.
- Guidelines: `guidelines/coding.md`, the files of the kinds of code your slices touch, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, read by `.the-way/product-guidelines/reading.md`.
- Product instructions: `AGENTS.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-balance/SKILL.md`.

## Limits the human set, which the plan and its *Checks* obey

- Before any test or build at least 5 GB of memory must be free; tests run with at most 2 processes at once; the full gate (`npm test`) never runs on this computer — CI on the request is the gate. One browser at a time, headless, with at least 6 GB free.
- New decisions of this task take the numbers D-790 to D-809, in no other range.
- The version of the saved game: the slice raises it from what stands in this worktree; the orchestrator raises it again from `main` just before the merge. Keep that a small, easy-to-redo change.
- The one full `progression` measurement the task's point 10 asks for is not a slice and no slice runs it: it happens after task 11 is merged into this branch, on the human's signal. Small focused runs of the balance instrument (one map, one program) are allowed where a slice's check needs them. The check that the stock of the two new programs holds a fang (point 8) belongs to a slice.

## The parallel task

Task 11 (branches that are not numbers) runs at the same time and merges first; this cycle reconciles the conflicts. A third task changes the hints of the program editor. The task's section *Równoległy cykl obok zadania 11* gives who owns what. Task 11 now also moves part of `src/browser/sim/data/skills.ts` to another file; this task still puts its tree in a new data file and only includes it in `skills.ts`. Plan edits to shared files as small and local additions. Behaviour that needs task 11's code (thrown weapon, „Wielka odnowa”, „Kopnij w łapę”, warm meal sentence) is not planned: it is added when `main` with task 11 is merged.

## Classes of model

The classes are relative to the orchestrator, which runs on `claude-sonnet-5-6`: `cheaper` is Haiku, `same` is Sonnet, `strongest` is Opus (`claude-opus-5-6`), the strongest the human allows. Slices are made one after another. The review of the whole change runs on Opus.

## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
