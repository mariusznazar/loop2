# Handoff — reviewer of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval. You made none of this change. You change nothing that is tracked.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it: the review of the whole change.
- The task, frozen: `docs/task-cycles/pierwsza-mapa-kucharza/task.md`; its pixel grids for icons: `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json`. No spec. The plan: `docs/task-cycles/pierwsza-mapa-kucharza/plan.md` (26 slices; lines added to Goals were added during the cycle).
- Range: the task's base is 98a2a30c38d7b41a444fdfddad954bd25a556c5b; main was merged into the branch in b242e9e3f and again in 54460ee1c (no conflicts). The task's change is `git diff origin/main...HEAD`; read it in full. The merge b242e9e3f had its own review (`reports/review-merge-report.md`).
- Slices and their ranges (base..head): foundation entries 449ea741d (report `reports/foundation-report.md`); 1 98a2a30c3..13b882ead; 2 ..1502895cb; 3 ..05f0eb536; 4 ..b180899eb; 5 ..c0e4905ce; 6 c0e4905ce..cc1bc32ee; 7 ..773cc66c8; 8 6215d0a32..7fcd024a0; 9 ..d234973d1; 10 ..d8ddfd0dc; 11 ..4847643df; 12 ..0fe686a27; 13 ..735e846be; 14 ..a80bc9c2a; 15 ..93fa6694f; 16 ..62685f781; 17 ..2ae1a741d; 18 ..5cb5896e3; 19 ..7d4c31e8b; 20 ..edb20cf11; 21 ..5036b7849; 22 ..8a017ecb6; 23 ..7f806f1cf and 9b996afb4 (the second commit lies inside the range of 25's base); 24 7f806f1cf..88b3215cd; 25 9b996afb4..0c2e4a280; 26 0c2e4a280..b8381afaf.
- Slices with a review of their own: 5, 7, 8, 9, 14, 16, 24 (reports `reports/review-N-report.md` and `review-N-fix-report.md`; their Minor and declined findings stand there). Every other slice, and the foundation entries, you judge yourself; their reports are `reports/executor-N-report.md`, with `reports/frost-report.md` for the measure of slice 23. Slices 2, 23 and 26 took a walk of the running product (their reports and the frost report).
- Known mismatches of the mechanical check, as information: slice 1's executor edited the main checkout by mistake and reverted it; slices 10, 15 and 21 wrote into the main checkout too, found clean or restored; slice 25 changed `tests/sim/unusable-rules.test.mjs` and the `.agents` copy of the balance skill outside its Change.
- Name for each blocking finding the slice it comes from, or that it comes from none.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/review-whole-report.md`, first line `PASS <sha>` or `FAIL <sha>`, written as a file. Do not read `cycle.md`.
- Return: the report's first line, counts of findings, a one-line check result, the report path.

## Working copies

Your directory for working copies is `.runs/review-whole/`.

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
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.
- The quick `progression` of every map on GitHub, `main` against this branch (to show that no other map changed, slice 25), has no result for the branch yet: judge without it.
