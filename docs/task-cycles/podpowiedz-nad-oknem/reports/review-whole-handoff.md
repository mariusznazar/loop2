# Handoff: review of the whole change

The human who requested this cycle delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root, never cd to the main checkout): the task's worktree
- Method: .the-way/task-cycle/review/SKILL.md, the review of the whole change. Read it whole. Read-only: change and commit nothing.
- Range: 438d77006b45b9772dfb68032dd9ed23ab12b7b2..4b11f1d86 (one author, no plan, no spec; the pin did not move).
- Frozen task (read whole): .runs/task-cycles/podpowiedz-nad-oknem/task.md. Its status line in the body is the task's status.
- Author's report: .runs/task-cycles/podpowiedz-nad-oknem/reports/author-report.md, with its probes author-probe.mjs and author-walk.mjs beside it.
- Answers at start: trust boundary no; irreversible operation no.
- Select your own foundation entries and guidelines by the parts of the change.
- A choice made during the cycle, confirmed by the human's delegate for questions: src/browser/sim/waited-things.ts stays unchanged, because a parallel cycle changes the same function; the criterion on cooksAt is met by a test of the function.
- Your directory for working copies: .runs/review-whole/
- Report: .runs/task-cycles/podpowiedz-nad-oknem/reports/review-whole-report.md. It is the input of the cycle's script task-cycle/remarks_check.py, so write it as a file. Other files of .runs/task-cycles/podpowiedz-nad-oknem are not yours to read, save those named here.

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

## Binding limits of the human on this computer
- Do not run whole directories tests/sim or tests/view, only named test files. Do not run the full gate (npm test); CI on the request runs all tests.
- Before any test or build check that at least 5 GB of memory is free; run tests in 2 processes; wait for a result with a loop, not a fixed sleep.
- tests/quality, npm ci and larger batches of tests always in the background through the shared queue: python .runs/heavy/heavy.py of the main checkout -- <command>
- Break code on purpose only while running the test meant to catch it.
- Browser: one at a time, at least 6 GB free, headless.
