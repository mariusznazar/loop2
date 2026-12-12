# Handoff — the correction for the human's remarks (correction 1), `make-change`, task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a correction for the human's remarks”, and `.the-way/task-cycle/change/fix.md` where it applies to the findings below. Foundation entries are written by the element's `SKILL.md`, read as files, as `.the-way/task-cycle/skill/foundation_step.md` gives.
- Worktree: `the worktree of the task`, branch `task/mapy`, head `0143c683` (the last two commits add and remove the record; the change stands at `48f7fffe`). Work from its root. No other agent writes in this worktree while you work.
- The human's remarks, which bind: `reports/correction-1-remarks.md` (`.runs/task-cycles/mapy/reports/correction-1-remarks.md`). Only point 3 asks for work; points 1, 2 and 4–9 ask for none.
- The findings of the reading point 3 asked for: `reports/reading-findings.md` (`.runs/task-cycles/mapy/reports/reading-findings.md`), with the orchestrator's notes at its end. The two readers' reports beside it.
- Frozen task: `.runs/task-cycles/mapy/task.md`. Trust boundary: yes for the cycle (`assets/sprites/**`, `assets/icons/**`, `screen-address.ts`, `judging-cache.ts`); change none of these. Irreversible operation: no.
- Read `AGENTS.md`, `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/testing.md` whole, and the passages of the styleguide a finding names.
- Commit by path, messages in English in the style of the log; tests first where a test is strengthened and its failure on the probe can be shown; never force-push.
- Your directory for working copies: `.runs/correction-1/`. Report: `.runs/task-cycles/mapy/reports/correction-1-report.md` (name it exactly so): for each finding what you did or your evidence, the checks with commands and exit codes (`foundation_check.py`, `check_instructions.py`, every test file you changed, prettier and eslint on changed code), **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, **Defects left uncorrected** and the own-work check.
- The full gate (`npm test` with no file argument, CI, `gate_times.py`) is held back until the day advisor's start signal: do not run it; push nothing.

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
