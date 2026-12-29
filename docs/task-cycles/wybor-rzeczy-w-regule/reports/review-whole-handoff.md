# Handoff: review of the whole change — wybor-rzeczy-w-regule

The user delegated this cycle's intermediate choices to the orchestrator; no answer of mine is the human's approval.

- Worktree (read and run from it only): the task's worktree
- Method: `.the-way/task-cycle/review/SKILL.md`. Read it whole. Stage: the review of the whole change, made by one author without a plan.
- Range: 7c87b2e14f434ed34bf33906f3baeb192337af1c..2aab6609d
- Frozen task (read whole): `.runs/task-cycles/wybor-rzeczy-w-regule/task.md`
- Author's report: `.runs/task-cycles/wybor-rzeczy-w-regule/reports/author-report.md`
- Project definition the task's projected entries come from, read-only, never copy its private path into a file: the definition of project 6 in the author's private notes (fingerprint 4e34c308)
- Mockups, outside git, read-only: .runs/project-refinement/wybor-rzeczy/ of the main checkout, outside git
- Answers of the start: trust boundary — no; irreversible operation — no.
- You select your own foundation entries and guidelines by the parts of the change.
- Working copies directory: `.runs/review-whole/`
- Report: `.runs/task-cycles/wybor-rzeczy-w-regule/reports/review-whole-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read other files of the record directory than those named here.

## Limits of this computer (the user's words, binding)

- Before every test run and build at least 5 GB of memory must be free.
- Tests run in 2 processes always (`node --test --test-concurrency=2`).
- `tests/quality`, `npm ci` and every larger test batch run in the background through the shared queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`. Never pass `--free`. Wait with a loop that checks for the result, not with a fixed sleep.
- Do not run the full gate locally; CI on the request is the gate.
- A browser: one at a time, only with at least 6 GB free, headless.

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
