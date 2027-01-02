# Handoff — planner

You are the planner of one task cycle of the-way. The person who requested the cycle has delegated
intermediate choices to the orchestrator; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root, change nothing outside it):
  `the task's worktree`
- Method: `.the-way/task-cycle/plan/SKILL.md`, read whole.
- Base commit of the task: `060e67a257e53a32bf246bc86064997242bb5867` (main). Branch
  `task/nieaktualne-opisy-fundamentu`.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, save the
  ones named here.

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

Your directory: `.runs/planner/`.

## Read

- The frozen task, whole: `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`. No spec: the
  task leaves no open design choice.
- The task's source, the review of the foundation, which the task cites by its codes (F-…, R-…):
  `a private note of the author`.
  Reading only; it is a private note, so its path and title go into no commit and no file of the
  repository.
- The pull requests the task cites by `loop2#<n>`: `gh pr view <n> -R mariusznazar/loop2`.
- Foundation: the entries the task names, by identifier (`foundations/`). The decision log is very
  large: never read it whole; find an entry by its heading.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`,
  `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`,
  `guidelines/coding-node-script.md`, `guidelines/coding-content-data.md`; a further file of a part
  where the change reaches its kind (`guidelines/coding-database-access.md` and the like).
- Write the plan to `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`, its size report beside
  it as your method gives, and your report to
  `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/planner-report.md`. The report file is the
  input of the cycle's scripts, so write it as a file.

## What binds the plan (answers of the orchestrator)

- A new decision, should one be needed, is numbered from D-1675.
- A parallel task changes the numbers in D-207, D-208, D-239, D-247, D-404 and the invariant
  `new-account-first-pass`: no slice touches these places.
- D-448, D-449, D-980 and D-1030 were changed just now by a balance task: judge them by their
  wording on the base.
- The repository is public: no private path in a commit or a file of the repository.
- Trust boundary: yes — `scripts/drawings.mjs`, `scripts/kitchen-sink.mjs`,
  `src/server/saved-game-access.ts` and the part map's own new boundary entry. Mark the slices that
  hold them in *Risk*. No irreversible operation.
- Where an item of the task has a changed sentence in a decision, the test lines `decision:` that
  quote it go in the same slice as the decision (task, *To do* 1 and 2).
- The checks of a slice name test files, not whole directories. No slice runs the whole gate, and
  none runs the whole of `tests/sim` or `tests/view`.
- The class of an executor: the strongest class this session can ask for is `opus`, and yours, the
  orchestrator's, is `sonnet`; `cheaper` is `haiku`.

## Return

As your method gives: status, a one-line check result, the report path.
