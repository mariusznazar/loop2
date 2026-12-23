# Handoff — the return step

You take the return step (step 11 of implement-task) of one task cycle of the-way, on the planned route. Worktree: .runs/worktrees/wytwarzanie-rzemieslnika
(every path you edit lies under it; never under src or /tests).
- Method: .the-way/task-cycle/skill/return_step.md, with .the-way/task-cycle/change/SKILL.md; read both whole.
- The change: `git diff 72ebd332 HEAD` (72ebd332 is main as last merged). Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (its *Settlements to record*
  and *Decisions in play*). Plan and its *Foundation entries*: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md. Foundation report: docs/task-cycles/wytwarzanie-rzemieslnika/reports/foundation-report.md.
- Write entries only as the project skills say (read the skill file under .claude/skills/the-way-*).
- Leads from the reviews (judge them yourself): reports/review-fix-whole-report.md (the lead sentences of *Verification* of D-455
  and D-467 do not name some pairs they keep); reports/review-whole-report.md, finding 8 ("which no test holds yet" clauses).
- Also: the last slice changed the reference program forestClearcut2Bandages (one stick) — reports/executor-40-report.md.
- Never write an entry for the measurement results. New decisions, if any, take the next free number after the highest in
  foundations/decisions.md of the branch.
- A full balance measurement runs on this computer: no browser, no full test set, no balance run. Test files one run at a time,
  only with at least 6 GB free; after a change run `python -B .the-way/elements/common/foundation_check.py`, and
  `python -B -m unittest discover -s tests/invariants` if you change code or invariants. Do not rewrite commits, do not push.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/return-report.md (write it as a file). Working copies directory: .runs/return-step/

## Working copies (copied from the cycle)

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

