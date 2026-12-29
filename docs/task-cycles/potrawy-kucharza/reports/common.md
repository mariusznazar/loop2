# Common to every handoff of this cycle

The person who requested this cycle has delegated its intermediate choices to the orchestrator; never call an answer of the orchestrator their approval. Send your questions back to the orchestrator and return at your boundary.

- Worktree (your working directory, work from its root): the task worktree
- Frozen task: .runs/task-cycles/potrawy-kucharza/task.md
- Task base commit: e31111dfa459d93e5108d090a8d0426be2134bad, branch task/potrawy-kucharza
- Cycle record directory: .runs/task-cycles/potrawy-kucharza/ — cycle.md and other agents' handoffs, reports and findings are not yours to read unless your handoff names them.
- Two questions at start: trust boundary YES (saved-game.ts and carried-*.ts for the new save version, program-check.ts for camp actions and conditions, assets/icons/**, assets/sprites/**); irreversible operation no.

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

## This computer is shared by three sessions (binding, from the human)

- Every test run uses 2 processes, never more. Never pass `--free 10` to heavy.py.
- Before any test run or build check that at least 5 GB of memory is free.
- `tests/quality`, `npm ci` and every larger package of tests run in the background through the shared queue: `python the shared test queue script -- <command>`. Wait for the result with a loop that watches for it, never one fixed sleep.
- Never run the full gate (`npm test`) on this computer; CI on the pull request is the gate.
- A browser: one at a time, headless, and only with at least 6 GB free.
- This overrides any other instruction on how many processes to use.

## Parallel work

main (459233816, PR 289 and 290) is merged into this branch; the version of the saved game is 40. Do not merge or rebase origin/main yourself; the orchestrator does.

## Before every commit

Run `npx prettier --check` and `npx eslint` on the files you changed; both are invariants of the product.

Run `foundation_check.py` after your commit: it reads only files git tracks, so a run before `git add` says nothing about a new test.

Edit files only under the worktree path: every path you give to Edit or Write starts with . Earlier agents edited the main checkout by mistake.
