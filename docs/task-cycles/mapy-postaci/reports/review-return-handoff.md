# Handoff — the review of the return step

The person who requested this cycle delegated intermediate choices to the orchestrator; answers you get are not that person's approval.

- **Worktree:** `.` (branch `task/mapy-postaci`). Work only there, from its root. Never `cd` to the main checkout; never use bare `git stash`. You change no tracked file.
- **Method:** `.the-way/task-cycle/review/SKILL.md`.
- **Range to review:** `328f7fc82..db960cc21`, against the task and the entries the return step writes or corrects (D-1013, D-1014, D-1015, D-134, D-325 in `foundations/decisions.md`).
- **Frozen task:** `.runs/task-cycles/mapy-postaci/task.md`.
- **Report of the step:** `.runs/task-cycles/mapy-postaci/reports/return-report.md`.
- Guidelines: `guidelines/testing.md`, `guidelines/coding.md`, whole.
- **Start answers:** no trust boundary is touched; no operation that cannot be undone.
- **Your directory for working copies:** `.runs/review-return/`
- **Report path:** `.runs/task-cycles/mapy-postaci/reports/review-return-report.md`. That file is the input of the cycle's scripts, so write it; if the write is refused, return the report whole as your answer.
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

## Machine limits (from the human; three sessions share this computer)

- Before every run of tests or a build, check that at least 5 GB of memory is free. Tests in **2 processes**; never `heavy.py --free 10`.
- Larger batches and `tests/quality` in the background through `python the shared queue script heavy.py in the main checkout's .runs/ -- <command>`; wait with a loop, not a fixed sleep.
- Do not run `npm test`. No browser unless needed; at most one, headless, with 6 GB free.
