# Handoff — planner

You are the planner of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root): `.runs/worktrees/skutki-w-walce-i-czary`, branch `task/skutki-w-walce-i-czary`.
- Method: `.the-way/task-cycle/plan/SKILL.md`, read whole.
- Frozen task, read whole: `.runs/task-cycles/skutki-w-walce-i-czary/task.md`.
- Base: `dba8ff75` (the head of `task/wytwarzanie-rzemieslnika`, a task still in cycle).
- Spec: none. Checks carried by a move of the pin: none.
- Plan: `.runs/task-cycles/skutki-w-walce-i-czary/plan.md`; size report `plan-size.md` beside it.
- Your directory for working copies: `.runs/planner/`.
- Report: `.runs/task-cycles/skutki-w-walce-i-czary/reports/planner-report.md`. This report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- The other files of the record directory are not yours to read.

## Working copies (copied word for word)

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

`.runs/base/` belongs to the orchestrator and runs tests now; leave it alone.

## What to read

- The product's `AGENTS.md`.
- Foundation: the decisions of the task's *Decisions in play* (D-18, D-22, D-27, D-120, D-121, D-128, D-140, D-141, D-143, D-144, D-146, D-147, D-150, D-175, D-177, D-187, D-191, D-195, D-199, D-206, D-213, D-249, D-290, D-309, D-310, D-379, D-380, D-416, D-425, D-438, D-440, D-444, D-448, D-457, D-487, D-488, D-493, D-494, D-495, D-496, D-497, D-498) and D-548, D-562; further ones by "Reading the foundation" in `.the-way/elements/common/way_of_working.md` for the parts `simulation`, `browser-view`, `balance-tools`, and their entries of `foundations/part_map.md`. The base already changed several of these entries (the craftsman's making): where the task quotes another wording, the worktree's wording holds; where the difference changes what the game is to do, report it.
- Guidelines, each file whole as `product-guidelines/reading.md` selects them for your own reading and for each slice's *Read*.

## The human's instructions that bind the plan

1. **Stages bound to the other task.** The plan of slices must be cut so that each slice belongs to exactly one stage, and each *Goal* names its stage:
   - **Stage 1 (can start now):** the effects engine in combat (`src/browser/sim/combat*.ts`) and the combat paragraph (`src/browser/view/combat-line.ts`), with the types without which the engine does not compile: the effect kind (`CombatEffect` in `src/browser/sim/data/actions.ts`) and the record of a turn in `src/browser/sim/types.ts`. No spells, prices or trees. No other product file, save tests, `foundations/**`, and a further file only where the code cannot compile or an existing test cannot pass without it — name each such file and why. „Zawierucha” moves to the shared mechanism here. The other task still edits `actions.ts` and `types.ts` in other places (four new actions and their icons; new actions and the saved game), and `data/items.ts`, `program.ts`, `run.ts`, `saved-game.ts`, `understanding.ts`.
   - **Stage 2 (after part 31 of the other task's plan):** game data (spells, prices, trees, branches), program, discovery, saved game with its version and carrying, reference programs.
   - **Stage 3 (after its part 33):** icons, credits, and the pick of an action in the rule panel.
   - **Stage 4 (after the other task is merged into `main` and `main` is merged here):** what needs the merged state — counts of skills and branches, shared limits of words and lines, the full `progression` measurement (it waits for a separate start signal), the combat calculation tables of item 7 of *To do*.
   The orchestrator brings the other task's commits into the branch between stages by a merge; plan no slice for the merge itself. State in *Depends on* or in the *Goal* which external event a slice waits for.
2. **Speed.** As much in parallel as possible; a higher cost is accepted. Slices are made one after another in one worktree, so where two or more slices of one stage can safely be made at the same time (disjoint files, no dependency), say so under a heading `## Parallel groups` after *Slices*; do not divide work for its own sake. Keep the number of slices low: each slice is a full dispatch.
3. **Also to do, beyond the task document:** correct the three places that say nobody uses the instrumental of names (D-444 *Rationale*, the comments in `src/browser/sim/data/items.ts` and `data/resources.ts`); add to `revealedByHeld` in `src/browser/sim/completed-understanding.ts` the attack of any creature and check whether D-548 covers it (add it to D-548 where it does not). If the fight on the scene from project 5 is merged into `main` before this task, the pictures of the spells „Żar” and „Szron” are to be added — a conditional item of stage 4; say what you find of the scene at the base.
4. **Decision numbers:** new entries of the decision log take D-580 to D-599, in order; the other task uses the numbers below.
5. **Tests:** Node tests run in the background, one run at a time; no slice runs the full gate. A browser walk: one browser at a time, at least 6 GB of memory free.
6. No slice, and not you, runs the full `progression` measurement before the orchestrator says so.

## Orchestrator's answers from step 4

- Trust boundary: yes — `src/browser/sim/saved-game.ts` and the carrying files of the part `simulation`. Mark each slice that touches one.
- Irreversible operation: no.
- Open design choice: none found at the start; how the engine and the record hold the effects is your choice of how to make what the task settles. Return `returned` only where section 2 of your method truly applies.

The task's `Questions carried to cycle` are yours to check against the base where they concern the plan.
