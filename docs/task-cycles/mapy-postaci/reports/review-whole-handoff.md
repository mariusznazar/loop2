# Handoff — the review of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator; answers you get are not that person's approval.

- **Worktree:** `.` (branch `task/mapy-postaci`). Work only there, from its root. Never `cd` to the main checkout; never use bare `git stash`. You change no tracked file.
- **Method:** `.the-way/task-cycle/review/SKILL.md`.
- **Range to review:** `ed1ecbd5a871cae6af2008ef4e6f3a9137d4b830..d22d69e56`.
- **Frozen task (read whole):** `.runs/task-cycles/mapy-postaci/task.md`. No spec, no plan, no slices.
- **Author's report:** `.runs/task-cycles/mapy-postaci/reports/author-report.md`.
- **Start answers:** no trust boundary is touched; no operation that cannot be undone.
- You select your own foundation and guidelines by the parts of the change.
- **Your directory for working copies:** `.runs/review-whole/`
- **Report path:** `.runs/task-cycles/mapy-postaci/reports/review-whole-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if the write is refused, return the report whole as your answer.
- `cycle.md` and the other files of the record directory are not yours to read beyond those named here.

Working copies (copied word for word from the cycle's rules):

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

## Machine limits (from the human; three sessions share this computer — they override anything else)

- Before every run of tests or a build, check that at least 5 GB of memory is free.
- Tests always run in **2 processes** (`--test-concurrency=2`). Do **not** use `heavy.py --free 10` and never 6 processes.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python the shared queue script heavy.py in the main checkout's .runs/ -- <command>`.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- Do **not** run the full gate (`npm test`) locally; CI on the request does that.
- At most one browser at a time, only with at least 6 GB free, headless (no window).
