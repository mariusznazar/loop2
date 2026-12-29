# Handoff — take main into the task branch (make-change; reconciliation with the target branch)

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca, task base 4a8e461b, head e40f571a). Work from its root. Do not push.
Method: .the-way/task-cycle/change/SKILL.md (read whole); you take no row of its table: you are the agent that merges the target branch. Also read "The renumbering of the task's decisions" in .the-way/task-cycle/skill/SKILL.md (it starts at the heading of that name; read only that section).
origin/main is at e3bcef95: it holds PR 284, the work of the characters at the camp, with saved game version 37 and decisions up to D-1011.

Do, in this order:
1. Renumber this task's one new decision, D-1002 (the breastplate), to D-1012, as that section gives, also in the record originals under .runs/task-cycles/rzeczy-z-pieca/ (all its files), and commit that alone. Name the map in your report.
2. Merge origin/main (a merge commit, no rebase). Resolve every conflict so that both sides hold.
3. The saved game version of this task becomes 38: main's 37 is now a former version. Follow guidelines/coding-saved-game.md: the document of main's version 37 kept whole (carried-document-37.mjs) with carried-fields-37.test.mjs; the current document holds what both sides added (the camp state and the keys of ironPickaxe and breastplate). Where both sides added a file for version 36, keep main's.
4. The camp program's „Wytwórz” must neither offer, take nor load the breastplate or the iron pickaxe, since both need a furnace (the rule is in programMayHold of src/browser/sim/camp-programs.ts): add a test that holds it, and fix the code only if the test fails. While there, the comments at src/browser/sim/camp-programs.ts and src/browser/view/program-editor.ts that cite D-996 for the camp's rule (the rule is D-992) are a known finding of the last request: correct them if they are still there.
5. Run typecheck, the foundation check, tests/sim, tests/view and the size test. Failing tests that this branch already left to later slices are expected (content-identifiers, data, sword, gear-state, gear-wear, mending, pieces, action-targets, repertoire in tests/sim; in tests/view the tests that list the items, their icons and drawings): name every failing test and say for each whether it failed on e40f571a or on origin/main too; fix whatever only the merge broke.

Commit by path, never `git add -A`; conventional commit messages with an emoji as the log does.
Report: .runs/task-cycles/rzeczy-z-pieca/reports/merge-report.md (input of the cycle's scripts; write it as a file). Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts and assets/icons/**); irreversible operation no.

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


Your directory: .runs/merge/
