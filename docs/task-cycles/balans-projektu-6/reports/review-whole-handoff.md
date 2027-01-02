# Handoff — review of the whole change

The user delegated intermediate choices to the orchestrator; return questions to it, never to a human.

- Worktree: the worktree of the task (branch task/balans-projektu-6). Work from its root. Read-only.
- Method: read whole `.the-way/task-cycle/review/SKILL.md` and `whole_change.md` beside it. Stage: the review of the whole change.
- Range: base 3b3b8d345, head bc6e438cc. The branch holds two merges of `origin/main` (4836552c6, project 7, save version 57; 5ae5e411b, tests, build and local start), whose content was reviewed in its own requests. The task's own change is `git diff fceb1d1d4..bc6e438cc`; read the merges only for whether the two sides hold together.
- Frozen task, read whole: `.runs/task-cycles/balans-projektu-6/task.md`. Plan: `plan.md` beside it. No spec.
- Slices (none had a review of its own): foundation entries 97df8773c; slice 1 97df8773c..0c71a964d; slice 2 0c71a964d..b1f23b1d5; slice 3 b1f23b1d5..0fd7dc1c5; slice 4 no commit (0fd7dc1c5); slice 5 5ae5e411b..bc6e438cc.
- Reports to read, in `.runs/task-cycles/balans-projektu-6/reports/`: `foundation-report.md`, `executor-1-report.md` to `executor-5-report.md`, and `planner-report.md`.
- Mechanical check's passes on: slice 3 changed `tests/balance/craftwork.test.mjs`, outside its *Change*, to follow the new reference program.
- No entry of the cycle is yet reviewed; no finding of a slice review exists.
- Decisions settled by the day's advisor for the human, not confirmed by the human: the four answers in `executor-4-report.md` (no number changes), and the consent behind the exceptions of D-448. The request says so; they are not yours to reopen.
- All the tests ran on GitHub on bc6e438cc after the last slice; the result is in the line below, added by the orchestrator. Do not repeat a test it gave on the same commit.
- The checks you run: focused ones only, by test file. Before a test at least 5 GB of memory free, tests in 2 processes, wait with a loop; `tests/quality`, `npm ci` and larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; never the whole test set nor the whole of `tests/sim` or `tests/view` (held back: the orchestrator and CI run them); `progression` never on this computer (held back: it ran on GitHub).
- Report path: `.runs/task-cycles/balans-projektu-6/reports/review-whole-report.md`. The report file is an input of the cycle's scripts, so write it as a file.
- Working copies: directory `.runs/review-whole/`.
- `cycle.md` and the other files of the record directory not named here are not yours to read.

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

## All tests on the head

Run https://github.com/mariusznazar/loop2/actions/runs/53254880730 on bc6e438cc: success (every part).
