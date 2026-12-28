# Handoff — review of the whole change

The person who requested the cycle delegated the intermediate choices to the orchestrator. Never call your answer that person's approval.

- Worktree (work from its root): the task's worktree, branch task/scena-kafelek. Never cd into the main checkout.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change, read-only.
- Range: e3bcef95774a12db03308b86aac9283b74fcfbce..7fd82ab5.
- Frozen task, read whole: `.runs/task-cycles/scena-kafelek/task.md`. No spec, no plan, no slices: one author made the change.
- Trust boundary: not touched. Irreversible operation: none.
- You select your own foundation and guidelines by the parts of the change.
- Your directory for working copies: `.runs/review-whole/`.
- Report path: `.runs/task-cycles/scena-kafelek/reports/review-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. If the write is refused, return the report whole as your answer.
- `cycle.md` and the other files of the record directory are not yours to read unless named here.

The word for word rule on working copies:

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

Rules of the human for this run (three sessions work on this computer at once):

- Before every test run and build check that at least 5 GB of memory is free. Tests always in 2 processes (`node --test --test-concurrency=2`, `LOOP2_INVARIANT_PROCESSES=2`), never `--free 10`.
- `tests/quality`, `npm ci` and larger batches of tests in the background through `python <main checkout>.runs/heavy/heavy.py -- <command>`; wait with a loop that watches for the result, not a fixed sleep.
- No full gate (`npm test`) here; CI runs it. A browser only one at a time, with at least 6 GB free, headless.
