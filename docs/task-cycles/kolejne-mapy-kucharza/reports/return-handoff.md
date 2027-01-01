# Handoff: the return step of the cycle

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-return
Method: .the-way/task-cycle/change/SKILL.md; your stage is the return step of a planned change (no variant row). Read .the-way/task-cycle/skill/return_step.md and .the-way/task-cycle/skill/foundation_step.md whole.
Range of the change: git diff origin/main...HEAD. Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md. Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md. Reports: docs/task-cycles/kolejne-mapy-kucharza/reports/ (executor-*.md, foundation.md, review-whole.md, fix-1.md).
Known to fix: Verification lines that still say no test checks what tests now hold: D-136, D-387, D-1006, D-1023, D-1027, D-1090, D-1092, D-1097, D-1350, D-1351, D-1352. Check ramy/known lists only inside the repository.
Boundary: foundation entries (and what return_step.md gives); no code, no tests. Commit, never push.
Before any test: at least 5 GB free; run only python -B .the-way/elements/common/foundation_check.py, plus a test file only where you need it to confirm a Verification line (your worktree has no packages; use python .runs/heavy/heavy.py -- npm ci first, in the background).
New decisions only D-1353 to D-1369. cycle.md is not yours to read. Your directory for working copies: .runs/return/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/return.md (write the file). Give for each entry one sentence in English and one in Polish, and mark each as the foundation step gives.

## Working copies (copied from the cycle's rules)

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
