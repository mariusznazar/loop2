# Handoff: review of the whole change, task mapy-z-potrawa

You did not make this change. Review it with .the-way/task-cycle/review/SKILL.md (read it whole). Read-only on the code.

- Worktree (your root): the task's worktree, branch task/mapy-z-potrawa.
- Range: the change of the task from its base 3d32afc5d to the head 82adf9b75. After the fix below the target branch was merged in (commit 82adf9b75, main at a146ca244, pull request #311 „Mocne plecy”, a new branch of gathering: D-64, D-379, D-495, D-496). The change of the task is `git diff a146ca244...HEAD`. Judge also whether the two sides still hold together (the merge had no conflict; both change foundations/decisions.md, tests/sim/data.test.mjs and tests/sim/former-names.test.mjs; no reference program buys the new branch).
- Task (frozen, read whole): .runs/task-cycles/mapy-z-potrawa/task.md. Spec and plan: none. No trust boundary, no operation that cannot be undone, no human action.
- Settlements: the four rows of the task's "Settlements to record" took D-1290, D-1291, D-466 and D-1292. For row 3 the task asks for a sentence of D-477; the author put the rule in D-1292 because D-477 stood at 596 of the 600 words an entry may hold.
- One author, no slices. Commits: 84fc92c47, cb94bc198, e85ad8c9a, then 4d46006e1 (fix after the measurement: stick stock 11 to 9; no review of its own, you judge it), then the merge.
- Reports: reports/author-report.md, reports/author-fix-report.md. Measurements on GitHub: reports/measurement-1-compare.md, measurement-1-short.md (e85ad8c9a), measurement-2-compare.md (4d46006e1, run 52760978768; it meets every number the task asks). The orchestrator ordered a further run of the same comparison on the merged head; you need not wait for it.
- Unconfirmed: several answers of the task are the day adviser's for the user; that is the task's own state, not a finding.
- Your working copies: .runs/review-whole/
- Report: .runs/task-cycles/mapy-z-potrawa/reports/review-whole-report.md (the input of the cycle's scripts; if the write is refused, return the report whole as your answer). cycle.md and other files of the record directory not named here are not yours to read.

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

Before every test run and build check that at least 5 GB of memory is free. Tests run in 2 processes. Wait with a loop that checks, never a fixed sleep. tests/quality, npm ci and larger test packs run in the background through the queue: python the main checkout's .runs/heavy/heavy.py -- <command>. Break code only together with the test that has to catch it. Do not run the full gate; CI runs it. One browser at a time, 6 GB free, headless. Never git stash. Do not touch other worktrees.
