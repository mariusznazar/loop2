# Handoff: review of the merge of the target branch

The person who requested the cycle delegated intermediate choices to the orchestrator.

- Worktree (read only): `the task's worktree`, branch `task/zakladka-mapa-na-telefonie`.
- Method: `.the-way/task-cycle/review/SKILL.md`.
- Reviewed: the merge commit `707d02dc6` (parents: `73ad44650`, the task branch; `47a900b30`, `origin/main`). The question is whether the two sides still hold together. Git reported no conflict; both sides changed `foundations/decisions.md` and `tests/view/map-catalog.test.mjs`.
- Foundation entries the merge brought in that bear on the parts the change touches (simulation, browser-view, agent-workflow): D-213 (changed), D-466 (changed), D-1340 (new). Read besides D-1420, D-515, D-276.
- The merge also brought changes to `guidelines/testing.md` and `guidelines/coding-content-data.md`; read them where the change's files fall under the new text.
- Frozen task: `.runs/task-cycles/zakladka-mapa-na-telefonie/task.md`.
- Another agent builds the worktree and runs the affected tests at the same time; do not build in the worktree yourself, run what you need in your own working copy.
- Your directory for working copies: `.runs/review-merge/`.
- Report path: `.runs/task-cycles/zakladka-mapa-na-telefonie/reports/review-merge-report.md`. It is the input of the cycle's scripts. `cycle.md` and the other files of the record directory are not yours to read, except those named here.
- Limits of this computer: 5 GB of disk free before tests; 2 test processes; `npm ci`, `tests/quality` and larger batches go through `python the shared queue script of the main checkout -- <command>`; wait with a loop, not a fixed sleep. The whole gate and `tests/browser/` are held back for CI.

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

