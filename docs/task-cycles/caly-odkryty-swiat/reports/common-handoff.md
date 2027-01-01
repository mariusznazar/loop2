# Common part of every handoff of this cycle

You act under the delegation of the person who requested this cycle; answer nothing as that person's approval.

Worktree of the task: `.runs/worktrees/caly-odkryty-swiat/` of the repository `loop2`. Base: `4cd1e2ac5d33e522c6bb90d133832927fff213b6` (origin/main). Frozen task: `.runs/task-cycles/caly-odkryty-swiat/task.md` in that worktree. Mockups named by the task (copies): `.runs/mockups/` in that worktree. The other files of `.runs/task-cycles/` are not yours to read unless your handoff names them.

Answers of the start of the cycle: no trust boundary is expected to be touched (say so if your change touches one, assets/icons and assets/sprites included); no irreversible operation. The task adds nothing to the saved game: do **not** raise the save version. New decisions take numbers D-1595 to D-1609. Other cycles work beside this one (signposts in the program, opponents of lands, landscapes of lands): keep your change inside what this task needs.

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

## Rules of the person who requested the cycle, binding for you

- Write the repository's texts by its guidelines; code, identifiers, comments and commit messages in English. Commit by path (`git add <files>`), never `git add -A`/`.`/`commit -a`. Do not push.
- The repository is public: no path to anything outside the repository and no title of a private note in any file, commit message or report you write.
- Never run the whole test suite, nor the whole directories `tests/sim` or `tests/view`, nor the full gate, locally; run only the test files that concern your change. The full run is CI's.
- Before every test run or build check that at least 5 GB of memory is free; run tests with at most 2 processes. `tests/quality`, `npm ci` and larger sets of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait for a result with a loop that checks for it, never a fixed sleep.
- Break code on purpose only together with the test meant to catch it.
- One browser at a time, headless, and only with at least 6 GB of memory free.
