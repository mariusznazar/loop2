# Handoff — review of the whole change

You act with the user's delegation for this task cycle. You made none of the change.

- Worktree (work from its root): `.runs/worktrees/szybsze-nadrabianie`, branch `task/szybsze-nadrabianie`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole. This is the review of the whole change.
- Range: `a42951e35..234666172` (two commits).
- Frozen task (read whole): `.runs/task-cycles/szybsze-nadrabianie/task.md`. No spec, no plan. The one author's report: `.runs/task-cycles/szybsze-nadrabianie/reports/author-report.md`; the proof's scripts and logs it names are in `the author's proof files, kept out of this copy, ` (`equiv.mjs`, `sweep-all.mjs`, `sweeps.sh`, `sweeps.log`, `sweep-commands.txt`, `times.sh`, `times.log`). You may read these.
- Two questions at start: trust boundary no; irreversible operation no.
- You select your own foundation and guidelines by the parts of the change.
- Your directory for working copies: `.runs/review-whole/`.
- Report path: `.runs/task-cycles/szybsze-nadrabianie/reports/review-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, save the files this handoff names.

Working copies (copied from the cycle's skill):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
> clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
> directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
> in the system's temporary directory, in the scratch directory of a session or in the main checkout
> of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
> populated, and the dependencies those checks need installed as the product's own rules give,
> before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
> itself under its session's directory is moved into the agent's directory and the original removed,
> except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
> says, to the place the product's foundation settles for screenshots, and into the agent's directory
> only where no such place is settled. The files that a product's own tools and tests make by
> themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
> each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
> `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
> command of a probe that shows a finding among them, and states in
> the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
> all the same and names in the report the remainder, with its full path and the reason it stayed. It
> removes a copy, as any directory, by its path written out in full in the command, never through a
> shell variable: an empty variable turns the removal on the directory the shell stands in.

## Checks

- Checks held back on this computer: the whole test set (`npm test`) and the whole directories `tests/sim` and `tests/view`. The orchestrator runs them in GitHub CI on the pull request, before the merge. Run test files by name.
- The `sweep` proof and the timings are long and were made by the author; repeat them only where you doubt them.
- `node_modules` and `dist` of the worktree are already installed and built.

## Resources and rules of this machine (binding)

- Before every test run and build check that at least 5 GB of memory is free. Tests run in 2 processes. Wait for a result with a loop that checks for it, not with a fixed sleep.
- `tests/quality`, `npm ci`, sweeps and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Breaking code on purpose to try a test: run it only with the test that is to catch it.
- A browser only one at a time, with at least 6 GB free, headless.
- The repository is public: no private paths in anything that is committed. You commit nothing and push nothing.
- Where your return is `questions`, name them; do not wait for a human.
