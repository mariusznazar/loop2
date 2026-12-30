# Handoff — review of the return step

You review the return step of a task cycle of the-way; you made none of the change. The person who requested this cycle delegated the intermediate choices to the orchestrator.

- Worktree (work from its root): `the worktree of the task`
- Method: `.the-way/task-cycle/review/SKILL.md`. Read-only: commit and change nothing.
- Range: `b6d34f87e..bc692d0a2`, against the frozen task `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md` and the entries the step corrects: D-302, D-131, D-396 (`foundations/decisions.md`). The author's report: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/return-report.md`.
- A second, separate matter: the review of the whole change (`.runs/task-cycles/naprawy-po-mapie-kucharza/reports/review-whole-report.md`, its **Unread material**) did not read all of its selection of decisions: those of the rule panel after D-1111, and the end of the list of headings. Read those (select them as that review did, by the parts simulation and browser-view and the section on the rule panel), and judge whether any bears against the change `git diff b287155ad..bc692d0a2`. Report under its own heading what you read, how many, and any finding, graded as findings of the whole change.
- Answers of step 4: trust boundary: no; irreversible operation: no.
- Directory for your working copies: `.runs/review-return/`
- Report path: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/review-return-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the record directory not named here are not yours to read.

## Limits of this computer (set by the user, they hold for you)

- Before every test run and every build, check that at least 5 GB of memory is free.
- Tests run in 2 processes. Wait for a result by a loop on a condition, never by a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of this computer> -- <command>`.
- Never run the whole directories `tests/sim` or `tests/view` locally, only named files. All tests run on GitHub, which the orchestrator orders.
- Break code on purpose (a mutation probe) only together with the test that is to catch it.
- Never run the full gate locally.
- One browser at a time, headless, and only with at least 6 GB of memory free.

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
