# Handoff — review of the whole change

You act under the delegation of the person who requested this task cycle. You did not make the change. Your work is never that person's approval.

- Worktree (your root): `the root of the worktree`
- Method: `.the-way/task-cycle/review/SKILL.md` — review of the whole change
- Range: `2fe597c452bd7c77e6cb031b55b50c710bbe9278..265c3a33927e119b02dca8fe85acf1549e62da63`
- Frozen task (read it whole): `.runs/task-cycles/stryker-wzorzec-testow/task.md`
- Spec, plan: none; one author, one slice of work.
- Author's report: `.runs/task-cycles/stryker-wzorzec-testow/reports/author-report.md`; its dry-run log: `reports/author-dry-run.log` in the same record directory.
- Select your own foundation entries and guidelines by the parts of the change.
- Trust boundary touched: no. Irreversible operation: no.
- Your directory for working copies: `.runs/review-whole/`
- Report: `.runs/task-cycles/stryker-wzorzec-testow/reports/review-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Do not read `cycle.md` or other files of the record directory that this handoff does not name. Do not run the product's full gate.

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

## This computer (binding, from the person who requested the cycle)

- Before every run of tests or a build, check that at least 5 GB of memory is free.
- `npm ci`, `tests/quality` and larger batches of tests run only in the background through the shared queue: `python the shared queue script in the main checkout --free 10 -- <command>` with tests in 6 processes; when 10 GB are not free, 2 processes (the queue without `--free 10`). Wait by the completion notification or a loop on the result, never a fixed sleep.
- No full gate locally. `node_modules` is installed in the worktree. The change alters no code of the simulation, so D-94 calls for no mutation run of yours; the author's dry run need not be repeated unless a finding turns on it.
