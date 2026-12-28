# Handoff — planner (stage `planner`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you.

Method: `.the-way/task-cycle/plan/SKILL.md`. Read the frozen task `docs/task-cycles/kucharz/task.md` whole. There is no spec. Plan path: `docs/task-cycles/kucharz/plan.md`; size report `plan-size.md` beside it; report path `docs/task-cycles/kucharz/reports/planner-report.md`. Your directory for working copies: `.runs/planner/`.

The human allows no model stronger than opus. In *Model*, `strongest` means opus and `same` means sonnet.

## What changed since the task was accepted (the work at the camp merged, PR 284)

Compare the task with `origin/main` = e3bcef95, which your worktree holds. Found so far, check and complete it, and name in your report every other place where the task's words and the code differ:
- The saved game version is 37. The task takes one higher than main has at its merge; another branch (task/rzeczy-z-pieca: breastplate, iron pickaxe, new maps, a save version) may merge first. So fix no version number and no decision number in the plan.
- The camp is in the game (`src/browser/sim/camp-pick.ts`, `camp-landing.ts`, `camp-minutes.ts`, `data/camp.ts`, `camp-programs.ts`; views `camp-lines.ts`, `camp-report.ts`). Lighting at the camp that lacks sticks or the flint stops with kind "fire"; a lack of the lantern is told as the lack of the flint is. No making at the camp takes nature energy today and `makingRefusal` / `materialsRefusal` check none, while the task has the lantern's making at the camp stop as „brak energii natury”.
- `campProgramFor` cuts a program to the character's repertoire by skills and lets every archetype keep „Zasil”; the mage has the skill of the campfire, so the lantern lighting needs the archetype condition there too.
- Loading, catch-up after an absence and the report of an absence all pass through the camp.

## The drawings are made already, ahead of this plan

Another agent is making the cook's sprites, its script and test (items 3, 10 and part of 4 and 6) on the local branch `task/kucharz-drawings` (made from the base commit). One slice takes those commits into the task branch (cherry-pick) and wires them into the game; plan no slice that draws them anew. Where the branch has commits by the time you read, look at them (`git log e3bcef95..task/kucharz-drawings --stat`). Its breastplate and iron pickaxe part is kept in a commit of its own and waits for the other branch to merge: plan no slice for it.

## What to read of the foundation and guidelines

- Index of the selected decisions: `docs/task-cycles/kucharz/index.md` (large: search it; open whole in `foundations/decisions.md` only the decisions your plan changes, goes against or rests on, those of the task's *Decisions in play* first).
- Invariants, by heading in `foundations/invariants.md`: simulation-randomness, simulation-isolation, simulation-inputs, program-rule-pick, program-closed-lists, catch-up-state, catch-up-minutes, minute-span-split, save-version, saved-game-reader, icon-file-content, icon-credits, sprite-file-content, sprite-credits, loop2-container-icons, loop2-container-sprites, craftsman-first-maps, simulation-type-check.
- Parts: simulation, browser-view, balance-tools, build-tools (`foundations/part_map.md`).
- Guidelines: `guidelines/coding.md`, `testing.md`, `coding-simulation-module.md`, `coding-content-data.md`, `coding-saved-game.md`, `coding-browser-module.md`, `coding-balance-instrument.md`, `coding-node-script.md`, `styleguide-browser-view.md`; `src/browser/AGENTS.md`.
