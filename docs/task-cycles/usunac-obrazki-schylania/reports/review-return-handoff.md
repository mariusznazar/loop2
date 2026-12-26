# Handoff — review of the return step

Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator; questions go to the orchestrator, never to the human.

- Worktree (work from its root): the task's worktree, branch task/usunac-obrazki-schylania.
- Method: `.the-way/task-cycle/review/SKILL.md`; your variant: the review of the return step.
- Range: 30c7237c..55dd5d9e. Review it against the frozen task and the entries the return step writes or corrects (D-539, D-710).
- Frozen task (read whole): `.runs/task-cycles/usunac-obrazki-schylania/task.md`. No spec, no plan, no slices.
- The return step's report: `reports/return-report.md`.
- Step 4 answers: trust boundary YES — the part map names `assets/sprites/**` (files from outside); the change deletes two files there and every other file there must stay byte-identical; check crafted input at that boundary. Irreversible operation: no.
- Foundation to read: D-539, D-710, and `.the-way/task-cycle/skill/return_step.md`; guidelines: `guidelines/testing.md`, `guidelines/coding.md`.
- Directory for working copies: `.runs/review-return/`. Report: `.runs/task-cycles/usunac-obrazki-schylania/reports/review-return-report.md` (the report file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it).
- `cycle.md` and the other files of the record directory are not yours to read, save the ones this handoff names.

## Machine limits (binding)

- Before every test run or build check that at least 5 GB of memory is free; at most 2 test processes at once.
- `tests/quality`, `npm ci` and larger batches of tests always in the background through `python .runs/heavy/heavy.py -- <command>`.
- Do not run the full gate locally. A browser only one at a time, with at least 6 GB free, headless.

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
