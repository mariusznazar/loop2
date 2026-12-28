# Handoff: executor of slice 16

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 090dd22932a011314a0f91b6b664e41735137039
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-16-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-16/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 16 — „Przekucie” and „Przekuj — miecz”

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The branch „Przekucie” `reforging` (cost 3, level 5) opens `reforge`: at a burning furnace with enough minutes for the 20 of the work, less „Wprawne kucie”, the first sword in the backpack that lost at least half of its blows turns into 3 ore; its enchantment is lost; the main hand is never taken from. The furnace has enough minutes where its minutes left are at least the minutes of the work after the branches; a work that ends in the very minute the furnace goes out is done. Refusals in this order: „nie ma tu pieca”, „piec jest zimny”, „piec zgaśnie za wcześnie”, then „brakuje 1 × miecz” with none in the backpack, „za małe zużycie: {n} z {m} ciosów” of the most worn sword where none lost half, then the words „Rozłup” has where the whole ore has no room, „za mało miejsca w plecaku: {n} z 3”; the room for the ore of „Przekuj” is counted after the sword has left the backpack. The ore counts as brought in, never as extracted there. The branch works on a sword the character wore in too (task, answer 1 a). With this branch the tree costs 14 points. First failing test: of three swords in the backpack the second, the first worn by half, is taken. Held too: exactly half, an odd number of blows, no room, the enchantment gone. `putsIn` in `src/browser/sim/rule-faults.ts`, case „returns”, reads the ores `reforge` gives back through the item’s `reforge.returns`.
- **Change:** `src/browser/sim/data/branches-of-furnace.ts` · `src/browser/sim/furnace.ts` · `src/browser/sim/program.ts` · `src/browser/sim/landing.ts` · `tests/sim/reforge.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `src/browser/sim/rule-faults.ts`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-content-data.md` · `docs/task-cycles/piec-rzemieslnika/task.md:32-37` To do, item 6 · `docs/task-cycles/piec-rzemieslnika/task.md:71-71` Questions to settle, answers 1 a and 2 a · `foundations/decisions.md:9887-9908` D-380 · `foundations/decisions.md:15609-15624` D-474 · `foundations/decisions.md:8784-8801` D-496 · `src/browser/sim/pieces.ts` · `src/browser/sim/wear.ts` · `tests/sim/data.test.mjs:1959-2250` the skills, the trees and their branches · Foundation entries, rows 3, 21, 22 and 23
- **Model:** same — raised by the orchestrator: the slice reads close to the window of the cheaper model
- **Risk:** none
- **Checks:** `npm test -- tests/sim/reforge.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/extracted-here.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15 · Foundation entries, rows 3, 21, 22 and 23

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — new: the skill „Praca przy piecu” — its tree, the effects of its five branches, the embers and „Przekucie” — entry D-995
- Foundation entries, row 21 — D-496 — the levels of the five new branches — D-496
- Foundation entries, row 22 — D-363 — the prices of the new actions — D-363 — entry D-999
- Foundation entries, row 23 — D-380 — the order of the reasons at the furnace: the furnace first, then the lack in the backpack — D-380

## Current ranges of the foundation entries (they hold over the ranges above)

- D-380: `foundations/decisions.md:9904-9932`
- D-474: `foundations/decisions.md:15658-15674`
- D-496: `foundations/decisions.md:8756-8778`
- `tests/sim/data.test.mjs:1959-2250` is now about lines 2084-2387

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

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
