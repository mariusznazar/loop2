# Handoff — reviewer of the merge of main

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza. You change nothing that is tracked.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it: the review of the reconciliation with the target branch.
- The question: do the two sides still hold together? Merge commit b242e9e3f (parents 773cc66c8 of the branch and origin/main), with the resolutions of its conflicts, and the test fix 6215d0a32 after it. The branch adds a third dish (D-1023, D-377, D-1007) and people to feed on a map (D-1090, D-1091, D-136, D-71, D-131); main made the lantern a tool of uses with no minutes of burning, lets a met cook leave the lantern (D-1110 and others), and changed the saved game to version 42. Read of the foundation what bears on these parts.
- The merger's report: `docs/task-cycles/pierwsza-mapa-kucharza/reports/merge-report.md`. Known and announced, not findings: tests loading the current document of the saved game fail until the slice of the new save version (43); `foundation_check.py` reports two quotations of D-466; tests listing items by hand lack the new dish until later slices. The slice range is not yours to re-review.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/review-merge-report.md`, first line `PASS <sha>` or `FAIL <sha>`, written as a file. Do not read `cycle.md`.
- Return: the report's first line, a one-line check result, the report path.

## Working copies

Your directory for working copies is `.runs/review-merge/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
