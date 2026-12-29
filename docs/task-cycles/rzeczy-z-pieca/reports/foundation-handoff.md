# Handoff — the plan's Foundation entries (make-change)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca, base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/change/SKILL.md (read whole); you take no row of its table of variants: you are the agent of the plan's *Foundation entries*. Follow .the-way/task-cycle/skill/foundation_step.md (read whole) and the SKILL.md of each element it gives when you write an entry of it.
Stage and boundary: write the entries of the plan's *Foundation entries* (below) on the task branch and commit them; no product code.
Frozen task: .runs/task-cycles/rzeczy-z-pieca/task.md (read whole). Spec: none. Plan: only the section below is yours.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/foundation-report.md (input of the cycle's scripts; write it as a file). The other files of the record directory are not yours to read.
Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.

The task was written before task 13 merged: its decision numbers are now D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. Another branch (task/praca-w-obozie) merges before this one and adds decisions; new numbers you give are provisional and are renumbered at that merge.

## Section of the plan (.runs/task-cycles/rzeczy-z-pieca/plan.md, "Foundation entries")

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| row 1 | sentence of D-995 (the task's D-993 before task 13 merged) | Settlements to record, row 1 | Slices 7, 9 |
| row 2 | sentence of D-959 | Settlements to record, row 2 | Slices 13, 17, 18 |
| row 3 | sentence of D-24 | Settlements to record, row 3 | Slices 2, 13 |
| row 4 | sentence of D-953 | Settlements to record, row 4 | Slices 3, 7 |
| row 5 | sentence of D-481 | Settlements to record, row 5 | Slice 8 |
| row 6 | decision | Settlements to record, row 6 | Slices 3, 8, 9 |

## Reading

Decisions: D-995, D-959, D-24, D-953, D-481, D-792, D-144, D-58, D-18, D-469 (each whole, in foundations/decisions.md). The planner notes that D-471, D-466, D-998, D-456 and D-540 may also list kinds or things that do not name the two new items or maps; they are not rows of yours — name in your report what you see there, for the return step.
Guidelines: none of code; the templates the element skills give.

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


Your directory: .runs/foundation/
