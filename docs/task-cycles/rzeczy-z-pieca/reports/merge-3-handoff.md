# Handoff — take main into the task branch (make-change; reconciliation with the target branch)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca, task base 4a8e461b). Work from its root. Do not push.
Method: .the-way/task-cycle/change/SKILL.md (read whole); you take no row of its table: you are the agent that merges the target branch. Also read "The renumbering of the task's decisions" in .the-way/task-cycle/skill/SKILL.md (it starts at the heading of that name; read only that section).
origin/main is at a763c3742: since the branch last took it (7c87b2e14) it holds PR 287 (a third character, the cook, and the little lantern; saved game version 38; D-1016 and D-1017). This branch's breastplate decision is D-1016 and its saved game version is 38: both are taken now. The branch is at cc74f136a.

Do, in this order:
1. Renumber this task's decision D-1016 (the breastplate) to D-1018 (verify on origin/main that it is the first free number), as that section gives, also in the record originals under .runs/task-cycles/rzeczy-z-pieca/ (all its files), and commit that alone. Change only this task's D-1016, never main's. Name the map in your report.
2. Merge origin/main (a merge commit, no rebase). Resolve every conflict so that both sides hold.
3. This task's saved game version becomes 39: main's 38 is a former version. Follow guidelines/coding-saved-game.md: the document of main's version 38 kept whole with its carried-fields test; the current document holds what both sides added. The load of a former version stays as that guideline gives.
4. The cook (the new character) gets its drawings of the breastplate and the iron pickaxe in the NEXT step, not here: tests that fail only because those drawings are missing are expected and left, each named. Everything else that fails because of the meeting of the two sides (lists of items, maps, characters, the cook's data such as what he may wear or hold, ready-hands poses aside) you fix.
5. Run typecheck, the foundation check, the instruction check, tests/sim, tests/view and the size test. Name every failing test and say for each whether it failed on cc74f136a or on origin/main too.

Commit by path, never `git add -A`; conventional commit messages with an emoji as the log does.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/merge-3-report.md (input of the cycle's scripts; write it as a file). Trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.

## Running on this computer

The computer is shared. Before any test or build check that at least 5 GB of memory is free. Larger sets of tests, tests/quality, npm ci and builds run in the background through `python .runs/heavy/heavy.py of the main checkout -- <command>`, always in 2 test processes (`--test-concurrency=2`), never `--free 10`. Wait with a loop, not a fixed sleep. Never the whole gate. package.json may have changed on main: run `npm.cmd ci` through the queue if it did. Leave no queued or running command of yours when you return.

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


Your directory: .runs/merge3/
