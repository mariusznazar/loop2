# Handoff: review of the whole change, task druga-mapa-z-potrawa

You review the whole change with `review-change`; you made none of it. You change nothing in the tree. The person who requested this cycle delegated intermediate choices to the orchestrator.

- Worktree (your root): the task's worktree, branch task/druga-mapa-z-potrawa.
- Method: .the-way/task-cycle/review/SKILL.md (read it whole).
- Range: the change is `git diff origin/main...HEAD` (commits 587729598, 907a54de5 and the merge a8ab165d0 of origin/main 0614ae2fb, which brought PR 313 in without conflict). The task's base was e35c7bcb0; what origin/main brought is reviewed already and is not yours, except where the two sides have to hold together.
- Task (frozen, read whole): .runs/task-cycles/druga-mapa-z-potrawa/task.md
- Spec and plan: none. The one author's report: .runs/task-cycles/druga-mapa-z-potrawa/reports/author-report.md. The author left part of the listed decisions, the invariants and the styleguide unread; judge the change against your own selection.
- Answers at start: no trust boundary, no operation that cannot be undone. The version of the saved game is not to be raised by this change.
- The measurements of the acceptance criteria run on GitHub, ordered by the orchestrator; you do not order or repeat them.
- Your working copies: .runs/review-whole/
- Report: .runs/task-cycles/druga-mapa-z-potrawa/reports/review-whole-report.md. The report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it; if the write is refused, return the whole report as your answer.
- cycle.md and the other files of the record directory are not yours to read, save those named here.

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

## Rules of this computer (the user's)

- Before every test run and build check that at least 5 GB of memory is free. Tests run in 2 processes. Wait for a result with a loop, never a fixed sleep.
- tests/quality, npm ci and larger test packs always run in the background through the shared queue: python .runs/heavy/heavy.py -- <command> (also for any agent you would start).
- Break code on purpose only together with the test that has to catch it, running that test alone, in your working copy.
- Do not run the full gate (npm test); CI on the request runs it. One browser at a time, with at least 6 GB free, headless.
- Other sessions work in other worktrees; touch nothing there. Never use git stash.
- The dist/ of the worktree is built from HEAD, and the files of tests this change touches (416 tests) pass on it.
