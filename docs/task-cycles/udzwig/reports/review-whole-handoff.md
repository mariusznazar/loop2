# Handoff — review of the whole change (stage: review-change)

The person who requested this cycle delegated intermediate choices to the orchestrator. You made none of this change. Do not ask the human anything.

- Worktree (work only here, from its root): the task's worktree — branch `task/udzwig`
- Method: `.the-way/task-cycle/review/SKILL.md`
- Range: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6..b9c62cf1a2c420191cb790f55123a7da457d6314
- Frozen task (read whole): `.runs/task-cycles/udzwig/task.md`
- Author's report (read whole): `.runs/task-cycles/udzwig/reports/author-report.md`
- No spec, no plan: one author made the whole change. You select your own foundation and guidelines.
- Your directory for working copies: `.runs/review-whole/`
- Report path: `.runs/task-cycles/udzwig/reports/review-whole-report.md`. This file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory beyond those named here.

Answers at start: no file of a trust boundary was expected to change and none did by the author's account; no irreversible operation. D-1280–D-1289 are reserved for the task. The saved game's version: if a new one is needed it is 46, never 45.

The projected wording of D-64 comes from the definition, `the project definition, a private note of the author`, lines 160–180 (read only those; places-instead-of-pieces and the carcass are a later task's). The repository may be public: no tracked file names a private note or its path.

## Working copies (copied word for word)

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

## Rules of this computer (several sessions share its memory)

- Before every test run and build, at least 5 GB of memory must be free; tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and any larger batch of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait for a result with a loop that checks for it, never a fixed sleep.
- Break code on purpose only while running just the test meant to catch it.
- Do not run the full gate (`npm test`); CI on the request runs it. Dependencies are installed and `dist/` is built from the author's work (rebuild if in doubt).
- At most one browser at a time, headless, only with at least 6 GB free.
