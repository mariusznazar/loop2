# Handoff — reviewer of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer of the orchestrator as that person's approval. Questions go to the orchestrator: return them.

- Worktree (work from its root): the task's worktree
- Method: .the-way/task-cycle/review/SKILL.md (review of the whole change), read-only
- Range: fb26985828655d36cbdae013e6d2fc764928cc7a..2ee776727979001bf7e9d2792ded284b97f84b6d
- Frozen task (read whole): .runs/task-cycles/testy-zapisow-raz-na-grupe/task.md
- No spec, no plan. One author without a plan. Trust boundary: no. Irreversible operation: no.
- Author's report: .runs/task-cycles/testy-zapisow-raz-na-grupe/reports/author-report.md, with breaks.py and breaks.log beside it (the deliberate breaks of the reader).
- You select your own foundation and guidelines by the parts of the change. New decisions, if any, take numbers D-1410 to D-1419.
- Your directory for working copies: .runs/review-whole/
- Report: .runs/task-cycles/testy-zapisow-raz-na-grupe/reports/review-whole-report.md — this file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it, however a note about report files reads. cycle.md and the other files of the record directory not named here are not yours to read.

## Working copies (word for word)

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

## CI runs already made on these commits (repeat no test they gave on the same commit)

- 188f69fa93329a58d2709b2daef2e2089e97e866 (end of part A): https://github.com/mariusznazar/loop2/actions/runs/52953872049 — success, 10685 tests, 0 failed. Jobs, start to end: part 1 8:35, part 2 6:33, part 3 10:44, part 4 9:02. Times of the carried-* test files together 1045 s.
- 2ee776727979001bf7e9d2792ded284b97f84b6d (head): https://github.com/mariusznazar/loop2/actions/runs/52953875675 — success, 10689 tests, 0 failed. Jobs: part 1 10:48, part 2 8:49, part 3 7:44, part 4 7:21. carried-* together 612 s.
- Before the change: run 52907006280 (PR 319): 6:13, 7:35, 5:20, 15:16, carried-* about 979 s; run 52909186218 (PR 320, its merge is the base): 6:17, 9:55, 7:59, 11:48, 10684 tests.
The full gate of the request is the CI run on its last head; you do not run it.

## Limits of this computer and of the other sessions

- Before every test run or build, check that at least 5 GB of memory is free. Tests in 2 processes (node --test --test-concurrency=2; LOOP2_INVARIANT_PROCESSES=2).
- tests/quality, npm ci and larger batches always in the background through the shared queue: python .runs/heavy/heavy.py -- <command>. Wait with a loop that checks for the result, never a fixed sleep. The same for any agent you start.
- Never run the full gate. A deliberate break of code runs only with the test meant to catch it, on a copy.
- Other sessions work on task/porzadek-po-walce and task/nowe-mapy-maga; touch none of their files.
