# Handoff — planner (plan-task)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca, base 4a8e461b). Work from its root.
Method: .the-way/task-cycle/plan/SKILL.md (read whole). Stage and boundary: the plan and its size report; no code, test or foundation entry.
Frozen task: .runs/task-cycles/rzeczy-z-pieca/task.md (read whole). Spec: none — no open design choice stands.
Plan path: .runs/task-cycles/rzeczy-z-pieca/plan.md. Report: .runs/task-cycles/rzeczy-z-pieca/reports/planner-report.md. The other files of the record directory are not yours to read.

Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.

## Facts you need

- The task was written before task 13 merged. Its decision numbers from that branch are now: D-991→D-993, D-992→D-994, D-993→D-995, D-994→D-996, D-995→D-997, D-996→D-998, D-999→D-1001. The saved game is version 36 (src/browser/sim/saved-game.ts).
- Another session (branch task/praca-w-obozie, worktree .runs/worktrees/praca-w-obozie of the main checkout, readable with `git -C`; do not write there) merges into main before this task, with saved game version 37 and new decisions. It changes among others the camp modules, actions.ts, skills.ts, run.ts, saved-game.ts and saved-game tests (`git -C .runs/worktrees/praca-w-obozie of the main checkout diff --stat origin/main...HEAD`). Its changes are merged into this branch before the request. Order the slices so that the ones that touch the saved-game version come as late as they can, and say in the plan which slices should stand after that merge.
- Drawings: another agent draws variants of the breastplate on both characters and of the iron pickaxe in hand, into .runs/project-refinement/rzeczy-z-pieca/rysunki/ of the main checkout (materials per variant with a README.txt). The human chooses later; the merge does not wait, so the plan adopts the drawing agent's recommended variant and keeps a change of variant to a swap of files. The two icons are chosen (task point 9).
- The human also asked: where a slice touches these files, fix these Minor findings of PR 283 — (4) tests/sim/furnace-walk.test.mjs:1-2 comment says no map holds a furnace; (5) tests/sim/enchanting.test.mjs:262 the test name counts four marked weapons and does not try the sword; (6) tests/sim/data.test.mjs:920 the test of the numbers of „Czas palenia pieca” lacks a `decision:` line (D-376, D-994); (8) tests/sim/furnace-fire.test.mjs:240-243 natureEnergy set on the character, not on the map run; (9) src/browser/sim/camp-programs.ts:42 and src/browser/view/program-editor.ts:363 comments cite D-996 where the rule is D-992. Put each into the Goal of the slice whose Change holds that file; a finding whose file no slice touches stays.
- A map row added or changed needs the short check of those maps before merge (.claude/skills/loop2-balance/SKILL.md, „The short check of a new or changed map”); the full measurement of every map is not part of this task. The acceptance criteria of the task need their own measured slice (tuning), after the items and maps exist.
- Rows of *Settlements to record* 1–6 are written by the plan's *Foundation entries*.
- Memory on this computer is shared: slices run focused checks only, never the whole gate (CI runs it).

## Reading selected for you

Foundation entries, by identifier: D-18, D-24, D-42, D-64, D-136, D-144, D-187, D-438, D-448, D-456, D-466, D-469, D-472, D-479, D-481, D-540, D-561, D-562, D-621, D-622, D-953, D-959, D-993, D-994, D-995, D-996, D-997, D-998, D-1001, D-992, D-792. Invariants and further decisions of the parts simulation, browser-view and balance-tools: reach for those your slices need (decision index: `python -B .the-way/elements/common/decision_index.py --output <your directory>/index.md --part <id>`). Part map: foundations/part_map.md.
Guidelines: guidelines/coding.md and guidelines/testing.md, the header and kind index of each; whole the kind files your slices touch (content-data, simulation-module, saved-game, browser-module, balance-instrument as needed); guidelines/styleguide-browser-view.md where a slice changes what is seen.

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


Your directory: .runs/planner/
