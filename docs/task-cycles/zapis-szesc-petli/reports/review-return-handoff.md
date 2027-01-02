# Handoff — review of the return step

Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Send questions to the orchestrator (return `questions`), never to a human.

- Worktree (your root; run every command from it): `the task's worktree`, branch `task/zapis-szesc-petli`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole.
- Range: `97fea38db..b51c68369` (the commit of the return step; the change before it passed its reviews).
- Frozen task: `.runs/task-cycles/zapis-szesc-petli/task.md`.
- The return step's report: `.runs/task-cycles/zapis-szesc-petli/reports/return-report.md`. Review its range against the task and the entries the return step writes or corrects (D-209, the line `decision:` of D-1700). It took over no findings.
- Your directory for working copies: `.runs/review-return/`.
- Report: `.runs/task-cycles/zapis-szesc-petli/reports/review-return-report.md` (the input of `task-cycle/remarks_check.py`).
- `cycle.md` and the other files of the record directory are not yours to read, apart from those named here.
- Before a test run check 5 GB of free disk; tests in 2 processes; the whole set and whole `tests/sim` or `tests/view` are not run on this computer (CI runs them at the request); `tests/quality` and larger batches through `python <main checkout>/.runs/heavy/heavy.py -- <command>` in the background.
- The repository is public: no private paths in anything committed.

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
