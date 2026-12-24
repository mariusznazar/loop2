# Handoff: review of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only from its root): the task's worktree
- Method: .the-way/task-cycle/review/SKILL.md — the review of the whole change.
- Range: 6f6a61a5..458ed7c0 (base to head of task/nastepcy-dzisiejszych-rzeczy).
- Frozen task: .runs/task-cycles/nastepcy-dzisiejszych-rzeczy/task.md — read it whole. No spec, no plan. The range is part one only (items 1 to 4 of "To do"); items 5 to 11 come later and their absence is no finding.
- Author's report: .runs/task-cycles/nastepcy-dzisiejszych-rzeczy/reports/author-report.md; its scripts and numbers: reports/author-probe/.
- Trust boundary: yes. The part map names assets/sprite-variants/** as files from outside; check crafted input at that boundary.
- Irreversible operation: no.
- Report path: .runs/task-cycles/nastepcy-dzisiejszych-rzeczy/reports/review-whole-report.md. The report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- Directory for your working copies: .runs/review-whole/
- cycle.md and the other files of the record directory are not yours to read, save those named here. Select your own foundation and guidelines.

## Asked by the task

- Compare each of the fifteen variants with today's picture of the same thing and state for each thing whether any variant is redrawn from it, cut from it or recoloured from it (an acceptance criterion; you did not draw them).
- Only the human chooses a variant. Recommend none, rank none, single none out, and use no words of preference, also in findings: a finding names a defect against a requirement, never which variant is better.

## Limits of this computer (binding)

- Before every test run and every build at least 5 GB of RAM must be free; tests at most 2 processes at a time; never the full gate (npm test).
- `npm run build` and `npm run typecheck` run directly behind that check. tests/quality, npm ci, stryker and larger test batches run in the background through the shared queue: python the shared queue script of the main checkout -- <command>. A single test file and the browser do not go through it.
- Browser: one at a time, only with at least 6 GB free (stop if not, do not only print it), headless. `npm run drawings` opens the default browser: use `-- --build-only` and serve the folder yourself. Stop only processes you started.
- Every other worktree of the main checkout belongs to another session: read only.
- The screenshots named by the author lie in a public repository; you need not push any.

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
