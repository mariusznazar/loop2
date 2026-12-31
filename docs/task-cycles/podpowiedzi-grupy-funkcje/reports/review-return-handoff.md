# Handoff — reviewer of the return step

You act under the delegation of the user who started the task cycle; your answers are never the human's approval. You made none of this change; read-only on the tracked tree.

- Worktree: the task's worktree (work from its root).
- Method: .the-way/task-cycle/review/SKILL.md (`review-change`). Read it whole; a file it names only when its step comes.
- Range: eff25be478aa768d49a3f9a53022cb3152003e00..b417cdf2810a62b245f4a8afcb3f00f57104f35c (one commit of the return step).
- Judge it against the frozen task (.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md, its To do and Settlements) and the entries the return step corrects: D-482, D-536, D-1190, D-1191, D-1192 in foundations/decisions.md (their Verification fields and the tests' lines `decision:`), with .the-way/task-cycle/skill/return_step.md as what the step had to do. The step's report: reports/return-report.md in the same record directory.
- The CI run of all tests at 2c3e5b097 was green; four commits of a fix (to eff25be47, reviewed: PASS) and this one followed, not yet run in CI.
- Report: .../reports/review-return-report.md, written as a file; first line PASS <sha> or FAIL <sha>.
- Working directory for your copies: .runs/review-return/
- Do not read cycle.md or other files of the record directory but those named here.

## Limits of this computer (word for word from the user who started the cycle, translated)

Another session (a different task) runs beside this one. Before every test run and build check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result with a loop or the harness's wait, never a fixed sleep. tests/quality, npm ci and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the author's machine> -- <command>`. Break code on purpose only with the test that must catch it. Never run the full gate locally; CI on the request is the gate. One browser at a time, at least 6 GB free, headless. The dependencies of the worktree are installed (npm ci).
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
