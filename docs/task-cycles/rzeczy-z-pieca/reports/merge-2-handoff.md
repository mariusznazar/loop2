# Handoff — take main into the task branch (make-change; reconciliation with the target branch)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca, task base 4a8e461b). Work from its root. Do not push.
Method: .the-way/task-cycle/change/SKILL.md (read whole); you take no row of its table: you are the agent that merges the target branch. Also read "The renumbering of the task's decisions" in .the-way/task-cycle/skill/SKILL.md (it starts at the heading of that name; read only that section).
origin/main is at 7c87b2e14: since the branch last took it (e3bcef95) it holds PR 285 (the scene shows only what lies on the character's tile; changes D-316; took D-1012) and PR 286 (the maps screen with the choice of a character; D-1013 to D-1015). This branch's breastplate decision is D-1012 now. The branch is at af777f19 with all 21 slices made.

Do, in this order:
1. Renumber this task's decision D-1012 (the breastplate) to the first free number past those of origin/main (expected D-1016; verify on origin/main and on any open request), as that section gives, also in the record originals under .runs/task-cycles/rzeczy-z-pieca/ (all its files), and commit that alone. Change only this task's D-1012, never main's. Name the map in your report.
2. Merge origin/main (a merge commit, no rebase). Resolve every conflict so that both sides hold. If main raised the saved game version, raise this task's past it as guidelines/coding-saved-game.md gives.
3. On both new maps (slopeLong, slopeForge) ore and stone must show on the scene only on their own tile, as PR 285 gives: check it (a test or the running game), and see that the scene tests that assumed always-visible resources hold the new sentence. New tests of main that write out every map or item may fail with this task's two maps and two items: fix them.
4. Run typecheck, the foundation check, the instruction check, tests/sim, tests/view and the size test. Name every failing test and say for each whether it failed on af777f19 or on origin/main too; fix whatever the merge or the two new maps and items break.

Commit by path, never `git add -A`; conventional commit messages with an emoji as the log does.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/merge-2-report.md (input of the cycle's scripts; write it as a file). Trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.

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


Your directory: .runs/merge2/
